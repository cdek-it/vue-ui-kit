export type ExtraDialogSize = 'sm' | 'base' | 'lg' | 'xlg';

export type ExtraDialogPosition =
  | 'center'
  | 'top'
  | 'bottom'
  | 'left'
  | 'right'
  | 'topleft'
  | 'topright'
  | 'bottomleft'
  | 'bottomright';

// Публичный API обёртки (spec-first: docs/components-api/dialog.md в angular-ui-kit).
export interface ExtraDialogProps {
  /** Заголовок окна строкой; слот `header` имеет приоритет. */
  header?: string;
  /** Видимость окна (v-model:visible). */
  visible?: boolean;
  /** Размер окна. */
  size?: ExtraDialogSize;
  /** Отображать маску (overlay) поверх интерфейса. */
  showOverlay?: boolean;
  /** Кнопка разворота окна на весь экран. */
  showMaximize?: boolean;
  /** Кнопка закрытия окна. */
  showClose?: boolean;
  /** Закрывать окно при клике на маску. */
  dismissableMask?: boolean;
  /** Закрывать окно по нажатию Escape. */
  closeOnEscape?: boolean;
  /** Фокус на первый интерактивный элемент содержимого при открытии. */
  focusOnShow?: boolean;
  /** Элемент, к которому монтируется окно. */
  appendTo?: string;
  /**
   * Позиция окна на экране.
   * Расширение API по требованию задачи (сторис Position);
   * TODO: внести в исходную спецификацию (components-api/dialog.md).
   */
  position?: ExtraDialogPosition;
  /**
   * Адаптивные ширины: медиа-брейкпоинт → ширина (например `{ '640px': '90vw' }`).
   * Расширение API по требованию задачи (сторис Responsive);
   * TODO: внести в исходную спецификацию (components-api/dialog.md).
   */
  breakpoints?: Record<string, string>;
}
