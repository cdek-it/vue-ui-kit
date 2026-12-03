export interface ExtraCheckboxProps {
  label?: string;
  labelPosition?: 'right' | 'left';
  caption?: string;
  required?: boolean;
  disabled?: boolean;
  invalid?: boolean;
  indeterminate?: boolean;
  value?: string;
}

export interface ExtraCheckboxChangeEvent {
  checked: boolean;
  originalEvent: Event;
}
