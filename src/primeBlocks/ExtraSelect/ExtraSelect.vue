<script setup lang="ts">
import {
  computed,
  onMounted,
  ref,
  useAttrs,
  useId,
  useTemplateRef,
  type StyleValue,
} from 'vue';
import {
  IconAlertCircle,
  IconAlertTriangle,
  IconChevronDown,
  IconCircleCheck,
  IconCircleX,
  IconInfoCircle,
  IconLoader2,
  IconX,
} from '@tabler/icons-vue';
import get from 'lodash/get';
import FloatLabel from 'primevue/floatlabel';
import Select, { type SelectSlots } from 'primevue/select';
import type {
  ExtraSelectChangeEvent,
  ExtraSelectFilterEvent,
  ExtraSelectGroup,
  ExtraSelectProps,
} from './types';

defineOptions({ inheritAttrs: false });

const attrs = useAttrs();
const props = withDefaults(defineProps<ExtraSelectProps>(), {
  labelPosition: 'top',
  showCheckbox: true,
  emptyMessage: 'Нет данных',
  emptyFilterMessage: 'Результаты не найдены',
  appendTo: 'body',
  checkmarkIcon: 'ti ti-check',
  size: 'base',
  severityCaption: 'base',
  showCaptionIcon: true,
});

const emit = defineEmits<{
  'update:modelValue': [value: unknown];
  change: [event: ExtraSelectChangeEvent];
  show: [];
  hide: [];
  clear: [];
  filter: [event: ExtraSelectFilterEvent];
  focus: [event: Event];
  blur: [event: Event];
}>();

defineSlots<
  Pick<
    SelectSlots,
    'value' | 'option' | 'optiongroup' | 'header' | 'footer' | 'empty'
  >
>();
const field = useTemplateRef<HTMLElement>('field');
const hasNavigatedOptions = ref(false);

function trackOptionNavigation(event: KeyboardEvent) {
  if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
    hasNavigatedOptions.value = true;
  }
}

