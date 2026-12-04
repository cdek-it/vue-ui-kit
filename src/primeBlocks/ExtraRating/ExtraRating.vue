<script setup lang="ts">
import { computed, nextTick, ref, useId, watch } from 'vue';
import { IconInfoCircle, IconX } from '@tabler/icons-vue';
import Rating from 'primevue/rating';
import { getValidators } from '@/components/form/services/Validators';
import type {
  ExtraRatingProps,
  ExtraRatingRateEvent,
  ExtraRatingValue,
} from './types';

const props = withDefaults(defineProps<ExtraRatingProps>(), {
  stars: 5,
  paddings: false,
  clearable: false,
});

const emit = defineEmits<{
  (e: 'update:modelValue', value: ExtraRatingValue): void;
  (e: 'rate', event: ExtraRatingRateEvent): void;
}>();

const labelId = useId();
const captionId = `${labelId}-caption`;

const rootRef = ref<HTMLElement | null>(null);

// PrimeVue обновляет внутреннее состояние только при изменении пропа, поэтому
// значение модели держим в локальной ссылке и синхронизируем с пропом.
const model = ref<ExtraRatingValue>(props.modelValue ?? null);

watch(
  () => props.modelValue,
  (value) => {
    model.value = value ?? null;
  }
);

const validateRequired = getValidators().parseRules('required').required;
const validationRequested = ref(false);

const isFilled = computed(
  () => typeof model.value === 'number' && model.value > 0
);

const isInvalid = computed(() => {
  if (props.invalid) {
    return true;
  }
  if (
    !validationRequested.value ||
    !props.required ||
    props.disabled ||
    props.readonly
  ) {
    return false;
  }

  return validateRequired(isFilled.value ? 'on' : '') !== true;
});

function onUpdateModelValue(value: ExtraRatingValue) {
  // Повторный клик PrimeVue предлагает сбросить значение. Очистка доступна
  // через отдельную кнопку, поэтому восстанавливаем текущую оценку.
  if (value == null) {
    const previousValue = model.value;
    model.value = null;
    nextTick(() => {
      if (model.value == null) {
        model.value = previousValue;
      }
    });
    return;
  }

  model.value = value;
  emit('update:modelValue', value);
}

function onChange(event: { originalEvent: Event; value: ExtraRatingValue }) {
  if (typeof event.value === 'number' && event.value > 0) {
    emit('rate', { value: event.value, originalEvent: event.originalEvent });
  }
}

function focusOption(value: number) {
  const inputs =
    rootRef.value?.querySelectorAll<HTMLInputElement>('.p-rating input');
  // preventDefault отключает нативную навигацию по радиогруппе, поэтому фокус
  // на выбранной звезде выставляем сами — иначе следующая стрелка сработает
  // от прежней позиции.
  inputs?.[value - 1]?.focus();
}

// PrimeVue проходит по радиогруппе тем же обработчиком, что и повторный клик
// по выбранной звезде, и сбрасывает оценку. Сбросом управляет `clearable`,
// поэтому перемещение стрелками ведём явно.
function onKeydown(event: KeyboardEvent) {
  const target = event.target;
  if (!(target instanceof HTMLInputElement) || !target.closest('.p-rating')) {
    return;
  }

  const current = typeof model.value === 'number' ? model.value : 0;
  let next: number;

  switch (event.key) {
    case 'ArrowRight':
    case 'ArrowUp':
      next = Math.min(Math.max(current + 1, 1), props.stars);
      break;
    case 'ArrowLeft':
    case 'ArrowDown':
      next = Math.max(current - 1, 1);
      break;
    case 'Home':
      next = 1;
      break;
    case 'End':
      next = props.stars;
      break;
    case ' ':
    case 'Enter':
      next = Number(target.value);
      break;
    default:
      return;
  }

  event.preventDefault();
  if (props.disabled || props.readonly || next < 1 || next === model.value) {
    return;
  }

  model.value = next;
  emit('update:modelValue', next);
  emit('rate', { value: next, originalEvent: event });
  nextTick(() => focusOption(next));
}

function onClear() {
  model.value = null;
  emit('update:modelValue', null);
  nextTick(() => focusOption(1));
}
</script>

