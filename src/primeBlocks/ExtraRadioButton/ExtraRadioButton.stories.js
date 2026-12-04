import { useArgs } from 'storybook/preview-api';
import { fn } from 'storybook/test';
import ExtraRadioButton from './ExtraRadioButton.vue';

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
      setup: () => ({
        args,
        updateModel: (modelValue) => updateArgs({ modelValue }),
      }),
      template:
        '<ExtraRadioButton v-bind="args" @update:model-value="updateModel" />',
    };
  },
};

export const Default = {
  args: { modelValue: 'courier', name: 'delivery', required: true },
  argTypes: {
    modelValue: {
      control: 'radio',
      options: ['courier', 'pickup', 'locker'],
    },
  },
  render: (args) => {
    const [, updateArgs] = useArgs();
    return {
      components: { ExtraRadioButton },
      setup: () => ({
        args,
        updateModel: (modelValue) => updateArgs({ modelValue }),
      }),
      template: `
        <div role="radiogroup" aria-label="Способ доставки" :aria-required="args.required || undefined"
          style="display: grid; justify-items: start; gap: var(--p-dimension-space-300)">
          <ExtraRadioButton v-bind="args" @update:model-value="updateModel" />
          <ExtraRadioButton v-bind="args" label="Самовывоз" value="pickup"
            caption="Из пункта выдачи" @update:model-value="updateModel" />
          <ExtraRadioButton v-bind="args" label="Постамат" value="locker"
            caption="Из ячейки самообслуживания" @update:model-value="updateModel" />
        </div>
      `,
    };
  },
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
