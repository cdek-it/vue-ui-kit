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

/** Спековые severity → внутренние PrimeVue-имена; upstream-имена принимаются молча. */
const PRIME_SEVERITY: Record<string, string> = {
  info: 'info',
  success: 'success',
  warning: 'warn',
  warn: 'warn',
  danger: 'error',
  error: 'error',
  secondary: 'secondary',
  contrast: 'contrast',
};

/** Дефолтная длительность таймера (мс) — life из спецификации. */
const DEFAULT_LIFE = 5_000;

/** Слоты content/footer сообщения: VNode или функция, возвращающая VNode. */
export type ExtraToastContent = VNode | (() => VNode);

export interface ExtraToastMessageOptions {
  /** Тип сообщения (спека): 'info' | 'success' | 'warning' | 'danger'. */
  severity?: ExtraToastMessageSeverity | (string & {});
  /** Заголовок сообщения (спека). Совместимость: upstream-имя `summary`. */
  message?: string;
  /** Подробности сообщения (спека). Совместимость: upstream-имя `detail`. */
  caption?: string;
  /** Класс иконки tabler; по умолчанию подбирается по severity. */
  icon?: string;
  /** Кнопка закрытия (спека), по умолчанию `false`. Совместимость: upstream-имя `closable`. */
  showClose?: boolean;
  /** Таймер автоскрытия (спека), по умолчанию `true`; `false` — несгораемое (sticky). Совместимость: upstream-имя `timer`. */
  showTimer?: boolean;
  /** Длительность таймера (мс); учитывается только при `showTimer !== false`. */
  life?: number;
  /** Ключ очереди: контейнер показывает сообщения с тем же `group`. */
  group?: string;
  /** Событие close этого сообщения: срабатывает при закрытии крестиком или по таймеру. */
  onClose?: () => void;
  /** Слот content — контент после caption. */
  content?: ExtraToastContent;
  /** Слот footer — контент футера. */
  footer?: ExtraToastContent;
  /** Совместимость с upstream-именами PrimeVue. */
  summary?: string;
  detail?: unknown;
  closable?: boolean;
  timer?: boolean;
  styleClass?: unknown;
  contentStyleClass?: unknown;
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
    const showTimer = config.showTimer ?? config.timer ?? true;

    const payload: ExtraToastPayload = {
      group: config.group,
      severity,
      summary: config.message ?? config.summary,
      detail: config.caption ?? config.detail,
      closable: config.showClose ?? config.closable ?? false,
      life: showTimer ? config.life ?? DEFAULT_LIFE : undefined,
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
