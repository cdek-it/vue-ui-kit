<script setup lang="ts">
import { computed, ref, useAttrs, useId } from 'vue';
import {
  IconAlertCircle,
  IconAlertTriangle,
  IconCircleCheck,
  IconCircleX,
  IconInfoCircle,
} from '@tabler/icons-vue';
import { FloatLabel } from 'primevue';
import { getValidators } from '@/components/form/services/Validators';
import ExtraInputTextField from './ExtraInputTextField.vue';
import type { ExtraInputTextProps } from './types';

defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<ExtraInputTextProps>(), {
  clearable: true,
  labelPosition: 'default',
  captionSeverity: 'base',
  showCaptionIcon: true,
});

const attrs = useAttrs();
const autoInputId = useId();

const isFloatLabel = computed(() => props.labelPosition === 'float');
const validationRequested = ref(false);
const validateRequired = getValidators().parseRules('required').required;
const isInvalid = computed(
  () =>
    props.invalid ||
    (validationRequested.value &&
      props.required &&
      !props.disabled &&
      !props.readonly &&
      validateRequired(props.modelValue ?? '') !== true)
);

const captionSeverity = computed(() =>
  isInvalid.value ? 'danger' : props.captionSeverity
);

const captionIcon = computed(() => {
  switch (captionSeverity.value) {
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

const inputId = computed(() => {
  if (typeof attrs.id === 'string' && attrs.id) {
    return attrs.id;
  }

  return autoInputId;
});

defineEmits<{
  (e: 'update:modelValue', value: string): void;
  (e: 'value-change', value: string): void;
}>();
</script>

<template>
  <div
    class="extra-inputtext"
    :class="{
      'extra-inputtext--default-label': labelPosition === 'default',
      'extra-inputtext--left-label': labelPosition === 'left' && label,
    }"
  >
    <label
      v-if="!isFloatLabel && label"
      :for="inputId"
      class="extra-inputtext__label"
    >
      <span v-if="required" class="extra-inputtext__required">*</span
      >{{ label }}
      <span
        v-if="info"
        class="extra-inputtext__info"
        :title="info"
        :aria-label="info"
      >
        <IconInfoCircle class="extra-inputtext__info-icon" />
      </span>
    </label>

    <component
      :is="isFloatLabel ? FloatLabel : 'div'"
      v-bind="isFloatLabel ? { variant: 'in' } : {}"
      class="extra-inputtext__control"
    >
      <ExtraInputTextField
        v-bind="attrs"
        :id="inputId"
        :modelValue="modelValue"
        :placeholder="isFloatLabel && label ? undefined : placeholder"
        :type="type"
        :disabled="disabled"
        :readonly="readonly"
        :invalid="isInvalid"
        :aria-invalid="isInvalid || undefined"
        :aria-required="required || undefined"
        :required="required"
        :fluid="fluid"
        :size="size"
        :clearable="clearable"
        @invalid="validationRequested = true"
        @update:modelValue="$emit('update:modelValue', $event)"
        @value-change="$emit('value-change', $event)"
      >
        <template #clear-icon>
          <slot name="clear-icon" />
        </template>
      </ExtraInputTextField>
      <label
        v-if="isFloatLabel && label"
        :for="inputId"
        class="extra-inputtext__float-label"
      >
        <span v-if="required" class="extra-inputtext__required">*</span
        >{{ label }}
        <span
          v-if="info"
          class="extra-inputtext__info"
          :title="info"
          :aria-label="info"
        >
          <IconInfoCircle class="extra-inputtext__info-icon" />
        </span>
      </label>
    </component>

    <div
      v-if="caption || $slots.caption || (info && !label)"
      class="extra-inputtext__meta"
      :class="{ 'extra-inputtext__meta--invalid': isInvalid }"
    >
      <span
        v-if="caption || $slots.caption"
        class="extra-inputtext__caption"
        :class="[
          `extra-inputtext__caption--${captionSeverity}`,
          { 'extra-inputtext__caption--invalid': isInvalid },
        ]"
      >
        <slot name="caption">
          <template v-if="showCaptionIcon">
            <slot name="captionIcon">
              <component
                :is="captionIcon"
                class="extra-inputtext__caption-icon"
                aria-hidden="true"
              />
            </slot>
          </template>
          <span>{{ caption }}</span>
        </slot>
      </span>
      <span
        v-if="info && !label"
        class="extra-inputtext__info"
        :title="info"
        :aria-label="info"
      >
        <IconInfoCircle class="extra-inputtext__info-icon" />
      </span>
    </div>
  </div>
</template>

<style scoped lang="scss">
.extra-inputtext {
  &__control {
    width: 100%;
  }

  &--default-label {
    display: flex;
    flex-direction: column;
  }

  &--left-label {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    column-gap: var(--p-dimension-space-200);
    align-items: start;
  }

  &--left-label > &__label {
    margin-top: var(--p-inputtext-padding-y);
    margin-bottom: 0;
  }

  &--left-label > &__meta {
    grid-column: 2;
  }

  &__label {
    // Flex avoids an extra inline baseline pixel from the smaller required mark.
    display: flex;
    align-items: center;
    margin-bottom: var(--p-dimension-space-100);
    font-size: var(--p-fonts-font-size-200);
    line-height: var(--p-fonts-line-height-200);
    color: var(--p-color-fg-default);
  }

  // Высота float-поля в макете составляет 56 px. Отступы остаются
  // отдельными, чтобы значение помещалось под поднятой меткой.
  &__control.p-floatlabel-in :deep(.p-inputtext) {
    font-size: var(--p-fonts-font-size-200);
    line-height: var(--p-fonts-line-height-200);
    border-radius: var(--p-dimension-border-radius-400);
    min-height: var(--p-dimension-size-1300);
    padding-block-end: var(--p-floatlabel-in-input-padding-bottom);
    padding-block-start: var(--p-floatlabel-in-input-padding-top);
  }

  &__control.p-floatlabel-in :deep(.p-iconfield.extra-inputtext) {
    --extra-inputtext-icon-size: var(--p-dimension-size-450);
  }

  &__float-label {
    display: inline-flex;
    align-items: center;
    // Label coordinates include the native control border.
    translate: calc(-1 * var(--p-inputtext-border-width)) 0;
    font-size: var(--p-fonts-font-size-200);
    line-height: var(--p-fonts-line-height-400);
  }

  // Keep invalid color after Prime's filled/focus label rules.
  &__control:has(.p-invalid) :deep(.extra-inputtext__float-label) {
    color: var(--p-floatlabel-invalid-color);
  }

  &__control:has(input:is(:focus, .p-filled, :-webkit-autofill))
    :deep(.extra-inputtext__float-label) {
    font-family: var(--p-fonts-font-family-base);
    line-height: var(--p-fonts-line-height-200);
    // Raised label keeps the optical inset used in Figma.
    translate: calc(-1 * var(--p-inputtext-border-width))
      calc(-1 * var(--p-dimension-space-50));
  }

  &__meta {
    margin-top: var(--p-dimension-space-100);
    // A block flex row has no anonymous baseline gap below FloatLabel.
    display: flex;
    align-items: center;
    gap: var(--p-dimension-space-100);
    color: var(--p-color-fg-muted);
    letter-spacing: var(--p-fonts-letter-spacing-200);
    font-size: var(--p-fonts-font-size-100);
    line-height: var(--p-fonts-line-height-200);
  }

  &__meta--invalid {
    color: var(--p-color-fg-status-danger-default);
  }

  // Caption wraps to the control width without contributing its own intrinsic
  // width to the field.
  & > .extra-inputtext__meta {
    width: 0;
    min-width: 100%;
  }

  // Keep the design's leading icon inside the fallback, so a slot replaces it.
  &__caption {
    display: flex;
    align-items: center;
    gap: var(--p-dimension-space-50);
    min-width: 0;
    font-size: var(--p-fonts-font-size-200);
    line-height: var(--p-fonts-line-height-200);
  }

  &__caption--info {
    color: var(--p-color-fg-status-info-default);
  }

  &__caption--success {
    color: var(--p-color-fg-status-success-default);
  }

  &__caption--warning {
    color: var(--p-color-fg-status-warning-default);
  }

  &__caption--danger,
  &__caption--invalid {
    color: var(--p-color-fg-status-danger-default);
  }

  &__caption-icon {
    flex-shrink: 0;
    width: var(--p-dimension-size-400);
    height: var(--p-dimension-size-400);
  }

  &__info {
    display: inline-flex;
    align-items: center;
    cursor: help;
    flex-shrink: 0;
    color: var(--p-color-fg-muted);
  }

  &__control:has(input:is(.p-filled, :-webkit-autofill))
    &__float-label
    &__info-icon {
    width: var(--p-dimension-size-350);
    height: var(--p-dimension-size-350);
  }

  &__float-label &__info {
    margin-inline-start: var(--p-dimension-space-50);
    pointer-events: auto;
  }

  &__label &__info {
    margin-inline-start: var(--p-dimension-space-100);
  }

  &__info-icon {
    width: var(--p-dimension-size-400);
    height: var(--p-dimension-size-400);
  }
}

.extra-inputtext__required {
  color: var(--p-color-fg-status-danger-default);
  margin-inline-end: var(--p-dimension-space-100);
  font-family: var(--p-fonts-font-family-base);
}
.extra-inputtext__label .extra-inputtext__required {
  font-size: var(--p-fonts-font-size-100);
}

.extra-inputtext__float-label .extra-inputtext__required {
  margin-inline-end: var(--p-dimension-space-50);
  color: var(--p-floatlabel-invalid-color);
}

// Design conflict DTC-004: keep the label's interaction timing with its field.
.extra-inputtext__float-label {
  transition-duration: var(--p-effects-transition-duration-100);
  transition-timing-function: ease-in;
}

.extra-inputtext__control:has(input:enabled:is(:hover, :focus):not(:read-only))
  :deep(.extra-inputtext__float-label) {
  transition-duration: var(--p-inputtext-transition-duration);
  transition-timing-function: ease-out;
}
</style>
