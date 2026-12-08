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
    if (value === undefined || (value === false && name !== 'value')) {
      return [];
    }
    const attr = name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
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
  title: 'Prime Blocks/ExtraRadioButton',
  component: ExtraRadioButton,
  tags: ['autodocs'],
  args: {
    modelValue: null,
    label: 'Доставка курьером',
    value: 'courier',
    onClick: fn(),
    onFocus: fn(),
    onBlur: fn(),
  },
  argTypes: {
    labelPosition: { control: 'inline-radio', options: ['left', 'right'] },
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
