export type ExtraToggleSwitchCaptionSeverity =
  | 'base'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info';

export interface ExtraToggleSwitchProps {
  label?: string;
  labelPosition?: 'default' | 'left';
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
