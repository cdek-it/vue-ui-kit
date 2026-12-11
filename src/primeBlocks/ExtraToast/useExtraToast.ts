import { useToast } from 'primevue/usetoast';
import type { ToastMessageOptions } from 'primevue/toast';

export const ExtraToastMessageIcon = {
  secondary: 'secondary',
  success: 'success',
  info: 'info',
  warn: 'warn',
  error: 'error',
} as const;

export type ExtraToastMessageIconValues =
  (typeof ExtraToastMessageIcon)[keyof typeof ExtraToastMessageIcon];

/**
 * Severity макета (Figma 27697-170415): secondary | info | success | warning | danger.
 * `secondary` — нейтральное уведомление и значение по умолчанию.
 */
export type ExtraToastMessageSeverity =
  | 'secondary'
  | 'info'
  | 'success'
  | 'warning'
  | 'danger';

/** Спековые severity → внутренние PrimeVue-имена. */
const PRIME_SEVERITY: Record<ExtraToastMessageSeverity, string> = {
  secondary: 'secondary',
  info: 'info',
  success: 'success',
  warning: 'warn',
  danger: 'error',
};

export interface ExtraToastMessageOptions {
  /** Тип сообщения; по умолчанию `secondary` (нейтральное, макет). */
  severity?: ExtraToastMessageSeverity;
  /** Заголовок сообщения. */
  message?: string;
  /** Подробности сообщения. */
  caption?: string;
  /** Класс иконки tabler; по умолчанию подбирается по severity. */
  icon?: string;
  /** URL изображения 32×32 (object-cover) вместо иконки (макет). */
  image?: string;
  /** Показывать иконку/изображение, по умолчанию `true` (макет: show-icon). */
  showIcon?: boolean;
  /** Кнопка закрытия, по умолчанию `false`. */
  showClose?: boolean;
  /** Таймер автоскрытия, по умолчанию `true`; `false` — несгораемое (sticky). */
  showTimer?: boolean;
  /** Длительность таймера (мс); по умолчанию — проп `life` компонента `ExtraToast`. */
  life?: number;
  /** Ключ очереди: `<ExtraToast>` показывает только сообщения с тем же `group`. */
  group?: string;
  /** Событие close этого сообщения: срабатывает при закрытии крестиком или по таймеру. */
  onClose?: () => void;
  /** CSS-класс сообщения (вне спеки, стилевой хук обёртки). */
  styleClass?: string;
  /** CSS-класс контента сообщения (вне спеки, стилевой хук обёртки). */
  contentStyleClass?: string;
}

interface ExtraToastMessageData {
  onClose?: () => void;
}

type ExtraToastPayload = ToastMessageOptions & {
  icon?: string;
  image?: string;
  showIcon?: boolean;
  data?: ExtraToastMessageData;
};

export function useExtraToast() {
  const toast = useToast();

  const add = (config: ExtraToastMessageOptions) => {
    const severity =
      PRIME_SEVERITY[config.severity ?? 'secondary'] ?? 'secondary';
    const showTimer = config.showTimer ?? true;

    const payload: ExtraToastPayload = {
      group: config.group,
      severity,
      summary: config.message,
      detail: config.caption,
      closable: config.showClose ?? false,
      // showTimer: false → life: 0 — «нет таймера» (PrimeVue: falsy life = sticky),
      // дефолт пропа life компонента не применяется (0 ?? props.life = 0).
      // Иначе life не задаём: контейнер подставит свой дефолт в адаптации add().
      life: showTimer ? config.life : 0,
      icon: config.icon || config.severity || 'secondary',
      image: config.image,
      showIcon: config.showIcon ?? true,
      styleClass: config.styleClass,
      contentStyleClass: config.contentStyleClass,
      data: {
        onClose: config.onClose,
      },
    };

    toast.add(payload);
  };

  return {
    add,
    remove: toast.remove,
    removeGroup: toast.removeGroup,
    removeAllGroups: toast.removeAllGroups,
  };
}
