<script setup lang="ts">
import { computed, nextTick, ref, useId, watch } from 'vue';
import { IconInfoCircle } from '@tabler/icons-vue';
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
  showLabels: true,
  labelMin: 'Неудобно',
  labelMax: 'Очень удобно',
  size: 'small',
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
  // Повторный клик PrimeVue предлагает сбросить значение. Отдельного сброса
  // в API нет, поэтому восстанавливаем текущую оценку.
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
// по выбранной звезде, и сбрасывает оценку. Отдельного сброса нет, поэтому
// перемещение стрелками ведём явно.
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
</script>

<template>
  <div
    ref="rootRef"
    class="extra-rating"
    :class="[
      {
        'extra-rating--paddings': paddings,
        'extra-rating--invalid': isInvalid,
      },
      `extra-rating--size-${size}`,
    ]"
    @keydown="onKeydown"
  >
    <span v-if="label" :id="labelId" class="extra-rating__label">
      <span v-if="required" class="extra-rating__required" aria-hidden="true"
        >*</span
      >{{ label }}
    </span>

    <div class="extra-rating__control">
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
      </div>

      <div v-if="showLabels" class="extra-rating__labels">
        <span class="extra-rating__label-min">{{ labelMin }}</span>
        <span class="extra-rating__label-max">{{ labelMax }}</span>
      </div>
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

/* Звёзды и подписи по краям образуют общий блок шириной в строку звёзд. */
.extra-rating__control {
  display: inline-flex;
  flex-direction: column;
  align-items: stretch;
  gap: var(--p-dimension-space-200);
}

.extra-rating__field {
  display: inline-flex;
  align-items: center;
}

.extra-rating__labels {
  display: flex;
  justify-content: space-between;
  gap: 0;
  font-size: var(--p-fonts-font-size-100);
  line-height: var(--p-fonts-line-height-200);
  color: var(--p-color-fg-muted);
}

/* В interactive-варианте у звёзд есть padding, поэтому подписи сдвигаем
   на ту же величину, чтобы они совпадали с краями иконок. */
.extra-rating--paddings .extra-rating__labels {
  padding-inline: var(--p-dimension-space-300);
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

/* Figma (variant=interactive): padding 10 px вокруг иконки и нулевой gap,
   поэтому ячейка звезды равна размеру иконки + 20 px. */
.extra-rating--paddings :deep(.p-rating) {
  gap: 0;
}

.extra-rating--paddings :deep(.p-rating-option) {
  padding: var(--p-dimension-space-300);
}

/* Figma: размеры звезды — 24 / 28 / 42 px. */
.extra-rating--size-small :deep(.p-rating-icon) {
  font-size: var(--p-dimension-size-700);
  width: var(--p-dimension-size-700);
  height: var(--p-dimension-size-700);
}

.extra-rating--size-medium :deep(.p-rating-icon) {
  font-size: var(--p-dimension-size-800);
  width: var(--p-dimension-size-800);
  height: var(--p-dimension-size-800);
}

.extra-rating--size-large :deep(.p-rating-icon) {
  font-size: var(--p-dimension-size-1150);
  width: var(--p-dimension-size-1150);
  height: var(--p-dimension-size-1150);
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
