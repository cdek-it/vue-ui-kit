<script setup lang="ts">
import {
  cloneVNode,
  Comment,
  defineComponent,
  Fragment,
  Text,
  withDirectives,
} from 'vue';
import type { VNode } from 'vue';
import { tooltipDirective } from './tooltipDirective';
import type { ExtraTooltipProps } from './types';

const props = withDefaults(defineProps<ExtraTooltipProps>(), {
  position: 'right',
  event: 'hover',
  showDelay: 0,
  hideDelay: 0,
  tooltipDisabled: false,
});

const slots = defineSlots<{ default(): VNode[] }>();

/** Значимые узлы слота: без комментариев и пустых текстовых узлов. */
function slotTargets(children?: VNode[]) {
  return children?.filter(
    (node) =>
      node.type !== Comment &&
      !(node.type === Text && !String(node.children ?? '').trim())
  );
}

/**
 * Рендер без собственного DOM: клонирует единственный элемент слота и вешает
 * на него директиву тултипа. Если в слоте не ровно один элемент (или это
 * текст/фрагмент), содержимое рендерится как есть.
 */
function renderTrigger() {
  const children = slots.default?.();
  const targets = slotTargets(children);
  const target = targets?.[0];
  if (
    targets?.length !== 1 ||
    !target ||
    target.type === Text ||
    target.type === Fragment
  ) {
    return children;
  }

  return withDirectives(cloneVNode(target), [
    [
      tooltipDirective,
      {
        value: props.text,
        showDelay: props.showDelay,
        hideDelay: props.hideDelay,
        disabled: props.tooltipDisabled,
        class: 'extra-tooltip',
      },
      undefined,
      {
        [props.position]: true,
        focus: props.event !== 'hover',
        both: props.event === 'both',
      },
    ],
  ]);
}

// Не функциональный компонент: директиве PrimeVue нужен инстанс
// (BaseDirective читает binding.instance.$primevue), а у функциональных
// компонентов binding.instance === null.
const RenderTrigger = defineComponent({
  name: 'ExtraTooltipTrigger',
  setup: () => renderTrigger,
});
</script>

<template>
  <RenderTrigger />
</template>

<style scoped>
/* Оверлей телепортируется в body, поэтому scoped-контекст не сохраняется.
   Документированный :global строго ограничен собственным классом .extra-tooltip
   (правило AGENTS.md о teleport-компонентах). Component-level токенов
   типографики у tooltip нет — используются semantic-токены напрямую. */
:global(.extra-tooltip .p-tooltip-text) {
  font-family: var(--p-fonts-font-family-base);
  font-size: var(--p-fonts-font-size-200);
  font-weight: var(--p-fonts-font-weight-regular);
  line-height: var(--p-fonts-line-height-300);
}

/* Стрелка остаётся на размере PrimeVue (gutter = 4px → 4×8). Макет задаёт
   3.5×7 (Figma 24:1369), но контейнер резервирует под стрелку ровно gutter:
   уменьшение стрелки оставляет субпиксельную щель между ней и контейнером
   (видимый артефакт), а правка gutter-токена меняет и отступ до триггера.
   Отклонение 0.5px задокументировано в PR как осознанное. */
</style>
