export type ExtraInputTextLabelPosition = 'default' | 'float' | 'left';

export type ExtraInputTextSize = 'sm' | 'base' | 'lg' | 'xlg';

export type ExtraInputTextCaptionSeverity =
  | 'base'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info';

// Публичный API обёртки.
export interface ExtraInputTextSpecProps {
  placeholder?: string;
  label?: string;
  labelPosition?: ExtraInputTextLabelPosition;
  clearable?: boolean;
  caption?: string;
  severityCaption?: ExtraInputTextCaptionSeverity;
  showCaptionIcon?: boolean;
  info?: string;
  size?: ExtraInputTextSize;
  type?: 'text' | 'password';
}

// Расширение для Vue-реализации (v-model + UI state props)
export interface ExtraInputTextProps extends ExtraInputTextSpecProps {
  modelValue?: string;
  disabled?: boolean;
  readonly?: boolean;
  invalid?: boolean;
  required?: boolean;
  fluid?: boolean;
}
