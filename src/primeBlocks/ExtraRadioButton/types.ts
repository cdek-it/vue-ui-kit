export interface ExtraRadioButtonProps {
  label?: string;
  labelPosition?: 'left' | 'right';
  caption?: string;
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
