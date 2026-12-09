import { createElement, Fragment } from 'react';
import {
  Controls,
  Description,
  Primary,
  Stories,
  Title,
} from '@storybook/addon-docs/blocks';
import { useArgs } from 'storybook/preview-api';
import { fn } from 'storybook/test';
import { computed, getCurrentInstance, ref, watch } from 'vue';
import ExtraRadioButton from './ExtraRadioButton.vue';

let previewCount = 0;
const deliveryOptions = [
  { value: 'courier' },
  { value: 'pickup', label: 'Самовывоз', caption: 'Из пункта выдачи' },
  { value: 'locker', label: 'Постамат', caption: 'Из ячейки самообслуживания' },
];
const sourceProps = [
  'label',
  'labelPosition',
  'caption',
  'severityCaption',
  'showCaptionIcon',
  'value',
  'required',
  'name',
  'ariaLabel',
  'ariaLabelledBy',
  'autofocus',
  'tabindex',
  'disabled',
  'invalid',
];

function renderRadio(props) {
  const attributes = sourceProps.flatMap((name) => {
    const value = props[name];
    if (value === undefined) {
      return [];
    }
    const attr = name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
    if (value === false) {
      if (name === 'showCaptionIcon') {
        return [`:${attr}="false"`];
      }
      if (name !== 'value') {
        return [];
      }
    }
    if (value === true && name !== 'value') {
      return [attr];
    }
    const text = (typeof value === 'string' ? value : JSON.stringify(value))
      .replaceAll('&', '&amp;')
      .replaceAll('"', '&quot;')
      .replaceAll('<', '&lt;');
    return [`${typeof value === 'string' ? '' : ':'}${attr}="${text}"`];
  });
  return `<ExtraRadioButton v-model="selected" ${attributes.join(' ')} />`;
}

