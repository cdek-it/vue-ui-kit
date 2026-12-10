import { createElement, Fragment } from 'react';
import {
  Controls,
  Description,
  Primary,
  Stories,
  Title,
} from '@storybook/addon-docs/blocks';
import { ref } from 'vue';
import { ExtraButton, ExtraDialog } from '@/primeBlocks';
import { defaultArgs, description, positions, sizes, storySpecs } from './spec';

const escapeAttribute = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');

function renderSource(_, { args }) {
  const {
    header,
    content,
    size,
    position,
    showOverlay,
    showMaximize,
    showClose,
    dismissableMask,
    closeOnEscape,
    focusOnShow,
    breakpoints,
  } = args;
  const attrs = [
    `header="${escapeAttribute(header)}"`,
    'v-model:visible="visible"',
  ];
  if (size !== defaultArgs.size) {
    attrs.push(`size="${escapeAttribute(size)}"`);
  }
  if (position !== defaultArgs.position) {
    attrs.push(`position="${escapeAttribute(position)}"`);
  }
  if (!showOverlay) {
    attrs.push(':show-overlay="false"');
  }
  if (showMaximize) {
    attrs.push('show-maximize');
  }
  if (!showClose) {
    attrs.push(':show-close="false"');
  }
  if (dismissableMask) {
    attrs.push('dismissable-mask');
  }
  if (!closeOnEscape) {
    attrs.push(':close-on-escape="false"');
  }
  if (focusOnShow) {
    attrs.push('focus-on-show');
  }
  if (breakpoints) {
    attrs.push(
      `:breakpoints="${escapeAttribute(JSON.stringify(breakpoints))}"`
    );
  }
  return `<ExtraButton label="Открыть окно" @click="visible = true" />
<ExtraDialog
  ${attrs.join('\n  ')}
>
  <p>${escapeAttribute(content)}</p>
  <template #footer>
    <ExtraButton label="Отмена" variant="text" @click="visible = false" />
    <ExtraButton label="Подтвердить" @click="visible = false" />
  </template>
</ExtraDialog>`;
}

const defaultValue = (value) => ({ summary: String(value) });

function renderDocs() {
  return createElement(
    Fragment,
    null,
    createElement(Title),
    createElement(Description, { of: 'meta' }),
    createElement(Description, { of: Default }),
    createElement(Primary),
    createElement(Controls),
    createElement(Stories, { includePrimary: false })
  );
}

export default {
  title: 'Extra/ExtraDialog',
  component: ExtraDialog,
  tags: ['autodocs'],
  args: defaultArgs,
  argTypes: {
    header: {
      control: 'text',
      description: 'Заголовок окна строкой; слот `header` имеет приоритет.',
    },
    visible: {
      control: false,
      description: 'Видимость окна (`v-model:visible`).',
      table: { defaultValue: defaultValue(false) },
    },
    size: {
      control: 'select',
      options: sizes,
      description: 'Размер окна.',
      table: { defaultValue: defaultValue(defaultArgs.size) },
    },
    position: {
      control: 'select',
      options: positions,
      description: 'Позиция окна на экране.',
      table: { defaultValue: defaultValue(defaultArgs.position) },
    },
    showOverlay: {
      control: 'boolean',
      description: 'Отображать маску (overlay) поверх интерфейса.',
      table: { defaultValue: defaultValue(defaultArgs.showOverlay) },
    },
    showMaximize: {
      control: 'boolean',
      description: 'Кнопка разворота окна на весь экран.',
      table: { defaultValue: defaultValue(defaultArgs.showMaximize) },
    },
    showClose: {
      control: 'boolean',
      description: 'Кнопка закрытия окна.',
      table: { defaultValue: defaultValue(defaultArgs.showClose) },
    },
    dismissableMask: {
      control: 'boolean',
      description: 'Закрывать окно при клике на маску.',
      table: { defaultValue: defaultValue(defaultArgs.dismissableMask) },
    },
    closeOnEscape: {
      control: 'boolean',
      description: 'Закрывать окно по нажатию Escape.',
      table: { defaultValue: defaultValue(defaultArgs.closeOnEscape) },
    },
    focusOnShow: {
      control: 'boolean',
      description:
        'Фокус на первый интерактивный элемент содержимого при открытии.',
      table: { defaultValue: defaultValue(defaultArgs.focusOnShow) },
    },
    appendTo: {
      control: false,
      description: 'Элемент, к которому монтируется окно.',
      table: { defaultValue: defaultValue('body') },
    },
    breakpoints: {
      control: 'object',
      description:
        'Адаптивные ширины: медиа-брейкпоинт → ширина (например `{ "640px": "90vw" }`).',
    },
    header_slot: {
      name: 'header',
      control: false,
      description: 'Кастомный заголовок; заменяет строковый проп `header`.',
      table: { category: 'Slots' },
    },
    default: {
      control: false,
      description: 'Основное содержимое окна (тело).',
      table: { category: 'Slots' },
    },
    footer: {
      control: false,
      description: 'Нижний колонтитул: кнопки действий.',
      table: { category: 'Slots' },
    },
    show: {
      control: false,
      description: 'Срабатывает при открытии окна.',
      table: { category: 'Events' },
    },
    hide: {
      control: false,
      description: 'Срабатывает при закрытии окна.',
      table: { category: 'Events' },
    },
    maximize: {
      control: false,
      description: 'Срабатывает при развороте и сворачивании окна.',
      table: { category: 'Events' },
    },
    content: {
      control: 'text',
      description: 'Текст внутри окна в примере.',
      table: { category: 'Параметры примера' },
    },
  },
  parameters: {
    docs: {
      page: renderDocs,
      description: {
        component: `${description}

Видимость управляется через \`v-model:visible\`. Содержимое передаётся в слот по умолчанию, кнопки действий — в слот \`footer\`, кастомный заголовок — в слот \`header\`.

\`\`\`js
import { ExtraButton, ExtraDialog } from '@cdek-it/vue-ui-kit';
\`\`\``,
      },
      source: { type: 'dynamic', language: 'html', transform: renderSource },
    },
    designToken: { disable: false },
    designTokens: { prefix: '--p-dialog' },
  },
  render: (args) => ({
    components: { ExtraButton, ExtraDialog },
    setup: () => ({ args, visible: ref(false) }),
    template: `
      <div class="flex items-center justify-center p-10">
        <ExtraButton label="Открыть окно" @click="visible = true" />
        <ExtraDialog
          v-model:visible="visible"
          :header="args.header"
          :size="args.size"
          :position="args.position"
          :show-overlay="args.showOverlay"
          :show-maximize="args.showMaximize"
          :show-close="args.showClose"
          :dismissable-mask="args.dismissableMask"
          :close-on-escape="args.closeOnEscape"
          :focus-on-show="args.focusOnShow"
          :breakpoints="args.breakpoints"
        >
          <p>{{ args.content }}</p>
          <template #footer>
            <ExtraButton label="Отмена" variant="text" @click="visible = false" />
            <ExtraButton label="Подтвердить" @click="visible = false" />
          </template>
        </ExtraDialog>
      </div>
    `,
  }),
};

function story({ args, description }) {
  return {
    args,
    parameters: { docs: { description: { story: description } } },
  };
}

export const Default = story(storySpecs.Default);
export const Position = story(storySpecs.Position);
export const Maximizable = story(storySpecs.Maximizable);
export const WithoutModal = story(storySpecs.WithoutModal);
export const Responsive = story(storySpecs.Responsive);