function onOverlayHide() {
  hasNavigatedOptions.value = false;
  emit('hide');
}
const autoId = useId();
const id = computed(
  () => props.inputId ?? (typeof attrs.id === 'string' ? attrs.id : autoId)
);
const labelId = computed(() => `${id.value}-label`);
const captionId = computed(() => `${id.value}-caption`);
const captionSeverity = computed(() =>
  props.invalid ? 'danger' : props.severityCaption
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
const labelledBy = computed(
  () =>
    props.ariaLabelledBy ??
    (props.label
      ? labelId.value
      : typeof attrs['aria-labelledby'] === 'string'
      ? attrs['aria-labelledby']
      : undefined)
);
const ariaLabel = computed(
  () =>
    props.ariaLabel ??
    (typeof attrs['aria-label'] === 'string' ? attrs['aria-label'] : undefined)
);
const isFloat = computed(() => props.floatLabel && !!props.label);
const hasValue = computed(() => props.modelValue != null);
function isGroup(value: unknown): value is ExtraSelectGroup {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const group = value as Partial<ExtraSelectGroup>;
  return typeof group.name === 'string' && Array.isArray(group.options);
}

const groups = computed(() =>
  props.group && props.options?.length && props.options.every(isGroup)
    ? props.options
    : undefined
);
const optionLabel = computed(() => {
  const firstOption = groups.value
    ? groups.value.find((group) => group.options.length)?.options[0]
    : props.options?.[0];
  return (
    props.optionLabel ??
    (typeof firstOption === 'object' &&
    firstOption !== null &&
    'name' in firstOption
      ? 'name'
      : undefined)
  );
});
const customCheckmark = computed(
  () => props.showCheckbox && props.checkmarkIcon !== 'ti ti-check'
);
const primeSize = computed(
  () =>
    ((
      {
        small: 'small',
        base: undefined,
        large: 'large',
        xlarge: undefined,
      } as const
    )[props.size])
);

function focusField() {
  field.value?.querySelector<HTMLElement>('[role="combobox"]')?.focus();
}

onMounted(() => {
  if (props.autofocus && !props.disabled) {
    focusField();
  }
});

function preventReadonly(event: Event) {
  if (
    (props.readonly || props.loading) &&
    (!(event instanceof KeyboardEvent) || event.key !== 'Tab')
  ) {
    event.preventDefault();
    event.stopPropagation();
  }
}

function clear(event: MouseEvent, callback: (event: Event) => void) {
  callback(event);
  focusField();
  emit('clear');
}
</script>

<template>
  <div
    ref="field"
    class="extra-select"
    :style="attrs.style as StyleValue"
    :class="[
      attrs.class,
      {
        'extra-select--left': !isFloat && labelPosition === 'left' && label,
        'extra-select--fluid': fluid,
      },
    ]"
  >
    <component
      :is="isFloat ? FloatLabel : 'div'"
      v-bind="isFloat ? { variant: 'in' } : {}"
      class="extra-select__field"
      :class="{ 'extra-select__field--float': isFloat }"
    >
      <span
        v-if="label"
        :id="labelId"
        class="extra-select__label"
        :class="{
          'extra-select__label--float': isFloat,
          'extra-select__label--raised': isFloat && hasValue,
          'extra-select__label--invalid': isFloat && invalid,
        }"
        @click="focusField"
      >
        <span v-if="required" aria-hidden="true" class="extra-select__required"
          >*</span
        >
        {{ label }}
        <span v-if="info" class="extra-select__info" :title="info">
          <IconInfoCircle aria-hidden="true" />
          <span class="extra-select__visually-hidden">{{ info }}</span>
        </span>
      </span>

      <Select
        :label-id="id"
        :aria-label="ariaLabel"
        :aria-labelledby="labelledBy"
        class="extra-select__input"
        :class="[
          `extra-select__input--${size}`,
          {
            'extra-select__input--readonly': readonly,
            'extra-select__input--clearable':
              clearable && hasValue && !disabled && !readonly && !loading,
          },
        ]"
        :model-value="modelValue"
        :options="options"
        :option-label="optionLabel"
        :option-value="optionValue"
        :option-disabled="optionDisabled"
        :filter="showFilter && !readonly"
        :editable="editable"
        :empty-message="emptyMessage"
        :empty-filter-message="emptyFilterMessage"
        :append-to="appendTo"
        :tabindex="tabindex"
        :option-group-label="groups ? 'name' : undefined"
        :option-group-children="groups ? 'options' : undefined"
        :placeholder="isFloat ? undefined : placeholder"
        :disabled="disabled"
        :invalid="invalid"
        :loading="loading"
        :fluid="fluid"
        :variant="variant"
        :size="primeSize"
        :show-clear="clearable && !readonly"
        :checkmark="showCheckbox && !customCheckmark"
        :focus-on-hover="false"
        :pt="{
          label: {
            'aria-required': required || undefined,
            'aria-readonly': readonly || undefined,
            'aria-busy': loading || undefined,
            readonly: editable && (readonly || loading) ? true : undefined,
            'aria-describedby': caption ? captionId : undefined,
          },
          overlay: {
            class: [
              'extra-select__overlay',
              `extra-select__overlay--${size}`,
              { 'extra-select__overlay--navigated': hasNavigatedOptions },
            ],
            onKeydownCapture: trackOptionNavigation,
          },
        }"
        @click.capture="preventReadonly"
        @keydown.capture="preventReadonly"
        @keydown="trackOptionNavigation"
        @update:model-value="emit('update:modelValue', $event)"
        @change="emit('change', $event)"
        @show="emit('show')"
        @hide="onOverlayHide"
        @filter="
          emit('filter', {
            filter: $event.value,
            originalEvent: $event.originalEvent,
          })
        "
        @focus="emit('focus', $event)"
        @blur="emit('blur', $event)"
      >
        <template #clearicon="{ clearCallback }">
          <button
            type="button"
            aria-label="Очистить выбор"
            class="extra-select__clear"
            @click.stop="clear($event, clearCallback)"
          >
            <IconX aria-hidden="true" />
          </button>
        </template>

        <template #dropdownicon>
          <IconChevronDown class="extra-select__icon" aria-hidden="true" />
        </template>

        <template #loadingicon>
          <IconLoader2
            class="extra-select__icon p-icon-spin"
            aria-hidden="true"
          />
          <IconChevronDown class="extra-select__icon" aria-hidden="true" />
        </template>

        <template v-if="$slots.value" #value="scope">
          <slot name="value" v-bind="scope" />
        </template>
        <template v-if="$slots.option || customCheckmark" #option="scope">
          <i
            v-if="customCheckmark && scope.selected"
            class="extra-select__custom-check"
            :class="checkmarkIcon"
            aria-hidden="true"
          />
          <slot name="option" v-bind="scope">
            {{ optionLabel ? get(scope.option, optionLabel) : scope.option }}
          </slot>
        </template>
        <template v-if="$slots.optiongroup" #optiongroup="scope">
          <slot name="optiongroup" v-bind="scope" />
        </template>
        <template v-if="$slots.header" #header="scope">
          <slot name="header" v-bind="scope" />
        </template>
        <template v-if="$slots.footer" #footer="scope">
          <slot name="footer" v-bind="scope" />
        </template>
        <template v-if="$slots.empty" #empty>
          <slot name="empty" />
        </template>
      </Select>
    </component>

    <span
      v-if="caption"
      :id="captionId"
      class="extra-select__caption"
      :class="[
        `extra-select__caption--${captionSeverity}`,
        { 'extra-select__caption--invalid': invalid },
      ]"
    >
      <component :is="captionIcon" v-if="showCaptionIcon" aria-hidden="true" />
      {{ caption }}
    </span>
  </div>
