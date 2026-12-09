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
      'Расширенная зона нажатия вокруг звезды: +10 px к размеру иконки.',
    table: { defaultValue: { summary: false } },
  },
  size: {
    control: 'inline-radio',
    options: ['small', 'medium', 'large'],
    description: 'Размер звезды: 24, 28 или 42 px.',
    table: { defaultValue: { summary: 'small' } },
  },
  showLabels: {
    control: 'boolean',
    description: 'Показывает подписи по левому и правому краю.',
    table: { defaultValue: { summary: true } },
  },
  labelMin: {
    control: 'text',
    description: 'Подпись у левого края.',
    table: { defaultValue: { summary: 'Неудобно' } },
  },
  labelMax: {
    control: 'text',
    description: 'Подпись у правого края.',
    table: { defaultValue: { summary: 'Очень удобно' } },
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
    createElement('h2', null, 'Sizes'),
    createElement(Canvas, { of: Sizes }),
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
    .filter((name) => args[name] != null)
    .filter((name) => args[name] !== false || name === 'showLabels')
    .map((name) => {
      const value = args[name];
      const attribute = name.replace(
        /[A-Z]/g,
        (letter) => `-${letter.toLowerCase()}`
      );
      if (name === 'showLabels') {
        return value ? 'show-labels' : ':show-labels="false"';
      }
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
  title: 'Extra/ExtraRating',
  id: 'prime-blocks-extrarating',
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
export const Sizes = {
  render: () => ({
    components: { ExtraRating },
    template: `
      <div style="display: flex; flex-direction: column; gap: 1rem">
        <ExtraRating :model-value="3" size="small" label="small" />
        <ExtraRating :model-value="3" size="medium" label="medium" />
        <ExtraRating :model-value="3" size="large" label="large" />
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: { story: 'Размеры звёзд: small, medium и large.' },
      source: {
        code: `<template>
  <div style="display: flex; flex-direction: column; gap: 1rem">
    <ExtraRating :model-value="3" size="small" label="small" />
    <ExtraRating :model-value="3" size="medium" label="medium" />
    <ExtraRating :model-value="3" size="large" label="large" />
  </div>
</template>`,
      },
    },
  },
};

export const Disabled = { args: storyArgs.Disabled };
export const ReadOnly = { args: storyArgs.ReadOnly };
