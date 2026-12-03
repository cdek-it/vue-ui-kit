<script setup lang="ts">
import { computed, ref, useId } from 'vue';
import { IconInfoCircle } from '@tabler/icons-vue';
import Checkbox from 'primevue/checkbox';
import { getValidators } from '@/components/form/services/Validators';
import type { ExtraCheckboxProps, ExtraCheckboxChangeEvent } from './types';

const props = defineProps<ExtraCheckboxProps>();
const model = defineModel<boolean | string[]>({ default: false });
const checkboxValue = computed(() => {
  if (props.value === undefined) {
    return model.value === true;
  }
  return Array.isArray(model.value) ? model.value : [];
});
const emit = defineEmits<{
  change: [event: ExtraCheckboxChangeEvent];
  'update:indeterminate': [value: boolean];
}>();
const inputId = useId();
const captionId = `${inputId}-caption`;
const validateRequired = getValidators().parseRules('required').required;
const validationRequested = ref(false);

const isInvalid = computed(() => {
  if (props.invalid) {
    return true;
  }
  if (!validationRequested.value || !props.required || props.disabled) {
    return false;
  }

  const checked = Array.isArray(checkboxValue.value)
    ? props.value !== undefined && checkboxValue.value.includes(props.value)
    : checkboxValue.value && !props.indeterminate;
  return validateRequired(checked ? 'on' : '') !== true;
});

function onChange(originalEvent: Event) {
  if (originalEvent.target instanceof HTMLInputElement) {
    emit('change', { checked: originalEvent.target.checked, originalEvent });
  }
}
</script>

<template>
  <div
    class="extra-checkbox"
    :class="{ 'extra-checkbox--left': labelPosition === 'left' }"
  >
    <Checkbox
      :model-value="checkboxValue"
      @update:model-value="model = $event"
      :input-id="inputId"
      :disabled="disabled"
      :invalid="isInvalid"
      :pt="{
        input: {
          onInvalid: () => (validationRequested = true),
          'aria-required': required || undefined,
          'aria-describedby': caption ? captionId : undefined,
        },
      }"
      :binary="value === undefined"
      :value="value"
      :indeterminate="indeterminate"
      :required="required"
      @update:indeterminate="emit('update:indeterminate', $event)"
      @change="onChange"
    />
    <div v-if="label || caption || required" class="extra-checkbox__copy">
      <label
        v-if="label || required"
        :for="inputId"
        class="extra-checkbox__label"
      >
        <span
          v-if="required"
          class="extra-checkbox__required"
          aria-hidden="true"
          >*</span
        >{{ label }}
      </label>
      <span v-if="caption" :id="captionId" class="extra-checkbox__caption">
        <IconInfoCircle
          class="extra-checkbox__caption-icon"
          aria-hidden="true"
        />
        {{ caption }}
      </span>
    </div>
  </div>
</template>

<style scoped>
.extra-checkbox {
  display: inline-flex;
  align-items: flex-start;
  gap: var(--p-dimension-space-350);
}

.extra-checkbox--left {
  flex-direction: row-reverse;
}

.extra-checkbox__copy {
  display: flex;
  flex-direction: column;
  min-inline-size: 0;
  overflow-wrap: anywhere;
  padding-block-start: var(--p-dimension-space-50);
}

.extra-checkbox__label {
  font-size: var(--p-fonts-font-size-200);
  line-height: var(--p-fonts-line-height-400);
  color: var(--p-color-fg-default);
}

.extra-checkbox__caption {
  display: flex;
  align-items: flex-start;
  gap: var(--p-dimension-space-50);
  line-height: var(--p-fonts-line-height-200);
  letter-spacing: var(--p-fonts-letter-spacing-200);
  color: var(--p-color-fg-muted);
  font-size: var(--p-fonts-font-size-100);
}

.extra-checkbox__caption-icon {
  flex: none;
  inline-size: var(--p-dimension-size-400);
  block-size: var(--p-dimension-size-400);
}

.extra-checkbox__required {
  color: var(--p-color-fg-status-danger-default);
}

/* Prime supplies the base states, with the mixed state using the checked palette in the DS. */
.extra-checkbox :deep(.p-checkbox-box) {
  border-width: var(--p-checkbox-border-width);
}

.extra-checkbox
  :deep(.p-checkbox[data-p-indeterminate]:not(.p-disabled) .p-checkbox-box) {
  background: var(--p-checkbox-checked-background);
}

.extra-checkbox
  :deep(
    .p-checkbox[data-p-indeterminate]:not(.p-disabled)
      .p-checkbox-box
      .p-checkbox-icon
  ) {
  color: var(--p-checkbox-icon-checked-color);
}

.extra-checkbox
  :deep(
    .p-checkbox[data-p-indeterminate]:not(.p-disabled):not(.p-invalid)
      .p-checkbox-input:not(:focus-visible)
      + .p-checkbox-box
  ) {
  border-color: var(--p-checkbox-checked-border-color);
}

.extra-checkbox
  :deep(
    .p-checkbox[data-p-indeterminate]:not(.p-disabled):hover .p-checkbox-box
  ) {
  background: var(--p-checkbox-checked-hover-background);
}
.extra-checkbox
  :deep(
    .p-checkbox[data-p-indeterminate]:not(.p-disabled):not(.p-invalid)
      .p-checkbox-input:hover:not(:focus-visible)
      + .p-checkbox-box
  ) {
  border-color: var(--p-checkbox-checked-hover-border-color);
}

/* Design conflict DTC-CHECKBOX-001: unchecked danger has a 1px border from
   invalidBorderColor and a translucent ring; checked and indeterminate have
   no border. Prime applies invalidBorderColor to every invalid state, so the
   ring is drawn here for all states and the border is suppressed only for the
   filled ones. */
.extra-checkbox
  :deep(.p-checkbox.p-invalid:not(.p-disabled) > .p-checkbox-box) {
  box-shadow: 0 0 0 var(--p-checkbox-focus-ring-width)
    var(--p-color-border-status-danger-focus);
}

.extra-checkbox
  :deep(
    .p-checkbox.p-invalid.p-checkbox-checked:not(.p-disabled) > .p-checkbox-box
  ),
.extra-checkbox
  :deep(
    .p-checkbox.p-invalid[data-p-indeterminate]:not(.p-disabled)
      > .p-checkbox-box
  ) {
  border-color: transparent;
}

.extra-checkbox
  :deep(
    .p-checkbox[data-p-indeterminate]:not(.p-disabled):hover .p-checkbox-icon
  ) {
  color: var(--p-checkbox-icon-checked-hover-color);
}
</style>