function renderSource(_, { args, parameters }) {
  const selected = JSON.stringify(args.modelValue ?? null).replaceAll(
    '<',
    '\\u003c'
  );
  const template = parameters.radioGroup
    ? [
        '<div role="radiogroup" aria-label="Способ доставки">',
        ...deliveryOptions.map(
          (option) =>
            `  ${renderRadio({
              name: args.name,
              labelPosition: args.labelPosition,
              disabled: args.disabled,
              invalid: args.invalid,
              required: args.required,
              label: args.label,
              severityCaption: args.severityCaption,
              showCaptionIcon: args.showCaptionIcon,
              ...option,
            })}`
        ),
        '</div>',
      ].join('\n')
    : renderRadio(args);
  return `<script setup>
import { ref } from 'vue';
import { ExtraRadioButton } from '@cdek-it/vue-ui-kit';

const selected = ref(${selected});
</script>

<template>
${template}
</template>`;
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

function setPreviewIdPrefix() {
  // Docs монтирует несколько Vue-приложений в одном документе.
  const { config } = getCurrentInstance().appContext;
  config.idPrefix = `extra-radio-preview-${++previewCount}`;
}

export default {
  title: 'Extra/ExtraRadioButton',
  id: 'prime-blocks-extraradiobutton',
  component: ExtraRadioButton,
  tags: ['autodocs'],
  args: {
    modelValue: null,
    label: 'Доставка курьером',
    value: 'courier',
    severityCaption: 'base',
    showCaptionIcon: true,
    onClick: fn(),
    onFocus: fn(),
    onBlur: fn(),
  },
  argTypes: {
    labelPosition: { control: 'inline-radio', options: ['left', 'right'] },
    severityCaption: {
      control: 'select',
      options: ['base', 'success', 'warning', 'danger', 'info'],
      description: 'Тип пояснения под подписью',
      table: {
        category: 'Props',
        defaultValue: { summary: 'base' },
        type: {
          summary: "'base' | 'success' | 'warning' | 'danger' | 'info'",
        },
      },
    },
    showCaptionIcon: {
      control: 'boolean',
      description: 'Показывает иконку в стандартном caption',
      table: {
        category: 'Props',
        defaultValue: { summary: 'true' },
        type: { summary: 'boolean' },
      },
    },
  },
  parameters: {
    docs: {
      page: renderDocs,
      source: { type: 'dynamic', language: 'html', transform: renderSource },
      description: {
        component:
          'Радиокнопка для выбора одного варианта. Опции группы используют общий `name` и `v-model`.\n\n`import { ExtraRadioButton } from "@cdek-it/vue-ui-kit"`',
      },
    },
  },
  render: (args) => {
    const [, updateArgs] = useArgs();
    return {
      components: { ExtraRadioButton },
      setup: () => {
        setPreviewIdPrefix();
        return {
          args,
          updateModel: (modelValue) => updateArgs({ modelValue }),
        };
      },
      template:
        '<ExtraRadioButton v-bind="args" @update:model-value="updateModel" />',
    };
  },
};

export const Default = {
  args: { modelValue: 'courier', name: 'delivery' },
  parameters: { radioGroup: true },
  argTypes: {
    value: { control: false },
    modelValue: {
      control: 'radio',
      options: ['courier', 'pickup', 'locker'],
    },
  },
  render: (args) => {
    const [, updateArgs] = useArgs();
    return {
      components: { ExtraRadioButton },
      setup: () => {
        setPreviewIdPrefix();
        const selected = ref(args.modelValue);
        const submitted = ref(false);

        watch(
          () => args.modelValue,
          (value) => (selected.value = value)
        );
        watch(selected, (modelValue) => {
          if (modelValue !== args.modelValue) {
            updateArgs({ modelValue });
          }
        });

        const missingChoice = computed(
          () => args.required && submitted.value && selected.value == null
        );
        const optionArgs = computed(() => ({
          name: args.name,
          labelPosition: args.labelPosition,
          disabled: args.disabled,
          invalid: args.invalid || missingChoice.value,
          severityCaption: args.severityCaption,
          showCaptionIcon: args.showCaptionIcon,
          onClick: args.onClick,
          onFocus: args.onFocus,
          onBlur: args.onBlur,
        }));
        return {
          args,
          deliveryOptions,
          missingChoice,
          optionArgs,
          selected,
          submit: () => (submitted.value = true),
        };
      },
      template: `
        <form @submit.prevent="submit">
          <div role="radiogroup" aria-label="Способ доставки"
            :aria-required="args.required || undefined" :aria-invalid="missingChoice || undefined"
            style="display: grid; justify-items: start; gap: var(--p-dimension-space-300)">
            <span v-if="args.required">Способ доставки <span aria-hidden="true">*</span></span>
            <ExtraRadioButton v-for="option in deliveryOptions" :key="option.value"
              v-model="selected" v-bind="optionArgs" :value="option.value"
              :label="option.label ?? args.label" :caption="option.caption" />
            <span v-if="missingChoice" role="alert">Выберите способ доставки.</span>
            <button v-if="args.required" type="submit">Продолжить</button>
          </div>
        </form>
      `,
    };
  },
};

export const Required = {
  ...Default,
  args: { modelValue: null, name: 'required-delivery', required: true },
};

export const Single = {};

export const Disabled = { args: { disabled: true, modelValue: 'courier' } };
export const Invalid = { args: { invalid: true } };
export const CheckedInvalid = {
  args: { invalid: true, modelValue: 'courier' },
};
export const UncheckedDisabled = { args: { disabled: true } };
export const LeftLabel = {
  args: { labelPosition: 'left', caption: 'До двери' },
};

export const CaptionSeverity = {
  name: 'Caption severity',
  render: () => ({
    components: { ExtraRadioButton },
    setup: () => {
      setPreviewIdPrefix();
      return {
        selected: ref(null),
        variants: ['base', 'info', 'success', 'warning', 'danger'],
      };
    },
    template: `
      <div style="display: grid; gap: var(--p-dimension-space-300)">
        <ExtraRadioButton v-for="variant in variants" :key="variant"
          v-model="selected" name="caption-severity" :value="variant"
          label="Label" caption="Caption" :severity-caption="variant" />
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story:
          'Типы пояснения: base, info, success, warning, danger. showCaptionIcon управляет иконкой; в Figma danger-состояние радиокнопки сохраняет вариант caption.',
      },
      source: {
        code: `<template>
  <div style="display: grid; gap: var(--p-dimension-space-300)">
    <ExtraRadioButton v-model="selected" name="caption-severity" value="base" label="Label" caption="Caption" severity-caption="base" />
    <ExtraRadioButton v-model="selected" name="caption-severity" value="info" label="Label" caption="Caption" severity-caption="info" />
    <ExtraRadioButton v-model="selected" name="caption-severity" value="success" label="Label" caption="Caption" severity-caption="success" />
    <ExtraRadioButton v-model="selected" name="caption-severity" value="warning" label="Label" caption="Caption" severity-caption="warning" />
    <ExtraRadioButton v-model="selected" name="caption-severity" value="danger" label="Label" caption="Caption" severity-caption="danger" />
  </div>
</template>`,
      },
    },
  },
};
