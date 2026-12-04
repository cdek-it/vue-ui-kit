import { createElement, Fragment } from 'react';
import {
  Canvas,
  Controls,
  Description,
  Title,
} from '@storybook/addon-docs/blocks';
import { useArgs } from 'storybook/preview-api';
import ExtraRating from './ExtraRating.vue';
import { description, storyArgs } from './spec';

const argTypes = {
  modelValue: { control: 'number', description: 'Значение рейтинга.' },
  stars: {
    control: 'number',
    description: 'Количество отображаемых звезд.',
    table: { defaultValue: { summary: 5 } },
  },
  paddings: {
    control: 'boolean',
    description:
      'Расширенная зона нажатия вокруг звезды: 44×44 вместо размера иконки.',
    table: { defaultValue: { summary: false } },
  },
  clearable: {
    control: 'boolean',
    description: 'Отображает кнопку сброса оценки.',
    table: { defaultValue: { summary: false } },
  },
  readonly: {
    control: 'boolean',
    description:
      'Если установлено, компонент становится недоступным для редактирования.',
    table: { defaultValue: { summary: false } },
  },
  disabled: {
    control: 'boolean',
    description: 'Если установлено, компонент становится неактивным.',
    table: { defaultValue: { summary: false } },
  },
  invalid: {
    control: 'boolean',
    description: 'Подсвечивает поле как невалидное.',
    table: { defaultValue: { summary: false } },
  },
  required: {
    control: 'boolean',
    description: 'Обязательное поле: маркер у подписи и валидация формы.',
    table: { defaultValue: { summary: false } },
  },
  label: { control: 'text', description: 'Текст названия поля.' },
  caption: { control: 'text', description: 'Пояснение под рейтингом.' },
  onRate: { action: 'rate', table: { category: 'Events' } },
};

function renderDocs() {
  // Один интерактивный Canvas на историю. Стандартный список Stories
  // добавляет второй Default и фиксирует его пример на начальных args.
  return createElement(
    Fragment,
    null,
    createElement(Title),
    createElement(Description, { of: 'meta' }),
    createElement(Description, { of: Default }),
    createElement(Canvas, { of: Default }),
    createElement(Controls, { of: Default }),
    createElement('h2', null, 'Disabled'),
    createElement(Canvas, { of: Disabled }),
    createElement('h2', null, 'ReadOnly'),
    createElement(Canvas, { of: ReadOnly })
  );
}

const escape = (value) =>
  String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;');

function renderSource(_, { args }) {
  const attributes = Object.keys(argTypes)
    .filter((name) => name !== 'onRate')
    .filter((name) => args[name] != null && args[name] !== false)
    .map((name) => {
      const value = args[name];
      const attribute = name.replace(
        /[A-Z]/g,
        (letter) => `-${letter.toLowerCase()}`
      );
      if (name === 'modelValue' || typeof value === 'number') {
        return `:${attribute}="${escape(value)}"`;
      }
      return value === true ? attribute : `${attribute}="${escape(value)}"`;
    });

  return `<ExtraRating${
    attributes.length ? ' ' + attributes.join(' ') : ''
  } />`;
}

export default {
  title: 'Prime Blocks/ExtraRating',
  component: ExtraRating,
  tags: ['autodocs'],
  args: storyArgs.Default,
  argTypes,
  render: (args) => {
    const [, updateArgs] = useArgs();
    return {
      components: { ExtraRating },
      setup: () => ({
        args,
        listeners: {
          'onUpdate:modelValue': (modelValue) => updateArgs({ modelValue }),
        },
      }),
      template: '<ExtraRating v-bind="{ ...args, ...listeners }" />',
    };
  },
  parameters: {
    docs: {
      page: renderDocs,
      description: {
        component: `${description}\n\nИмпорт: \`import { ExtraRating } from "@cdek-it/vue-ui-kit"\`.`,
      },
      source: { type: 'dynamic', language: 'html', transform: renderSource },
    },
    designToken: { disable: false },
    designTokens: { prefix: '--p-rating' },
  },
};

export const Default = {
  args: storyArgs.Default,
  parameters: {
    docs: { description: { story: 'Стандартный компонент рейтинга.' } },
  },
};
export const Disabled = { args: storyArgs.Disabled };
export const ReadOnly = { args: storyArgs.ReadOnly };
