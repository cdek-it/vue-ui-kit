<script setup lang="ts">
import { computed, ref, useId } from 'vue';
import ToggleSwitch from 'primevue/toggleswitch';
import { getValidators } from '@/components/form/services/Validators';
import type {
  ExtraToggleSwitchProps,
  ExtraToggleSwitchChangeEvent,
} from './types';

const props = defineProps<ExtraToggleSwitchProps>();
const model = defineModel<boolean>({ default: false });
const emit = defineEmits<{
  change: [event: ExtraToggleSwitchChangeEvent];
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

  const checked = model.value;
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
    class="extra-toggle-switch"
    :class="{
      'extra-toggle-switch--left': labelPosition === 'left',
      'extra-toggle-switch--invalid': isInvalid,
    }"
  >
    <ToggleSwitch
      v-model="model"
      :input-id="inputId"
      :disabled="disabled"
      :invalid="isInvalid"
      :pt="{
        input: {
          required: required || undefined,
          onInvalid: () => (validationRequested = true),
          'aria-required': required || undefined,
          'aria-describedby': caption ? captionId : undefined,
        },
      }"
      @change="onChange"
    />
    <div v-if="label || caption || required" class="extra-toggle-switch__copy">
      <label
        v-if="label || required"
        :for="inputId"
        class="extra-toggle-switch__label"
      >
        <span
          v-if="required"
          class="extra-toggle-switch__required"
          aria-hidden="true"
          >*</span
        >{{ label }}
      </label>
      <span
        v-if="caption"
        :id="captionId"
        class="extra-toggle-switch__caption"
        >{{ caption }}</span
      >
    </div>
  </div>
</template>

<style scoped>
.extra-toggle-switch {
  display: inline-flex;
  align-items: center;
  gap: var(--p-dimension-space-350);
}

.extra-toggle-switch--left {
  flex-direction: row-reverse;
}

.extra-toggle-switch__copy {
  display: flex;
  flex-direction: column;
  min-inline-size: 0;
  overflow-wrap: anywhere;
}

.extra-toggle-switch__label {
  font-size: var(--p-fonts-font-size-200);
  line-height: var(--p-fonts-line-height-400);
  color: var(--p-color-fg-default);
}

.extra-toggle-switch__caption {
  line-height: var(--p-fonts-line-height-300);
  letter-spacing: var(--p-fonts-letter-spacing-200);
  color: var(--p-color-fg-muted);
  font-size: var(--p-fonts-font-size-200);
}

.extra-toggle-switch__required {
  color: var(--p-color-fg-status-danger-default);
}
/* Design conflict DTC-TOGGLESWITCH-001: В экспорте кольцо фокуса отключено. */
.extra-toggle-switch
  :deep(
    .p-toggleswitch .p-toggleswitch-input:focus-visible + .p-toggleswitch-slider
  ) {
  box-shadow: 0 0 0 var(--p-toggleswitch-focus-ring-width)
    var(--p-color-border-neutral-focus);
}
/* End design conflict DTC-TOGGLESWITCH-001 */

/* PrimeVue использует общую рамку трека. В фокусе задаём цвет из Figma. */
.extra-toggle-switch
  :deep(
    .p-toggleswitch:not(.p-invalid)
      .p-toggleswitch-input:focus-visible
      + .p-toggleswitch-slider
  ) {
  border-color: var(--p-color-border-neutral-strong);
}

/* The danger variant keeps its own ring, including when focused. */
.extra-toggle-switch.extra-toggle-switch--invalid
  :deep(.p-toggleswitch.p-invalid:not(.p-disabled) > .p-toggleswitch-slider) {
  border-color: var(--p-toggleswitch-invalid-border-color);
  box-shadow: 0 0 0 var(--p-toggleswitch-focus-ring-width)
    var(--p-color-border-status-danger-focus);
}
</style>
