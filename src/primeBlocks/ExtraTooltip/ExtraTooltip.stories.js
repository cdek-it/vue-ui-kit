import { createElement, Fragment } from 'react';
import {
  Controls,
  Description,
  Primary,
  Stories,
  Title,
} from '@storybook/addon-docs/blocks';
import { ExtraButton, ExtraTooltip, vExtraTooltip } from '@/primeBlocks';
import {
  defaultArgs,
  description,
  events,
  positions,
  storySpecs,
} from './spec';

const escapeAttribute = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');

function renderSource(_, { args }) {
  const {
    text,
    label,
    position,
    event,
    showDelay,
    hideDelay,
    tooltipDisabled,
  } = args;
  return `<ExtraTooltip
  text="${escapeAttribute(text)}"
  position="${escapeAttribute(position)}"
  event="${escapeAttribute(event)}"
  :show-delay="${showDelay}"
  :hide-delay="${hideDelay}"${tooltipDisabled ? '\n  tooltip-disabled' : ''}
>
  <ExtraButton label="${escapeAttribute(label)}" />
</ExtraTooltip>`;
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
  title: 'Extra/ExtraTooltip',
  component: ExtraTooltip,
  tags: ['autodocs'],
  args: defaultArgs,
  argTypes: {
    text: { control: 'text', description: 'Текст внутри подсказки.' },
    position: {
      control: 'select',
      options: positions,
      description: 'Позиция подсказки относительно элемента.',
      table: { defaultValue: defaultValue(defaultArgs.position) },
    },
    event: {
      control: 'select',
      options: events,
      description:
        'Событие открытия: наведение, получение фокуса или оба сразу.',
      table: { defaultValue: defaultValue(defaultArgs.event) },
    },
    showDelay: {
      control: { type: 'number', min: 0 },
      description: 'Задержка появления в миллисекундах.',
      table: { defaultValue: defaultValue(defaultArgs.showDelay) },
    },
    hideDelay: {
      control: { type: 'number', min: 0 },
      description: 'Задержка скрытия в миллисекундах.',
      table: { defaultValue: defaultValue(defaultArgs.hideDelay) },
    },
    tooltipDisabled: {
      control: 'boolean',
      description:
        'Отключает подсказку. Названо не `disabled`, чтобы не конфликтовать с одноимённым свойством триггера.',
      table: { defaultValue: defaultValue(defaultArgs.tooltipDisabled) },
    },
    default: {
      control: false,
      description:
        'Один элемент-триггер: HTML-элемент или компонент с одним DOM-корнем.',
      table: { category: 'Slots' },
    },
    label: {
      control: 'text',
      description: 'Текст на кнопке, к которой привязан тултип.',
      table: { category: 'Параметры примера' },
    },
  },
  parameters: {
    docs: {
      page: renderDocs,
      description: {
        component: `${description}

Передайте один элемент непосредственно в слот по умолчанию, без фрагмента. Обёртка не добавляет контейнер.
Для показа с клавиатуры используйте \`event="focus"\` и фокусируемый триггер.

\`\`\`js
import { ExtraButton, ExtraTooltip } from '@cdek-it/vue-ui-kit';
\`\`\``,
      },
      source: { type: 'dynamic', language: 'html', transform: renderSource },
    },
    designToken: { disable: false },
    designTokens: { prefix: '--p-tooltip' },
  },
  render: (args) => ({
    components: { ExtraButton, ExtraTooltip },
    setup: () => ({ args }),
    template: `
      <div class="flex items-center justify-center p-10">
        <ExtraTooltip
          :text="args.text"
          :position="args.position"
          :event="args.event"
          :show-delay="args.showDelay"
          :hide-delay="args.hideDelay"
          :tooltip-disabled="args.tooltipDisabled"
        >
          <ExtraButton :label="args.label" />
        </ExtraTooltip>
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
export const Event = story(storySpecs.Event);
export const Delay = story(storySpecs.Delay);

export const Directive = {
  args: storySpecs.Directive.args,
  render: (args) => ({
    components: { ExtraButton },
    directives: { extraTooltip: vExtraTooltip },
    setup: () => ({ args }),
    template: `
      <div class="flex items-center justify-center gap-4 p-10">
        <ExtraButton v-extra-tooltip="'Строка: справа по наведению'" label="Строка" />
        <ExtraButton v-extra-tooltip.top="args.text" label="Модификатор .top" />
        <ExtraButton
          v-extra-tooltip.top="{ value: 'Объект: задержка 300/100', showDelay: 300, hideDelay: 100 }"
          label="Объект опций"
        />
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: { story: storySpecs.Directive.description },
      source: {
        type: 'code',
        language: 'html',
        code: `<ExtraButton v-extra-tooltip="'Строка: справа по наведению'" label="Строка" />
<ExtraButton v-extra-tooltip.top="'Подсказка из директивы'" label="Модификатор .top" />
<ExtraButton
  v-extra-tooltip.top="{ value: 'Объект: задержка 300/100', showDelay: 300, hideDelay: 100 }"
  label="Объект опций"
/>`,
      },
    },
  },
};