</template>

<style scoped>
.extra-select {
  display: inline-flex;
  flex-direction: column;
  gap: var(--p-dimension-space-100);
  min-inline-size: min(100%, var(--p-dimension-size-1600));
  max-inline-size: 100%;
}

.extra-select--fluid {
  display: flex;
  inline-size: 100%;
}

.extra-select__field {
  position: relative;
  display: grid;
  min-inline-size: 0;
  gap: var(--p-dimension-space-100);
}

.extra-select--left .extra-select__field {
  grid-template-columns: auto minmax(0, 1fr);
  column-gap: var(--p-dimension-space-200);
  align-items: center;
}

.extra-select__label,
.extra-select__caption {
  display: flex;
  align-items: center;
  gap: var(--p-dimension-space-50);
  font-family: var(--p-fonts-font-family-base);
  font-size: var(--p-fonts-font-size-200);
  line-height: var(--p-fonts-line-height-200);
}

.extra-select__label {
  color: var(--p-color-fg-default);
}

.extra-select__required {
  color: var(--p-color-fg-status-danger-default);
  font-size: var(--p-fonts-font-size-100);
}

.extra-select__caption,
.extra-select__info {
  color: var(--p-color-fg-muted);
}

.extra-select__caption--info {
  color: var(--p-color-fg-status-info-default);
}

.extra-select__caption--success {
  color: var(--p-color-fg-status-success-default);
}

.extra-select__caption--warning {
  color: var(--p-color-fg-status-warning-default);
}

.extra-select__caption--danger {
  color: var(--p-color-fg-status-danger-default);
}

.extra-select__caption--invalid {
  color: var(--p-color-fg-status-danger-default);
}

.extra-select__caption svg,
.extra-select__info svg {
  display: block;
  flex: none;
  inline-size: var(--p-dimension-size-400);
  block-size: var(--p-dimension-size-400);
}

.extra-select__info {
  cursor: help;
}

.extra-select__visually-hidden {
  /* Текст подсказки входит в доступное имя поля. */
  position: absolute;
  inline-size: 1px;
  block-size: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}

.extra-select__label--float {
  position: absolute;
  z-index: 1;
  inset-inline-start: var(--p-select-padding-x);
  inset-block-start: 50%;
  transform: translateY(-50%);
  color: var(--p-floatlabel-color);
  pointer-events: none;
  transition-property: inset-block-start, transform, font-size;
  transition-duration: var(--p-floatlabel-transition-duration);
  transition-timing-function: ease;
}

@media (prefers-reduced-motion: reduce) {
  .extra-select__label--float {
    transition: none;
  }
}

.extra-select__label--float .extra-select__info {
  pointer-events: auto;
}

.extra-select__label--raised,
.extra-select__field--float:focus-within .extra-select__label--float,
.extra-select__field--float:has(> .extra-select__input.p-select-open)
  .extra-select__label--float {
  inset-block-start: calc(
    var(--p-floatlabel-in-active-top) - var(--p-select-border-width)
  );
  transform: none;
  font-size: var(--p-floatlabel-active-font-size);
}

.extra-select__label--invalid {
  color: var(--p-floatlabel-invalid-color);
}

