export type ExtraRatingValue = number | null;

export type ExtraRatingSize = 'small' | 'medium' | 'large';

// Spec-first публичный API (rating spec): количество звёзд, расширенная зона
// нажатия, подписи по краям и размер.
export interface ExtraRatingSpecProps {
  stars?: number;
  paddings?: boolean;
  showLabels?: boolean;
  labelMin?: string;
  labelMax?: string;
  size?: ExtraRatingSize;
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
