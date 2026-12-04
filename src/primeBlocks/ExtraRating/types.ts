export type ExtraRatingValue = number | null;

// Spec-first публичный API (rating spec): количество звёзд, расширенная зона
// нажатия и разрешённый сброс оценки.
export interface ExtraRatingSpecProps {
  stars?: number;
  paddings?: boolean;
  // TODO(spec): зафиксировать clearable в исходной спецификации Rating.
  // Имя соответствует аналогичному свойству форм-компонентов кита.
  clearable?: boolean;
}

export interface ExtraRatingRateEvent {
  value: number;
  originalEvent: Event;
}

// Расширение для Vue-реализации (v-model + UI state props по соглашениям
// форм-компонентов кита).
export interface ExtraRatingProps extends ExtraRatingSpecProps {
  modelValue?: ExtraRatingValue;
  label?: string;
  caption?: string;
  required?: boolean;
  disabled?: boolean;
  // Соответствует Figma-варианту `variant=display`: показ готовой оценки.
  readonly?: boolean;
  invalid?: boolean;
}
