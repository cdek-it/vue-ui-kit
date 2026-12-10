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

const RenderTrigger = defineComponent({
  setup: () => () => {
    const children = slots.default?.();
    const targets = children?.filter(
      (node) =>
        node.type !== Comment &&
        !(node.type === Text && !String(node.children ?? '').trim())
    );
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
  },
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
</style>
