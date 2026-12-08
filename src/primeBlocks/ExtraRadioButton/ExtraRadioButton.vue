<script setup lang="ts">
import { computed, ref, useId } from 'vue';
import {
  IconAlertCircle,
  IconAlertTriangle,
  IconCircleCheck,
  IconCircleX,
  IconInfoCircle,
} from '@tabler/icons-vue';
import RadioButton from 'primevue/radiobutton';
import { getValidators } from '@/components/form/services/Validators';
import type {
  ExtraRadioButtonClickEvent,
  ExtraRadioButtonProps,
} from './types';

const props = withDefaults(defineProps<ExtraRadioButtonProps>(), {
  label: '',
  labelPosition: 'right',
  caption: '',
  severityCaption: 'base',
  showCaptionIcon: true,
});
const value = computed(() => (props.value === undefined ? null : props.value));
const model = defineModel<unknown>({ default: null });
const emit = defineEmits<{
  click: [event: ExtraRadioButtonClickEvent];
  focus: [event: Event];
  blur: [event: Event];
}>();

const inputId = useId();
const captionId = `${inputId}-caption`;
const validationRequested = ref(false);
const validateRequired = getValidators().parseRules('required').required;
const isInvalid = computed(
  () =>
    props.invalid ||
    (validationRequested.value &&
      props.required &&
      !props.disabled &&
      validateRequired(model.value == null ? '' : 'on') !== true)
);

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
</script>

<template>
  <div
    class="extra-radio-button"
    :class="{
      'extra-radio-button--left': labelPosition === 'left',
      'extra-radio-button--disabled': disabled,
    }"
  >
    <RadioButton
      :model-value="model"
      :value="value"
      :input-id="inputId"
      :name="name"
      :aria-label="ariaLabel"
      :aria-labelledby="ariaLabelledBy"
      :tabindex="tabindex"
      :disabled="disabled"
      :invalid="isInvalid"
      :pt="{
        input: {
          autofocus: autofocus || undefined,
          required: required || undefined,
          'aria-required': required || undefined,
          'aria-describedby': caption ? captionId : undefined,
          onInvalid: () => (validationRequested = true),
        },
      }"
      @update:model-value="model = $event"
      @change="emit('click', { value, originalEvent: $event })"
      @focus="emit('focus', $event)"
      @blur="emit('blur', $event)"
    />
    <div v-if="label || caption || required" class="extra-radio-button__copy">
      <label
        v-if="label || required"
        :for="inputId"
        class="extra-radio-button__label"
      >
        <span
          v-if="required"
          class="extra-radio-button__required"
          aria-hidden="true"
          >*</span
        >{{ label }}
      </label>
      <span
        v-if="caption"
        :id="captionId"
        class="extra-radio-button__caption"
        :class="`extra-radio-button__caption--${severityCaption}`"
      >
        <component
          :is="captionIcon"
          v-if="showCaptionIcon"
          class="extra-radio-button__caption-icon"
          aria-hidden="true"
        />
        {{ caption }}
      </span>
    </div>
  </div>
</template>

<style scoped>
.extra-radio-button {
  display: inline-flex;
  align-items: flex-start;
  gap: var(--p-dimension-space-350);
}

.extra-radio-button--left {
  flex-direction: row-reverse;
}

.extra-radio-button__copy {
  display: flex;
  flex-direction: column;
  min-inline-size: 0;
  overflow-wrap: anywhere;
}

.extra-radio-button__label {
  /* Figma: первая строка подписи центрируется с 24 px радиокнопкой
     (line-height 20 + 2 px сверху), caption остаётся ниже. */
  padding-block-start: calc(
    (var(--p-radiobutton-height) - var(--p-fonts-line-height-400)) / 2
  );
  color: var(--p-color-fg-default);
  font-size: var(--p-fonts-font-size-200);
  line-height: var(--p-fonts-line-height-400);
}

.extra-radio-button:not(.extra-radio-button--disabled)
  .extra-radio-button__label {
  cursor: pointer;
}

.extra-radio-button--disabled :deep(.p-radiobutton-input) {
  cursor: default;
}

.extra-radio-button__caption {
  display: flex;
  align-items: center;
  gap: var(--p-dimension-space-50);
  letter-spacing: var(--p-fonts-letter-spacing-200);
  color: var(--p-color-fg-muted);
  font-size: var(--p-fonts-font-size-200);
  line-height: var(--p-fonts-line-height-200);
}

.extra-radio-button__caption--info {
  color: var(--p-color-fg-status-info-default);
}

.extra-radio-button__caption--success {
  color: var(--p-color-fg-status-success-default);
}

.extra-radio-button__caption--warning {
  color: var(--p-color-fg-status-warning-default);
}

.extra-radio-button__caption--danger {
  color: var(--p-color-fg-status-danger-default);
}

.extra-radio-button__caption-icon {
  flex: none;
  inline-size: var(--p-dimension-size-400);
  block-size: var(--p-dimension-size-400);
}

.extra-radio-button__required {
  color: var(--p-color-fg-status-danger-default);
}

/* Заливка и точка переключаются сразу, чтобы у группы был один видимый выбор. */
.extra-radio-button :deep(.p-radiobutton-box) {
  transition-property: border-color, box-shadow, outline-color;
}

.extra-radio-button :deep(.p-radiobutton-icon) {
  transition-property: none;
}

/* Prime задаёт цвет границы invalid. В макете вокруг неё есть кольцо ошибки. */
.extra-radio-button
  :deep(.p-radiobutton.p-invalid:not(.p-disabled) > .p-radiobutton-box) {
  border-color: var(--p-radiobutton-invalid-border-color);
  box-shadow: 0 0 0 var(--p-radiobutton-focus-ring-width)
    var(--p-color-border-status-danger-focus);
}
</style>