.extra-select__input {
  --extra-select-line-height: var(--p-fonts-line-height-300);
  --extra-select-icon-size: var(--p-dimension-size-400);
  --extra-select-actions-gap: var(--p-dimension-space-50);
  align-items: center;
  border-width: var(--p-select-border-width);
  font-family: var(--p-fonts-font-family-base);
  /* Ширина поля фиксируется по макету; длинное значение обрезается многоточием. */
  inline-size: var(--p-dimension-size-1600);
  max-inline-size: 100%;
}

.extra-select--fluid .extra-select__input {
  inline-size: 100%;
}

.extra-select__input :deep(.p-select-label) {
  width: auto;
  min-inline-size: 0;
  line-height: var(--extra-select-line-height);
}

.extra-select__input--base {
  --extra-select-line-height: var(--p-sizing-base-form-line-height);
}

.extra-select__input--large,
.extra-select__input--xlarge {
  --extra-select-line-height: var(--p-sizing-large-form-line-height);
  --extra-select-icon-size: var(--p-select-icon-size);
}

.extra-select__input--xlarge :deep(.p-select-label) {
  font-size: var(--p-sizing-xlarge-form-font-size);
  line-height: var(--p-sizing-xlarge-form-line-height);
  padding-block: var(--p-sizing-xlarge-form-padding-y);
}

.extra-select__input :deep(.p-select-dropdown) {
  width: auto;
  gap: var(--extra-select-actions-gap);
  padding-inline-end: var(--p-select-padding-x);
}

.extra-select__input--clearable :deep(.p-select-label) {
  padding-inline-end: var(--extra-select-actions-gap);
}

.extra-select__icon,
.extra-select__clear svg {
  flex: none;
  inline-size: var(--extra-select-icon-size);
  block-size: var(--extra-select-icon-size);
}

.extra-select__clear {
  display: inline-flex;
  align-items: center;
  margin-inline-end: var(--extra-select-actions-gap);
  border: 0;
  padding: 0;
  background: transparent;
  color: var(--p-select-clear-icon-color);
  cursor: pointer;
}

.extra-select__clear:focus-visible {
  outline: var(--p-select-focus-ring-width) solid
    var(--p-select-focus-border-color);
}

.extra-select__field--float .extra-select__input {
  min-block-size: var(--p-dimension-size-1300);
}

.extra-select__field--float .extra-select__input :deep(.p-select-label) {
  align-self: stretch;
  padding-block-start: var(--p-floatlabel-in-input-padding-top);
  padding-block-end: var(--p-floatlabel-in-input-padding-bottom);
}

/* Кольцо фокуса — только для клавиатуры (:focus-visible). При клике мышью
   PrimeVue всё равно ставит p-focus, но ореол не показываем. */
.extra-select__input:not(.p-disabled):not(.p-invalid):not(
    .extra-select__input--readonly
  ).p-focus {
  box-shadow: var(--p-select-shadow);
}

.extra-select__input:not(.p-disabled):not(.p-invalid):not(
    .extra-select__input--readonly
  ).p-focus:has(:focus-visible) {
  box-shadow: var(--p-select-focus-ring-shadow);
}

.extra-select__input.p-invalid:not(.p-disabled) {
  border-color: var(--p-select-invalid-border-color);
  box-shadow: 0 0 0 var(--p-select-focus-ring-width)
    var(--p-color-border-status-danger-focus);
}

.extra-select__input.p-disabled :deep(.p-select-dropdown),
.extra-select__input--readonly :deep(.p-select-dropdown) {
  opacity: var(--p-effects-opacity-50);
}

.extra-select__input--readonly:not(.p-disabled) {
  background: var(--p-select-readonly-background);
  border-color: var(--p-select-border-color);
  cursor: default;
}

.extra-select__input--readonly:not(.p-disabled) :deep(.p-select-label) {
  cursor: default;
}

.extra-select__input--readonly:not(.p-disabled).p-focus {
  border-color: var(--p-select-border-color);
  box-shadow: 0 0 0 var(--p-select-focus-ring-width)
    var(--p-color-border-neutral-focus);
}

/* Prime переносит список в body. Класс доступен только у оверлея ExtraSelect. */
:global(.extra-select__overlay.p-select-overlay) {
  min-inline-size: 0;
}

