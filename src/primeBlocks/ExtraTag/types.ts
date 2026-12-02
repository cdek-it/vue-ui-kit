export interface ExtraTagProps {
  severity?:
    | 'primary'
    | 'secondary'
    | 'info'
    | 'success'
    | 'warning'
    | 'danger';
  value?: string;
  rounded?: boolean;
  icon?: string;
}
