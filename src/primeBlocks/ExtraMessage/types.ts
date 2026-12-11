export type ExtraMessageSeverity = 'info' | 'success' | 'warning' | 'danger';

export type ExtraMessageSize = 'small' | 'base' | 'large' | 'xlarge';

export interface ExtraMessageProps {
  severity?: ExtraMessageSeverity;
  showTimer?: boolean;
  message?: string;
  caption?: string;
  icon?: string;
  showClose?: boolean;
  size?: ExtraMessageSize;
  fluid?: boolean;
}
