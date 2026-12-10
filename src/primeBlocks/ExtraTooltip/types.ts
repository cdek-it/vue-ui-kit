export type ExtraTooltipPosition = 'top' | 'bottom' | 'left' | 'right';
export type ExtraTooltipEvent = 'hover' | 'focus' | 'both';

export interface ExtraTooltipProps {
  text: string;
  position?: ExtraTooltipPosition;
  event?: ExtraTooltipEvent;
  showDelay?: number;
  hideDelay?: number;
  /**
   * Отключает подсказку. Названо `tooltipDisabled`, а не `disabled`,
   * для единообразия с общей спецификацией дизайн-системы.
   */
  tooltipDisabled?: boolean;
}
