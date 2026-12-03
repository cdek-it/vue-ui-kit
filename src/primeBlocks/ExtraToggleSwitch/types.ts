export interface ExtraToggleSwitchProps {
  label?: string;
  labelPosition?: 'default' | 'left';
  caption?: string;
  required?: boolean;
  disabled?: boolean;
  invalid?: boolean;
}

export interface ExtraToggleSwitchChangeEvent {
  checked: boolean;
  originalEvent: Event;
}
