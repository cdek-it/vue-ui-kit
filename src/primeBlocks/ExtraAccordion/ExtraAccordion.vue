<script setup lang="ts">
import { computed, provide, shallowRef, watch } from 'vue';
import Accordion, {
  type AccordionEmitsOptions,
  type AccordionSlots,
} from 'primevue/accordion';
import { accordionContext } from './accordionContext';
import type { ExtraAccordionProps } from './types';

const props = defineProps<ExtraAccordionProps>();
const emit = defineEmits<{ open: []; close: [] }>();
defineSlots<AccordionSlots>();

const expanded = shallowRef<string[]>([]);
const panels = new Map<string, (expanded: boolean) => void>();
// PrimeVue mutates its multiple selection in place, so pass it a copy.
const value = computed(() =>
  props.multiple ? [...expanded.value] : expanded.value[0]
);

function applyUserSelection(next: string[]) {
  const previous = expanded.value;
  expanded.value = next;
  for (const id of previous) {
    if (!next.includes(id)) {
      panels.get(id)?.(false);
      emit('close');
    }
  }
  for (const id of next) {
    if (!previous.includes(id)) {
      panels.get(id)?.(true);
      emit('open');
    }
  }
}

function onValueChange(
  value: Parameters<AccordionEmitsOptions['update:value']>[0]
) {
  const next = Array.isArray(value) ? value : value == null ? [] : [value];
  applyUserSelection([...next]);
}

provide(accordionContext, {
  register(id, notify) {
    panels.set(id, notify);
    return () => {
      panels.delete(id);
      expanded.value = expanded.value.filter((active) => active !== id);
    };
  },
  setExpanded(id, isExpanded) {
    if (!isExpanded) {
      expanded.value = expanded.value.filter((active) => active !== id);
    } else if (!expanded.value.includes(id)) {
      expanded.value = props.multiple ? [...expanded.value, id] : [id];
    }
  },
});

watch(
  () => props.multiple,
  (multiple) => {
    if (!multiple && expanded.value.length > 1) {
      applyUserSelection(expanded.value.slice(0, 1));
    }
  }
);
</script>

<template>
  <Accordion
    class="extra-accordion"
    :multiple="multiple"
    :value="value"
    @update:value="onValueChange"
  >
    <slot />
  </Accordion>
</template>
