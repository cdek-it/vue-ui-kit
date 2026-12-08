export type ExtraToggleSwitchCaptionSeverity =
  | 'base'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info';

export interface ExtraToggleSwitchProps {
  label?: string;
  labelPosition?: 'left' | 'right';
  caption?: string;
  severityCaption?: ExtraToggleSwitchCaptionSeverity;
  showCaptionIcon?: boolean;
  required?: boolean;
  disabled?: boolean;
  invalid?: boolean;
}

export interface ExtraToggleSwitchChangeEvent {
  checked: boolean;
  originalEvent: Event;
}
