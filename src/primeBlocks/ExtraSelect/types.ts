export type ExtraSelectLabelPosition = 'top' | 'left';

export type ExtraSelectSize = 'small' | 'base' | 'large' | 'xlarge';

export type ExtraSelectCaptionSeverity =
  | 'base'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info';

export interface ExtraSelectOption {
  name: string;
  code: string | number;
}

export interface ExtraSelectGroup {
  name: string;
  options: unknown[];
}

export interface ExtraSelectChangeEvent {
  value: unknown;
  originalEvent: Event;
}

export interface ExtraSelectFilterEvent {
  filter: string;
  originalEvent: Event;
}

export interface ExtraSelectProps {
  modelValue?: unknown;
  placeholder?: string;
  label?: string;
  labelPosition?: ExtraSelectLabelPosition;
  floatLabel?: boolean;
  options?: unknown[];
  optionLabel?: string;
  optionValue?: string;
  optionDisabled?: string;
  group?: boolean;
  clearable?: boolean;
  showCheckbox?: boolean;
  showFilter?: boolean;
  editable?: boolean;
  caption?: string;
  severityCaption?: ExtraSelectCaptionSeverity;
  showCaptionIcon?: boolean;
  info?: string;
  size?: ExtraSelectSize;
  disabled?: boolean;
  readonly?: boolean;
  invalid?: boolean;
  required?: boolean;
  loading?: boolean;
  fluid?: boolean;
  emptyMessage?: string;
  emptyFilterMessage?: string;
  inputId?: string;
  appendTo?: string | HTMLElement;
  checkmarkIcon?: string;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  autofocus?: boolean;
  tabindex?: number;
  variant?: 'outlined' | 'filled';
}
