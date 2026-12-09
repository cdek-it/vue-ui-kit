<script setup lang="ts">
import { computed, ref, useId } from 'vue';
import ToggleSwitch from 'primevue/toggleswitch';
import {
  IconAlertCircle,
  IconAlertTriangle,
  IconCircleCheck,
  IconCircleX,
  IconInfoCircle,
} from '@tabler/icons-vue';
import { getValidators } from '@/components/form/services/Validators';
import type {
  ExtraToggleSwitchProps,
  ExtraToggleSwitchChangeEvent,
} from './types';

const props = withDefaults(defineProps<ExtraToggleSwitchProps>(), {
  labelPosition: 'right',
  severityCaption: 'base',
  showCaptionIcon: true,
});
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

const captionIcon = computed(() => {
  switch (props.severityCaption) {
    case 'info':
      return IconInfoCircle;
    case 'success':
      return IconCircleCheck;
    case 'warning':
      return IconAlertTriangle;
    case 'danger':
      return IconCircleX;
    default:
      return IconAlertCircle;
  }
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
        :class="`extra-toggle-switch__caption--${severityCaption}`"
      >
        <component
          :is="captionIcon"
          v-if="showCaptionIcon"
          class="extra-toggle-switch__caption-icon"
          aria-hidden="true"
        />
        {{ caption }}
      </span>
    </div>
  </div>
</template>

<style scoped>
.extra-toggle-switch {
  display: inline-flex;
  align-items: flex-start;
  gap: var(--p-dimension-space-350);
}

/* Строка с подписью занимает ширину формы, как в Figma; один switch остаётся по контенту. */
.extra-toggle-switch:has(.extra-toggle-switch__copy) {
  inline-size: 100%;
}

/* Длинная подпись не должна сжимать сам переключатель. */
.extra-toggle-switch :deep(.p-toggleswitch) {
  flex: none;
}

.extra-toggle-switch--left {
  flex-direction: row-reverse;
}

.extra-toggle-switch__copy {
  display: flex;
  flex-direction: column;
  min-inline-size: 0;
  padding-block-start: var(--p-dimension-space-50);
  overflow-wrap: anywhere;
}

.extra-toggle-switch__label {
  font-size: var(--p-fonts-font-size-200);
  line-height: var(--p-fonts-line-height-400);
  color: var(--p-color-fg-default);
}

.extra-toggle-switch__caption {
  display: flex;
  align-items: center;
  gap: var(--p-dimension-space-50);
  line-height: var(--p-fonts-line-height-200);
  letter-spacing: var(--p-fonts-letter-spacing-200);
  color: var(--p-color-fg-muted);
  font-size: var(--p-fonts-font-size-200);
}

.extra-toggle-switch__caption--info {
  color: var(--p-color-fg-status-info-default);
}

.extra-toggle-switch__caption--success {
  color: var(--p-color-fg-status-success-default);
}

.extra-toggle-switch__caption--warning {
  color: var(--p-color-fg-status-warning-default);
}

.extra-toggle-switch__caption--danger {
  color: var(--p-color-fg-status-danger-default);
}

.extra-toggle-switch__caption-icon {
  flex: none;
  inline-size: var(--p-dimension-size-400);
  block-size: var(--p-dimension-size-400);
}

.extra-toggle-switch__required {
  color: var(--p-color-fg-status-danger-default);
}
/* Кольцо фокуса задаёт токен toggleswitch.focusRing.shadow.
   У PrimeVue нет component-токена цвета рамки в фокусе,
   поэтому 1 px neutral strong из Figma добавляем здесь. */
.extra-toggle-switch
  :deep(
    .p-toggleswitch:not(.p-invalid)
      .p-toggleswitch-input:focus-visible
      + .p-toggleswitch-slider
  ) {
  border-color: var(--p-color-border-neutral-strong);
}

/* Вариант с ошибкой сохраняет собственное кольцо, в том числе в фокусе.
   В PrimeVue нет токена кольца для invalid, поэтому задаём его в обёртке. */
.extra-toggle-switch.extra-toggle-switch--invalid
  :deep(.p-toggleswitch.p-invalid:not(.p-disabled) > .p-toggleswitch-slider) {
  border-color: var(--p-toggleswitch-invalid-border-color);
  box-shadow: 0 0 0 var(--p-toggleswitch-focus-ring-width)
    var(--p-color-border-status-danger-focus);
}
</style>
