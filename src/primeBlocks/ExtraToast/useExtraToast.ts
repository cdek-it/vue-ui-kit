import { useToast } from 'primevue/usetoast';
import type { ToastMessageOptions } from 'primevue/toast';
import type { VNode } from 'vue';

export const ExtraToastMessageIcon = {
  success: 'success',
  info: 'info',
  warn: 'warn',
  error: 'error',
} as const;

export type ExtraToastMessageIconValues =
  (typeof ExtraToastMessageIcon)[keyof typeof ExtraToastMessageIcon];

/** Severity спецификации: info | success | warning | danger. */
export type ExtraToastMessageSeverity =
  | 'info'
  | 'success'
  | 'warning'
  | 'danger';

/** Спековые severity → внутренние PrimeVue-имена. */
const PRIME_SEVERITY: Record<ExtraToastMessageSeverity, string> = {
  info: 'info',
  success: 'success',
  warning: 'warn',
  danger: 'error',
};

/** Слоты content/footer сообщения: VNode или функция, возвращающая VNode. */
export type ExtraToastContent = VNode | (() => VNode);

export interface ExtraToastMessageOptions {
  /** Тип сообщения: 'info' | 'success' | 'warning' | 'danger'. */
  severity?: ExtraToastMessageSeverity;
  /** Заголовок сообщения. */
  message?: string;
  /** Подробности сообщения. */
  caption?: string;
  /** Класс иконки tabler; по умолчанию подбирается по severity. */
  icon?: string;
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
  /** Слот content — контент после caption. */
  content?: ExtraToastContent;
  /** Слот footer — контент футера. */
  footer?: ExtraToastContent;
  /** CSS-класс сообщения (вне спеки, стилевой хук обёртки). */
  styleClass?: string;
  /** CSS-класс контента сообщения (вне спеки, стилевой хук обёртки). */
  contentStyleClass?: string;
}

interface ExtraToastMessageData {
  onClose?: () => void;
  content?: ExtraToastContent;
  footer?: ExtraToastContent;
}

type ExtraToastPayload = ToastMessageOptions & {
  icon?: string;
  data?: ExtraToastMessageData;
};

export function useExtraToast() {
  const toast = useToast();

  const add = (config: ExtraToastMessageOptions) => {
    const severity = PRIME_SEVERITY[config.severity ?? 'info'] ?? 'info';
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
      icon: config.icon || severity,
      styleClass: config.styleClass,
      contentStyleClass: config.contentStyleClass,
      data: {
        onClose: config.onClose,
        content: config.content,
        footer: config.footer,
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
