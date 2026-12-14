import { ref } from 'vue';
import { ExtraButton, ExtraMessage } from '@/primeBlocks';
import { buildStoryParameters } from '../storybook/storyMeta';

const severities = ['info', 'success', 'warning', 'danger'];
const sizes = ['small', 'base', 'large', 'xlarge'];
const defaults = {
  severity: 'info',
  showTimer: false,
  message: '',
  caption: '',
  icon: undefined,
  showClose: false,
  size: 'base',
  fluid: false,
};

const escapeAttribute = (value) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');

function renderSource(_, { args }) {
  const attrs = Object.entries(defaults).flatMap(([key, defaultValue]) => {
    const value = args[key];
    if (value === undefined || value === defaultValue) {
      return [];
    }
    const name = key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
    return [
      typeof value === 'boolean' ? name : `${name}="${escapeAttribute(value)}"`,
    ];
  });
  return attrs.length
    ? `<ExtraMessage\n  ${attrs.join('\n  ')}\n/>`
    : '<ExtraMessage />';
}

const parameters = buildStoryParameters({
  importName: 'ExtraMessage',
  description:
    'Встроенное уведомление о состоянии или результате действия. Заголовок задаётся через `message`, пояснение — через `caption`. Пустой `caption` скрывает пояснение.\n\n' +
    'В отличие от PrimeVue, `warning` и `danger` заменяют `warn` и `error`, `showClose` заменяет `closable`, а `size` меняет ширину сообщения. `showTimer` автоматически закрывает сообщение через 3 секунды.',
  designTokensPrefix: '--p-message',
});

const summary = (value) => ({ summary: value });
const text = (description, defaultValue = "''") => ({
  description,
  control: 'text',
  table: { type: summary('string'), defaultValue: summary(defaultValue) },
});
const toggle = (description) => ({
  description,
  control: 'boolean',
  table: { type: summary('boolean'), defaultValue: summary('false') },
});
const select = (description, options, defaultValue) => ({
  description,
  control: 'select',
  options,
  table: {
    type: summary(options.join(' | ')),
    defaultValue: summary(defaultValue),
  },
});
const slot = (description) => ({
  description,
  control: false,
  table: { category: 'Слоты' },
});

export default {
  title: 'Extra/ExtraMessage',
  id: 'prime-messages-message',
  component: ExtraMessage,
  tags: ['autodocs'],
  args: { ...defaults, message: 'Изменения сохранены' },
  argTypes: {
    severity: select('Уровень важности сообщения.', severities, 'info'),
    message: text('Заголовок сообщения.'),
    caption: text('Пояснение под заголовком. Пустая строка скрывает его.'),
    icon: text(
      'Класс иконки Tabler. Пустая строка скрывает иконку.',
      'По severity'
    ),
    showClose: toggle('Показывать кнопку закрытия.'),
    showTimer: toggle('Закрыть сообщение автоматически через 3 секунды.'),
    size: select('Ширина сообщения.', sizes, 'base'),
    fluid: toggle('Растянуть сообщение на всю ширину контейнера.'),
    content: slot('Произвольный контент после пояснения.'),
    default: slot('Содержимое после пояснения, если не задан слот content.'),
    footer: slot('Содержимое нижней части сообщения.'),
    icon_slot: { ...slot('Заменяет стандартную иконку.'), name: 'icon' },
    closeicon: slot('Заменяет иконку кнопки закрытия.'),
    container: slot('Заменяет всё содержимое; получает closeCallback.'),
    close: {
      description: 'Срабатывает при ручном или автоматическом закрытии.',
      control: false,
      table: { category: 'События', type: summary('() => void') },
    },
  },
  parameters: {
    ...parameters,
    docs: {
      ...parameters.docs,
      source: { type: 'dynamic', language: 'html', transform: renderSource },
    },
  },
  render: (args) => ({
    components: { ExtraButton, ExtraMessage },
    setup: () => ({ args, closed: ref(false) }),
    template: `
      <ExtraMessage
        v-if="!closed"
        v-bind="args"
        @close="closed = true"
      />
      <ExtraButton v-else label="Показать снова" @click="closed = false" />
    `,
  }),
};

export const Default = { name: 'Basic / Default' };

// Имена экспортов сохраняют ссылки на истории старого Message.
export const Severities = {
  name: 'Severity',
  args: {
    severity: 'warning',
    message: 'Проверьте данные',
    caption: 'Некоторые сведения требуют вашего внимания.',
  },
};

export const WithCloseButton = {
  name: 'Closable',
  args: { showClose: true, message: 'Доступно новое обновление' },
};

export const Icon = {
  args: { icon: 'ti ti-package', message: 'Посылка готова к отправке' },
};

export const WithContent = {
  name: 'Content',
  args: { message: 'Отчёт готов', caption: 'Скачайте его в личном кабинете.' },
  render: (args) => ({
    components: { ExtraMessage },
    setup: () => ({ args }),
    template: `
      <ExtraMessage v-bind="args">
        <template #content>Формат файла: PDF.</template>
        <template #footer>Отчёт доступен 30 дней.</template>
      </ExtraMessage>
    `,
  }),
  parameters: {
    controls: { disable: true },
    docs: {
      source: {
        type: 'code',
        code: `<ExtraMessage message="Отчёт готов" caption="Скачайте его в личном кабинете.">
  <template #content>Формат файла: PDF.</template>
  <template #footer>Отчёт доступен 30 дней.</template>
</ExtraMessage>`,
      },
    },
  },
};

export const Sizes = {
  render: () => ({
    components: { ExtraMessage },
    setup: () => ({ sizes }),
    template: `
      <div class="grid gap-4">
        <ExtraMessage v-for="size in sizes" :key="size" :size="size" :message="size" show-close />
      </div>
    `,
  }),
  parameters: {
    controls: { disable: true },
    docs: {
      source: {
        type: 'code',
        code: sizes
          .map(
            (size) =>
              `<ExtraMessage size="${size}" message="${size}" show-close />`
          )
          .join('\n'),
      },
    },
  },
};
