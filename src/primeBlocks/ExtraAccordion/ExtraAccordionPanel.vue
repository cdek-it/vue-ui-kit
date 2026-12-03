<script setup lang="ts">
import { inject, onBeforeUnmount, useId, watch } from 'vue';
import AccordionPanel from 'primevue/accordionpanel';
import AccordionHeader from 'primevue/accordionheader';
import AccordionContent from 'primevue/accordioncontent';
import { accordionContext } from './accordionContext';
import type { ExtraAccordionPanelProps } from './types';

const props = defineProps<ExtraAccordionPanelProps>();
const emit = defineEmits<{ 'update:expanded': [expanded: boolean] }>();
defineSlots<{
  header(): unknown;
  content(): unknown;
}>();

const id = useId();
const accordion = inject(accordionContext);
const unregister = accordion?.register(id, (expanded) =>
  emit('update:expanded', expanded)
);
watch(
  () => props.expanded,
  (expanded) => accordion?.setExpanded(id, Boolean(expanded)),
  {
    immediate: true,
  }
);
onBeforeUnmount(() => unregister?.());
</script>

<template>
  <AccordionPanel
    class="extra-accordion-panel"
    :value="id"
    :disabled="disabled"
  >
    <AccordionHeader class="extra-accordion-panel__header">
      <span class="extra-accordion-panel__label">
        <i v-if="icon" :class="icon" aria-hidden="true" />
        <slot name="header" />
      </span>
    </AccordionHeader>
    <AccordionContent>
      <slot name="content" />
    </AccordionContent>
  </AccordionPanel>
</template>

<style scoped>
.extra-accordion-panel {
  /* Design conflict DTC-ACCORDION-001: the separator is 1px in Figma. */
  border-block-end-width: 0;
  box-shadow: inset 0 calc(-1 * var(--p-dimension-border-width-100)) 0
    var(--p-accordion-panel-border-color);
}

.extra-accordion-panel[data-p-disabled='true'] {
  /* Design conflict DTC-ACCORDION-001: Figma uses 50% panel opacity. */
  opacity: var(--p-effects-opacity-50);
}

.extra-accordion-panel :deep(.p-accordioncontent-content) {
  /* The Figma panel has a 35px content slot and 14px bottom padding. */
  box-sizing: border-box;
  min-block-size: 3.0625rem;
}

.extra-accordion-panel__header {
  box-sizing: border-box;
  /* Figma reserves 35px of content height in addition to the vertical padding. */
  min-block-size: 3.9375rem;
  font-family: var(--p-fonts-font-family-base);
  font-size: var(--p-fonts-font-size-400);
  line-height: var(--p-fonts-line-height-300);
}

.extra-accordion-panel__header :deep(.p-accordionheader-toggle-icon) {
  width: var(--p-accordion-ext-header-icon-size);
  height: var(--p-accordion-ext-header-icon-size);
}

.extra-accordion-panel__label {
  display: inline-flex;
  align-items: center;
  gap: var(--p-accordion-ext-header-gap);
}

.extra-accordion-panel__label > i {
  font-size: var(--p-accordion-ext-header-icon-size);
}
</style>
