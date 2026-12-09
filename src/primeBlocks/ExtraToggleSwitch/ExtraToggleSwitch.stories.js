import { createElement, Fragment } from 'react';
import {
  Controls,
  Description,
  Primary,
  Stories,
  Title,
} from '@storybook/addon-docs/blocks';
import { useArgs } from 'storybook/preview-api';
import { getCurrentInstance, reactive } from 'vue';
import ExtraToggleSwitch from './ExtraToggleSwitch.vue';
import { description, storyArgs } from './spec';

let nextPreviewId = 0;

const argTypes = {
  modelValue: { control: 'boolean', description: 'Состояние переключателя' },
  label: { control: 'text', description: 'Текст названия поля.' },
  labelPosition: { control: 'inline-radio', options: ['left', 'right'] },
  caption: { control: 'text', description: 'Пояснение под подписью.' },
  severityCaption: {
    control: 'select',
    options: ['base', 'success', 'warning', 'danger', 'info'],
    description: 'Тип пояснения под подписью.',
    table: {
      category: 'Props',
      defaultValue: { summary: 'base' },
      type: { summary: "'base' | 'success' | 'warning' | 'danger' | 'info'" },
    },
  },
  showCaptionIcon: {
    control: 'boolean',
    description: 'Показывает иконку в стандартном caption.',
    table: {
      category: 'Props',
      defaultValue: { summary: 'true' },
      type: { summary: 'boolean' },
    },
  },
  required: { control: 'boolean', description: 'Обязательное поле.' },
  disabled: { control: 'boolean', description: 'Отключает переключатель' },
  invalid: { control: 'boolean', description: 'Состояние ошибки' },
  change: { action: 'change', table: { category: 'Events' } },
};

const escape = (value) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;');

function renderSource(_, { args }) {
  const attributes = Object.keys(argTypes)
    .filter(
      (name) =>
        name !== 'change' &&
        args[name] != null &&
        (args[name] !== false || name === 'showCaptionIcon')
    )
    .map((name) => {
      const value = args[name];
      const attribute = name.replace(
        /[A-Z]/g,
        (letter) => `-${letter.toLowerCase()}`
      );
      if (name === 'modelValue') {
        return `:model-value="${escape(JSON.stringify(value))}"`;
      }
      if (name === 'showCaptionIcon' && value === false) {
        return `:${attribute}="false"`;
      }
      return value === true ? attribute : `${attribute}="${escape(value)}"`;
    });
  return `<ExtraToggleSwitch${
    attributes.length ? ' ' + attributes.join(' ') : ''
  } />`;
}

function renderDocs() {
  return createElement(
    Fragment,
    null,
    createElement(Title),
    createElement(Description, { of: 'meta' }),
    createElement(Primary),
    createElement(Controls, { of: Default }),
    createElement(Stories, { includePrimary: false })
  );
}

export default {
  title: 'Extra/ExtraToggleSwitch',
  id: 'prime-blocks-extratoggleswitch',
  component: ExtraToggleSwitch,
  tags: ['autodocs'],
  args: storyArgs.Default,
  argTypes,
  render: (args) => {
    const [, updateArgs] = useArgs();
    return {
      components: { ExtraToggleSwitch },
      setup() {
        // Docs монтирует примеры в отдельных Vue-приложениях внутри одного документа.
        const { appContext } = getCurrentInstance();
        appContext.config.idPrefix = `extra-toggle-switch-preview-${nextPreviewId++}`;
        return {
          args,
          listeners: {
            'onUpdate:modelValue': (modelValue) => updateArgs({ modelValue }),
          },
        };
      },
      template: '<ExtraToggleSwitch v-bind="{ ...args, ...listeners }" />',
    };
  },
  parameters: {
    docs: {
      page: renderDocs,
      description: {
        component: `${description}\n\nИмпорт: \`import { ExtraToggleSwitch } from "@cdek-it/vue-ui-kit"\`.`,
      },
      source: { type: 'dynamic', transform: renderSource },
    },
    designToken: { disable: false },
    designTokens: { prefix: '--p-toggleswitch' },
  },
};

export const Default = { args: storyArgs.Default };
export const Checked = { args: storyArgs.Checked };
export const Disabled = { args: storyArgs.Disabled };
export const Invalid = { args: storyArgs.Invalid };

export const CaptionSeverity = {
  name: 'Caption severity',
  render: () => ({
    components: { ExtraToggleSwitch },
    setup() {
      const { appContext } = getCurrentInstance();
      appContext.config.idPrefix = `extra-toggle-switch-caption-${nextPreviewId++}`;
      return {
        variants: ['base', 'info', 'success', 'warning', 'danger'],
        values: reactive({}),
      };
    },
    template: `
      <div style="display: grid; gap: var(--p-dimension-space-300)">
        <ExtraToggleSwitch v-for="variant in variants" :key="variant"
          v-model="values[variant]" label="Label" caption="Caption"
          :severity-caption="variant" />
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story:
          'Типы пояснения: base, info, success, warning, danger. showCaptionIcon управляет иконкой; в Figma danger-состояние ToggleSwitch сохраняет вариант caption.',
      },
      source: {
        code: `<template>
  <div style="display: grid; gap: var(--p-dimension-space-300)">
    <ExtraToggleSwitch v-model="values.base" label="Label" caption="Caption" severity-caption="base" />
    <ExtraToggleSwitch v-model="values.info" label="Label" caption="Caption" severity-caption="info" />
    <ExtraToggleSwitch v-model="values.success" label="Label" caption="Caption" severity-caption="success" />
    <ExtraToggleSwitch v-model="values.warning" label="Label" caption="Caption" severity-caption="warning" />
    <ExtraToggleSwitch v-model="values.danger" label="Label" caption="Caption" severity-caption="danger" />
  </div>
</template>`,
      },
    },
  },
};
