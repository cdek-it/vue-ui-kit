export type ExtraRadioButtonCaptionSeverity =
  | 'base'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info';

export interface ExtraRadioButtonProps {
  label?: string;
  labelPosition?: 'left' | 'right';
  caption?: string;
  severityCaption?: ExtraRadioButtonCaptionSeverity;
  showCaptionIcon?: boolean;
  value?: unknown;
  required?: boolean;
  name?: string;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  autofocus?: boolean;
  tabindex?: number;
  disabled?: boolean;
  invalid?: boolean;
}

export interface ExtraRadioButtonClickEvent {
  value: unknown;
  originalEvent: Event;
}
