<script setup lang="ts">
import { computed } from 'vue';
import Divider from 'primevue/divider';
import type { ExtraDividerProps } from './types';

const props = withDefaults(defineProps<ExtraDividerProps>(), {
  layout: 'horizontal',
  type: 'solid',
  align: 'center',
});

defineSlots<{
  content?: () => unknown;
  default?: () => unknown;
}>();

const alignment = computed(() => {
  const { align, layout } = props;
  if (layout === 'vertical') {
    return align === 'top' || align === 'bottom' ? align : 'center';
  }
  return align === 'left' || align === 'right' ? align : 'center';
});
</script>

<template>
  <Divider
    class="extra-divider"
    :class="[
      `extra-divider--${layout}`,
      { 'extra-divider--dash': type === 'dash' },
    ]"
    :layout="layout"
    :align="alignment"
    :type="type === 'dash' ? 'dashed' : 'solid'"
  >
    <template v-if="$slots.content || $slots.default" #default>
      <span class="extra-divider__content">
        <slot name="content"><slot /></slot>
      </span>
    </template>
  </Divider>
</template>

<style scoped>
/* Если Prime не генерирует переменные контента, используем те же семантические значения темы. */
.extra-divider :deep(.p-divider-content) {
  background: var(
    --p-divider-content-background,
    var(--p-color-bg-surface-default-default)
  );
  color: var(--p-divider-content-color, var(--p-color-fg-muted));
}

/* Prime рисует линию на всю длину. В макете с обоих концов есть отступ. */
.extra-divider--horizontal::before {
  inset-block-start: calc(50% - var(--p-dimension-border-width-100));
  inset-inline: var(--p-dimension-space-200);
  inline-size: auto;
}

.extra-divider--vertical::before {
  inset-block: var(--p-dimension-space-200);
  inset-inline-start: calc(50% - var(--p-dimension-border-width-100));
  block-size: auto;
}

/* Prime задаёт браузерный dashed без настройки длины штрихов и пробелов. */
.extra-divider.extra-divider--dash::before {
  --extra-divider-stroke: var(--p-dimension-border-width-100);
  --extra-divider-dash-period: var(--p-dimension-space-150);
  border: 0;
  background: repeating-linear-gradient(
    var(--extra-divider-dash-direction),
    var(--p-divider-border-color) 0 var(--extra-divider-stroke),
    transparent var(--extra-divider-stroke) var(--extra-divider-dash-period)
  );
}

.extra-divider--horizontal.extra-divider.extra-divider--dash::before {
  --extra-divider-dash-direction: to right;
  block-size: var(--extra-divider-stroke);
}

.extra-divider--vertical.extra-divider.extra-divider--dash::before {
  --extra-divider-dash-direction: to bottom;
  inline-size: var(--extra-divider-stroke);
}

.extra-divider :deep(.p-divider-content) {
  display: flex;
  align-items: center;
}

/* Design conflict DTC-DIVIDER-001: по оси линии в макете 10 px вместо 8 px. */
.extra-divider.extra-divider--horizontal :deep(.p-divider-content) {
  padding-inline: var(--p-dimension-space-300);
}

.extra-divider.extra-divider--vertical :deep(.p-divider-content) {
  padding-block: var(--p-dimension-space-300);
}

.extra-divider__content {
  display: inline-flex;
  align-items: center;
  gap: var(--p-divider-content-gap);
  font-family: var(--p-fonts-font-family-base), sans-serif;
  font-size: var(--p-fonts-font-size-200);
  font-weight: var(--p-fonts-font-weight-medium);
  line-height: var(--p-fonts-line-height-200);
  text-transform: uppercase;
}

.extra-divider__content :deep(svg),
.extra-divider__content :deep(i) {
  flex: none;
  inline-size: var(--p-divider-icon-size);
  block-size: var(--p-divider-icon-size);
  font-size: var(--p-divider-icon-size);
}
</style>