/* Поле поиска в оверлее совпадает по высоте и типографике с полем Select. */
:global(.extra-select__overlay .p-select-filter) {
  box-sizing: border-box;
  block-size: calc(
    var(--p-fonts-line-height-300) + 2 * var(--p-dimension-space-300) + 2 *
      var(--p-select-border-width)
  );
  padding-block: var(--p-dimension-space-300);
  font-size: var(--p-fonts-font-size-200);
  line-height: var(--p-fonts-line-height-300);
}

:global(.extra-select__overlay--base .p-select-filter) {
  block-size: calc(
    var(--p-sizing-base-form-line-height) + 2 * var(--p-select-padding-y) + 2 *
      var(--p-select-border-width)
  );
  padding-block: var(--p-select-padding-y);
  font-size: var(--p-sizing-base-form-font-size);
  line-height: var(--p-sizing-base-form-line-height);
}

:global(.extra-select__overlay--large .p-select-filter) {
  block-size: calc(
    var(--p-sizing-large-form-line-height) + 2 *
      var(--p-sizing-large-form-padding-y) + 2 * var(--p-select-border-width)
  );
  padding-block: var(--p-sizing-large-form-padding-y);
  font-size: var(--p-sizing-large-form-font-size);
  line-height: var(--p-sizing-large-form-line-height);
}

:global(.extra-select__overlay--xlarge .p-select-filter) {
  block-size: calc(
    var(--p-sizing-xlarge-form-line-height) + 2 *
      var(--p-sizing-xlarge-form-padding-y) + 2 * var(--p-select-border-width)
  );
  padding-block: var(--p-sizing-xlarge-form-padding-y);
  font-size: var(--p-sizing-xlarge-form-font-size);
  line-height: var(--p-sizing-xlarge-form-line-height);
}

:global(.extra-select__overlay .p-select-list) {
  /* В Figma обводка не увеличивает отступ до содержимого. */
  padding: calc(var(--p-select-list-padding) - var(--p-select-border-width));
}

:global(.extra-select__overlay .p-select-option-group) {
  font-family: var(--p-fonts-font-family-base);
  font-size: var(--p-fonts-font-size-100);
  line-height: var(--p-fonts-line-height-200);
}

:global(.extra-select__overlay .p-select-option) {
  font-family: var(--p-fonts-font-family-base);
  font-size: var(--p-fonts-font-size-300);
  line-height: var(--p-fonts-line-height-300);
}

:global(.extra-select__overlay .extra-select__custom-check) {
  flex: none;
  color: var(--p-select-checkmark-color);
  font-size: var(--p-dimension-size-500);
  margin-inline-end: var(--p-select-checkmark-gutter-end);
}

:global(.extra-select__overlay .p-select-option-blank-icon) {
  display: none;
}

:global(.extra-select__overlay .p-select-option-check-icon) {
  margin-inline-start: 0;
  inline-size: var(--p-dimension-size-400);
  block-size: var(--p-dimension-size-500);
}

:global(.extra-select__overlay .p-select-option[aria-selected='true']) {
  background: var(--p-select-option-selected-background);
  color: var(--p-select-option-selected-color);
}

:global(
    .extra-select__overlay
      .p-select-option[aria-selected='true']:not(.p-disabled):hover
  ) {
  background: var(--p-select-option-selected-focus-background);
  color: var(--p-select-option-selected-focus-color);
}

/* Prime использует фон для активной опции. Макет разделяет hover и клавиатурное кольцо. */
:global(
    .extra-select__overlay .p-select-option.p-focus:not(.p-disabled):not(:hover)
  ) {
  background: var(--p-select-ext-option-background);
  box-shadow: 0 0 0 var(--p-select-border-width)
      var(--p-color-border-neutral-strong),
    0 0 0 var(--p-select-focus-ring-width) var(--p-color-border-neutral-focus);
}

:global(
    .extra-select__overlay
      .p-select-option.p-focus[aria-selected='true']:not(.p-disabled):not(
        :hover
      )
  ) {
  background: var(--p-select-option-selected-background);
}

/* PrimeVue помечает выбранную опцию при открытии списка. Показываем её кольцо
   после клавиатурной навигации. */
:global(
    .extra-select__overlay:not(.extra-select__overlay--navigated)
      .p-select-option.p-focus[aria-selected='true']
  ) {
  box-shadow: none;
}
</style>
