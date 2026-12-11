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
   * Ключ очереди уведомлений (спека: проп `key`; во Vue `key` —
   * зарезервированный атрибут, поэтому используется `group`).
   */
  group?: string;
  /** Позиция группы уведомлений на экране. */
  position?: ExtraToastPosition;
  /**
   * Дефолтная длительность таймера (мс) для сообщений без явного `life`.
   * Сообщение переопределяет её полем `life` при показе.
   */
  life?: number;
  /** Ширина уведомления (вне спеки, расширение Vue-кита). */
  width?: ExtraToastWidth;
  /**
   * Растянуть уведомление на всю ширину экрана (вьюпорта, минус отступы
   * позиции) вместо фиксированной ширины (макет: fluid; в т.ч. мобильный режим).
   */
  fluid?: boolean;
}
