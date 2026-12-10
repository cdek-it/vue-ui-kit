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
  unbindEvents(el: HTMLElement): void;
  show(el: HTMLElement, binding: Binding, delay: number): void;
  hide(el: HTMLElement, delay?: number): void;
  create(el: HTMLElement): HTMLElement;
  remove(el: HTMLElement): void;
}

type TooltipHost = HTMLElement & { $tooltip?: PrimeTooltip };

function descriptionIds(target: HTMLElement) {
  return (
    target.getAttribute('aria-describedby')?.split(/\s+/).filter(Boolean) ?? []
  );
}

function adaptInstance(instance: PrimeTooltip) {
  const { show, hide, create, remove } = instance;
  let showTimer: Timer | undefined;
  let hideTimer: Timer | undefined;
  let addedDescription: string | undefined;
  instance.isHiding = () => hideTimer !== undefined;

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
    Tooltip.created?.(el, binding, vnode, prevVNode);
    if (el.$tooltip) {
      adaptInstance(el.$tooltip);
    }
  },
  updated(el, binding, vnode, prevVNode) {
    const previous = prevVNode.dirs?.find(
      ({ dir }) => dir === tooltipDirective
    );
    const old = binding.oldValue;
    const current = binding.value;
    const eventChanged = previous?.modifiers.focus !== binding.modifiers.focus;
    if (
      !eventChanged &&
      old?.value === current.value &&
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
      current.value?.trim()
    ) {
      el.$tooltip?.show(target, binding, 0);
    }
  },
};
