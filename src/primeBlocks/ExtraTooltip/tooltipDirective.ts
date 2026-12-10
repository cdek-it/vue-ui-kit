import Tooltip from 'primevue/tooltip';
import type { TooltipOptions } from 'primevue/tooltip';
import type { DirectiveBinding, ObjectDirective } from 'vue';

// PrimeVue 4.5 предоставляет экземпляр директивы на её DOM-узле.
// Сохраняем рендер, позиционирование и события PrimeVue, дополняя их очистку.
type Timer = ReturnType<typeof setTimeout>;
type Binding = DirectiveBinding<TooltipOptions>;

interface PrimeTooltip {
  timer?: Timer;
  isHiding?: () => boolean;
  getTarget(el: HTMLElement): HTMLElement;
  getTooltipElement(el: HTMLElement): HTMLElement | null;
  bindEvents(el: HTMLElement, options: Binding): void;
  unbindEvents(el: HTMLElement): void;
  onMouseEnter(event: MouseEvent, options: Binding): void;
  onMouseLeave(event: MouseEvent): void;
  onClick(event: MouseEvent): void;
  show(el: HTMLElement, binding: Binding, delay: number): void;
  hide(el: HTMLElement, delay?: number): void;
  create(el: HTMLElement): HTMLElement;
  remove(el: HTMLElement): void;
}

type TooltipHost = HTMLElement & {
  $tooltip?: PrimeTooltip;
  $_ptooltipModifiers?: Record<string, boolean>;
};

function descriptionIds(target: HTMLElement) {
  return (
    target.getAttribute('aria-describedby')?.split(/\s+/).filter(Boolean) ?? []
  );
}

/** Опции директивы: `text` — спековое имя текста (как у компонента).
 *  Нативное PrimeVue-имя `value` также принимается. */
export interface ExtraTooltipDirectiveOptions
  extends Omit<TooltipOptions, 'value'> {
  text?: string;
  value?: string;
}

// Оверлей всегда помечается классом `extra-tooltip`: на него завязана
// типографика в ExtraTooltip.vue (и при использовании директивы напрямую).
// Заодно спековое `text` нормализуется в PrimeVue-опцию `value`.
function normalizeOptions(binding: Binding) {
  const raw = binding.value as
    | ExtraTooltipDirectiveOptions
    | string
    | undefined;
  if (typeof raw === 'string' || !raw) {
    binding.value = { value: raw || '', class: 'extra-tooltip' };
    return;
  }
  const value = raw.value ?? raw.text ?? '';
  const classes = String(raw.class ?? '').includes('extra-tooltip')
    ? raw.class
    : [raw.class, 'extra-tooltip'].filter(Boolean).join(' ');
  if (value !== raw.value || classes !== raw.class) {
    const rest = { ...raw, value, class: classes };
    delete rest.text;
    binding.value = rest;
  }
}

function adaptInstance(instance: PrimeTooltip) {
  const { show, hide, create, remove, bindEvents, unbindEvents } = instance;
  let showTimer: Timer | undefined;
  let hideTimer: Timer | undefined;
  let addedDescription: string | undefined;
  let mouseHandlers:
    | {
        enter: (e: MouseEvent) => void;
        leave: (e: MouseEvent) => void;
        click: (e: MouseEvent) => void;
      }
    | undefined;
  instance.isHiding = () => hideTimer !== undefined;

  // Модификатор `both`: PrimeVue вешает либо mouse-, либо focus-события.
  // С `focus: true` он биндит focus/blur/keydown, а mouse-набор добавляем сами.
  instance.bindEvents = function (el, options) {
    bindEvents.call(this, el, options);
    const host = el as TooltipHost;
    if (host.$_ptooltipModifiers?.both && !mouseHandlers) {
      mouseHandlers = {
        enter: (event) => this.onMouseEnter(event, options),
        leave: (event) => this.onMouseLeave(event),
        click: (event) => this.onClick(event),
      };
      el.addEventListener('mouseenter', mouseHandlers.enter);
      el.addEventListener('mouseleave', mouseHandlers.leave);
      el.addEventListener('click', mouseHandlers.click);
    }
  };

  instance.unbindEvents = function (el) {
    unbindEvents.call(this, el);
    if (mouseHandlers) {
      el.removeEventListener('mouseenter', mouseHandlers.enter);
      el.removeEventListener('mouseleave', mouseHandlers.leave);
      el.removeEventListener('click', mouseHandlers.click);
      mouseHandlers = undefined;
    }
  };

  instance.show = function (target, binding, delay) {
    clearTimeout(hideTimer);
    hideTimer = undefined;
    clearTimeout(showTimer);
    if (!this.getTooltipElement(target)) {
      show.call(this, target, binding, delay);
      showTimer = this.timer;
    }
  };

  instance.hide = function (target, delay = 0) {
    clearTimeout(showTimer);
    clearTimeout(hideTimer);
    hideTimer = undefined;
    if (delay > 0 && this.getTooltipElement(target)) {
      hideTimer = setTimeout(() => {
        hideTimer = undefined;
        hide.call(this, target);
      }, delay);
    } else {
      hide.call(this, target);
    }
  };

  instance.create = function (target) {
    const overlay = create.call(this, target);
    const ids = descriptionIds(target);
    if (overlay.id && !ids.includes(overlay.id)) {
      addedDescription = overlay.id;
      target.setAttribute('aria-describedby', [...ids, overlay.id].join(' '));
    }
    return overlay;
  };

  instance.remove = function (target) {
    if (addedDescription) {
      const ids = descriptionIds(target).filter(
        (id) => id !== addedDescription
      );
      if (ids.length) {
        target.setAttribute('aria-describedby', ids.join(' '));
      } else {
        target.removeAttribute('aria-describedby');
      }
      addedDescription = undefined;
    }
    remove.call(this, target);
  };
}

export const tooltipDirective: ObjectDirective<TooltipHost, TooltipOptions> = {
  ...Tooltip,
  created(el, binding, vnode, prevVNode) {
    normalizeOptions(binding);
    Tooltip.created?.(el, binding, vnode, prevVNode);
    if (el.$tooltip) {
      adaptInstance(el.$tooltip);
    }
  },
  updated(el, binding, vnode, prevVNode) {
    normalizeOptions(binding);
    const previous = prevVNode.dirs?.find(
      ({ dir }) => dir === tooltipDirective
    );
    const old = binding.oldValue;
    const current = binding.value;
    const eventChanged =
      previous?.modifiers.focus !== binding.modifiers.focus ||
      previous?.modifiers.both !== binding.modifiers.both;
    if (
      !eventChanged &&
      old?.value === current.value &&
      old?.disabled === current.disabled &&
      old?.showDelay === current.showDelay &&
      old?.hideDelay === current.hideDelay &&
      ['top', 'bottom', 'left', 'right'].every(
        (position) =>
          previous?.modifiers[position] === binding.modifiers[position]
      )
    ) {
      return;
    }

    const instance = el.$tooltip;
    const target = instance?.getTarget(el);
    const keepOpen =
      target && !instance?.isHiding?.() && instance?.getTooltipElement(target);
    if (instance && target) {
      instance.hide(target);
      // Снимаем подписки, пока PrimeVue ещё не заменил модификаторы.
      if (eventChanged) {
        instance.unbindEvents(target);
      }
    }
    Tooltip.updated?.(el, binding, vnode, prevVNode);
    if (
      instance &&
      target &&
      keepOpen &&
      !eventChanged &&
      !current.disabled &&
      current.value?.trim()
    ) {
      el.$tooltip?.show(target, binding, 0);
    }
  },
};
