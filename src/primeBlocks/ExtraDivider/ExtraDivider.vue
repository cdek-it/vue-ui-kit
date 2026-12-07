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

.extra-divider__content {
  display: inline-flex;
  align-items: center;
  gap: var(--p-divider-content-gap);
  font-family: var(--p-fonts-font-family-heading),
    var(--p-fonts-font-family-base), sans-serif;
  font-size: var(--p-fonts-font-size-100);
  font-weight: var(--p-fonts-font-weight-demibold);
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
