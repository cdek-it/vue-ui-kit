export interface ExtraTabsProps {
  value?: string;
  scrollable?: boolean;
  lazy?: boolean;
}

export interface ExtraTabItemProps {
  name: string;
  icon?: string;
  badge?: string;
  badgeSeverity?: 'primary' | 'success' | 'info' | 'warning' | 'danger';
  disabled?: boolean;
}
