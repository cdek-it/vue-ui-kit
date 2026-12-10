export type ExtraTooltipPosition = 'top' | 'bottom' | 'left' | 'right';
export type ExtraTooltipEvent = 'hover' | 'focus';

export interface ExtraTooltipProps {
  text: string;
  position?: ExtraTooltipPosition;
  event?: ExtraTooltipEvent;
  showDelay?: number;
  hideDelay?: number;
}