<template>
  <div
    ref="rootRef"
    class="extra-rating"
    :class="{
      'extra-rating--paddings': paddings,
      'extra-rating--invalid': isInvalid,
    }"
    @keydown="onKeydown"
  >
    <span v-if="label" :id="labelId" class="extra-rating__label">
      <span v-if="required" class="extra-rating__required" aria-hidden="true"
        >*</span
      >{{ label }}
    </span>

    <div class="extra-rating__field">
      <Rating
        :model-value="model ?? undefined"
        :stars="stars"
        :readonly="readonly"
        :disabled="disabled"
        :invalid="isInvalid"
        :aria-labelledby="label ? labelId : undefined"
        :aria-describedby="caption ? captionId : undefined"
        :pt="{
          // Rating не задаёт роль на корне, поэтому подпись (aria-labelledby)
          // без radiogroup не связывалась бы с радиокнопками звёзд.
          root: {
            role: 'radiogroup',
            'aria-readonly': readonly || undefined,
            'aria-required': required || undefined,
          },
          hiddenOptionInput: {
            required: required || undefined,
            'aria-required': required || undefined,
            'aria-invalid': isInvalid || undefined,
            onInvalid: () => (validationRequested = true),
          },
        }"
        @update:model-value="onUpdateModelValue"
        @change="onChange"
      />

      <button
        v-if="clearable && isFilled && !disabled && !readonly"
        type="button"
        class="extra-rating__clear"
        aria-label="Сбросить оценку"
        @mousedown.prevent
        @click.stop="onClear"
      >
        <IconX class="extra-rating__clear-icon" aria-hidden="true" />
      </button>
    </div>

    <span v-if="caption" :id="captionId" class="extra-rating__caption">
      <IconInfoCircle class="extra-rating__caption-icon" aria-hidden="true" />
      {{ caption }}
    </span>
  </div>
</template>

<style scoped>
.extra-rating {
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--p-dimension-space-100);
}

.extra-rating__label {
  display: flex;
  align-items: center;
  font-size: var(--p-fonts-font-size-200);
  line-height: var(--p-fonts-line-height-400);
  color: var(--p-color-fg-default);
}

/* Строка звёзд и кнопки сброса: без clearable содержит только Rating,
   поэтому геометрия display/interactive из макета не меняется. */
.extra-rating__field {
  display: inline-flex;
  align-items: center;
  gap: var(--p-dimension-space-200);
}

.extra-rating__clear {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  inline-size: var(--p-dimension-size-700);
  block-size: var(--p-dimension-size-700);
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: var(--p-color-fg-muted);
  cursor: pointer;
}

.extra-rating__clear:hover {
  color: var(--p-color-fg-default);
}

.extra-rating :deep(.p-rating-option:has(input:focus-visible)) {
  outline: var(--p-rating-focus-ring-width) solid
    var(--p-rating-focus-ring-color);
  outline-offset: var(--p-rating-focus-ring-offset);
}

.extra-rating__clear:focus-visible {
  outline: var(--p-dimension-focus-ring-width) solid var(--p-color-border-focus);
  outline-offset: var(--p-dimension-focus-ring-offset);
}

.extra-rating__clear-icon {
  inline-size: var(--p-dimension-size-450);
  block-size: var(--p-dimension-size-450);
}

.extra-rating__required {
  margin-inline-end: var(--p-dimension-space-100);
  font-size: var(--p-fonts-font-size-100);
  color: var(--p-color-fg-status-danger-default);
}

.extra-rating__caption {
  display: flex;
  align-items: flex-start;
  gap: var(--p-dimension-space-50);
  font-size: var(--p-fonts-font-size-100);
  line-height: var(--p-fonts-line-height-200);
  letter-spacing: var(--p-fonts-letter-spacing-200);
  color: var(--p-color-fg-muted);
}

.extra-rating__caption-icon {
  flex: none;
  inline-size: var(--p-dimension-size-400);
  block-size: var(--p-dimension-size-400);
}

/* Figma: расширенная зона нажатия — 44×44 на звезду без зазора между ними,
   то есть padding 10px вокруг 24px иконки и нулевой gap. */
.extra-rating--paddings :deep(.p-rating) {
  gap: 0;
}

.extra-rating--paddings :deep(.p-rating-option) {
  padding: var(--p-dimension-space-300);
}

/* Figma: недоступный рейтинг — вся группа с opacity 50%, оттенок звёзд
   сохраняется. Глобальное правило темы гасит цвет через mix-blend-mode,
   поэтому здесь возвращаем обычный режим наложения. */
.extra-rating :deep(.p-rating.p-disabled) {
  opacity: var(--p-effects-opacity-50);
  mix-blend-mode: normal;
}

/* В Figma у Rating нет invalid-состояния: danger-цвет повторяет принятое
   в ките оформление невалидного поля. */
.extra-rating--invalid :deep(.p-rating-icon) {
  color: var(--p-color-fg-status-danger-default);
}

/* В макете наведение подсвечивает звёзды от первой до текущей. PrimeVue
   применяет цвет только к текущей, поэтому добавляем предыдущие звёзды. */
.extra-rating
  :deep(
    .p-rating:not(.p-disabled):not(.p-readonly)
      .p-rating-option:has(~ .p-rating-option:hover)
      .p-rating-icon
  ) {
  color: var(--p-rating-icon-hover-color);
}

/* В invalid цвет ошибки сохраняется на всём диапазоне наведения. */
.extra-rating--invalid
  :deep(
    .p-rating:not(.p-disabled):not(.p-readonly)
      .p-rating-option:is(:hover, :has(~ .p-rating-option:hover))
      .p-rating-icon
  ) {
  color: var(--p-color-fg-status-danger-default);
}
</style>
