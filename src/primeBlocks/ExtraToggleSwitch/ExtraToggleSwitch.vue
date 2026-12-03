<script setup lang="ts">
import { useId } from 'vue';
import ToggleSwitch from 'primevue/toggleswitch';
import type {
  ExtraToggleSwitchProps,
  ExtraToggleSwitchChangeEvent,
} from './types';

defineProps<ExtraToggleSwitchProps>();
const model = defineModel<boolean>({ default: false });
const emit = defineEmits<{
  change: [event: ExtraToggleSwitchChangeEvent];
}>();
const inputId = useId();
const captionId = `${inputId}-caption`;

function onChange(originalEvent: Event) {
  if (originalEvent.target instanceof HTMLInputElement) {
    emit('change', { checked: originalEvent.target.checked, originalEvent });
  }
}
</script>

<template>
  <div
    class="extra-toggle-switch"
    :class="{ 'extra-toggle-switch--left': labelPosition === 'left' }"
  >
    <ToggleSwitch
      v-model="model"
      :input-id="inputId"
      :disabled="disabled"
      :invalid="invalid"
      :pt="{
        input: {
          required: required || undefined,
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
  color: var(--p-color-fg-muted);
  font-size: var(--p-fonts-font-size-200);
}

.extra-toggle-switch__required {
  color: var(--p-color-fg-status-danger-default);
}
</style>
