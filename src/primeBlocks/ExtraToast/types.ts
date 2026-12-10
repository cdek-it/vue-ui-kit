export type ExtraToastWidth = 'sm' | 'md' | 'lg' | 'xlg';

export type ExtraToastPosition =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right'
  | 'center';

export interface ExtraToastProps {
  /**
   * Ключ очереди уведомлений (спека: `key` контейнера; во Vue `key` —
   * зарезервированный атрибут, поэтому используется `group`).
   */
  group?: string;
  /** Позиция группы уведомлений на экране. */
  position?: ExtraToastPosition;
  /** Ширина уведомления (вне спеки, расширение Vue-кита). */
  width?: ExtraToastWidth;
}
