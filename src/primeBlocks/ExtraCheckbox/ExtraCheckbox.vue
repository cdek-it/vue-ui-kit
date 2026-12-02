<script setup lang="ts">
import Checkbox, { type CheckboxSlots } from 'primevue/checkbox';
import { IconAlertCircle } from '@tabler/icons-vue';
import { computed, useId } from 'vue';
import type { ExtraCheckboxProps } from './types';

const props = withDefaults(defineProps<ExtraCheckboxProps>(), {
  binary: false,
  indeterminate: false,
  invalid: false,
  disabled: false,
  readonly: false,
  required: false,
  // Boolean-приведение Vue превращает отсутствующий prop с типом Boolean в false,
  // а PrimeVue различает «не задано» и false (`trueValue` по умолчанию true).
  value: undefined,
  trueValue: undefined,
  falseValue: undefined,
});

defineSlots<
  CheckboxSlots & {
    default?: () => unknown;
    caption?: () => unknown;
  }
>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean | string[] | number[]): void;
  (e: 'update:indeterminate', value: boolean): void;
  (e: 'change', event: Event): void;
}>();

// Подпись кликабельна через `for`, поэтому input всегда должен иметь id.
const autoId = useId();
const inputId = computed(() => props.inputId ?? `extra-checkbox-${autoId}`);

// Одиночный чекбокс с boolean-значением — это binary-режим PrimeVue; без него
// компонент ждёт массив (группу) и не показывает checked.
const binaryMode = computed(
  () => props.binary || typeof props.modelValue === 'boolean'
);
</script>

<template>
  <div
    class="extra-checkbox"
    :class="{
      'extra-checkbox--disabled': disabled,
      'extra-checkbox--invalid': invalid,
    }"
  >
    <Checkbox
      :input-id="inputId"
      :model-value="modelValue"
      :binary="binaryMode"
      :indeterminate="indeterminate"
      :invalid="invalid"
      :disabled="disabled"
      :readonly="readonly"
      :required="required"
      :name="name"
      :value="value"
      :true-value="trueValue"
      :false-value="falseValue"
      :aria-label="ariaLabel"
      :tabindex="tabindex"
      @update:model-value="emit('update:modelValue', $event)"
      @update:indeterminate="emit('update:indeterminate', $event)"
      @change="emit('change', $event)"
    >
      <template v-if="$slots.icon" #icon="slotProps">
        <slot name="icon" v-bind="slotProps" />
      </template>
    </Checkbox>

    <div
      v-if="label || caption || $slots.default || $slots.caption"
      class="extra-checkbox__content"
    >
      <label
        v-if="label || $slots.default"
        class="extra-checkbox__label"
        :for="inputId"
      >
        <span v-if="required" class="extra-checkbox__required">*</span
        ><slot>{{ label }}</slot>
      </label>

      <span v-if="caption || $slots.caption" class="extra-checkbox__caption">
        <IconAlertCircle
          class="extra-checkbox__caption-icon"
          aria-hidden="true"
        />
        <span class="extra-checkbox__caption-text">
          <slot name="caption">{{ caption }}</slot>
        </span>
      </span>
    </div>
  </div>
</template>

<style scoped>
/* Геометрия макета: бокс 24, зазор 12, подпись 14/20, пояснение 14/14 с иконкой 14. */
.extra-checkbox {
  display: inline-flex;
  align-items: flex-start;
  gap: var(--p-dimension-space-350);
  font-family: var(--p-fonts-font-family-base);
}

.extra-checkbox__content {
  display: flex;
  flex-direction: column;
  padding-top: var(--p-dimension-space-50);
}

.extra-checkbox__label {
  color: var(--p-color-fg-default);
  font-size: var(--p-fonts-font-size-200);
  line-height: var(--p-fonts-line-height-400);
  cursor: pointer;
}

.extra-checkbox--disabled .extra-checkbox__label {
  cursor: default;
}

.extra-checkbox__required {
  margin-inline-end: var(--p-dimension-space-50);
  color: var(--p-color-fg-status-danger-default);
}

.extra-checkbox__caption {
  display: flex;
  align-items: center;
  gap: var(--p-dimension-space-50);
  color: var(--p-color-fg-muted);
  font-size: var(--p-fonts-font-size-200);
  line-height: var(--p-fonts-line-height-200);
}

.extra-checkbox__caption-icon {
  flex: none;
  width: var(--p-fonts-font-size-200);
  height: var(--p-fonts-font-size-200);
}

/*
 * Перенесено из theme3.0/components/css/checkbox.ts: PrimeVue не связывает
 * indeterminate-состояние с checked, поэтому фон/рамку/иконку задаём здесь.
 */
.extra-checkbox :deep(.p-checkbox-box) {
  border-width: var(--p-checkbox-border-width);
}

.extra-checkbox :deep(.p-checkbox[data-p-indeterminate] .p-checkbox-box) {
  background: var(--p-checkbox-checked-background);
  border-color: var(--p-checkbox-checked-border-color);
}

.extra-checkbox :deep(.p-checkbox[data-p-indeterminate] .p-checkbox-icon) {
  color: var(--p-checkbox-icon-checked-color);
}

.extra-checkbox
  :deep(
    .p-checkbox[data-p-indeterminate]:not(.p-disabled):has(
        .p-checkbox-input:hover
      )
      .p-checkbox-box
  ) {
  background: var(--p-checkbox-checked-hover-background);
  border-color: var(--p-checkbox-checked-hover-border-color);
}

/*
 * Design conflict DTC-CHECKBOX-001 (docs/design-token-conflicts.md).
 * В макете focus и danger — кольцо без обводки: focus 2px rgba(68,232,88,.2),
 * danger 2px rgba(232,82,68,.2). Экспорт задаёт focusBorderColor и
 * invalidBorderColor как цвет рамки 1px, поэтому Prime рисует обводку.
 * Снимаем рамку и оставляем кольцо из компонентного/семантического токена.
 */
.extra-checkbox
  :deep(
    .p-checkbox:not(.p-disabled):has(.p-checkbox-input:focus-visible)
      .p-checkbox-box
  ) {
  border-color: transparent;
}

.extra-checkbox :deep(.p-checkbox.p-invalid .p-checkbox-box) {
  border-color: transparent;
  box-shadow: 0 0 0 var(--p-checkbox-focus-ring-width)
    var(--p-color-border-status-danger-focus);
}
</style>
