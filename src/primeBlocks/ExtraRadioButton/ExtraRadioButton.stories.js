import { useArgs } from 'storybook/preview-api';
import { fn } from 'storybook/test';
import { computed, ref } from 'vue';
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
  args: { modelValue: 'courier', name: 'delivery' },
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
      setup: () => {
        const submitted = ref(false);
        const missingChoice = computed(
          () => args.required && submitted.value && args.modelValue == null
        );
        const optionArgs = computed(() => ({
          ...args,
          required: false,
          invalid: args.invalid || missingChoice.value,
        }));
        return {
          args,
          missingChoice,
          optionArgs,
          submit: () => (submitted.value = true),
          updateModel: (modelValue) => updateArgs({ modelValue }),
        };
      },
      template: `
        <form @submit.prevent="submit">
          <div role="radiogroup" aria-label="Способ доставки"
            :aria-required="args.required || undefined" :aria-invalid="missingChoice || undefined"
            style="display: grid; justify-items: start; gap: var(--p-dimension-space-300)">
            <span v-if="args.required">Способ доставки <span aria-hidden="true">*</span></span>
            <ExtraRadioButton v-bind="optionArgs" @update:model-value="updateModel" />
            <ExtraRadioButton v-bind="optionArgs" label="Самовывоз" value="pickup"
              caption="Из пункта выдачи" @update:model-value="updateModel" />
            <ExtraRadioButton v-bind="optionArgs" label="Постамат" value="locker"
              caption="Из ячейки самообслуживания" @update:model-value="updateModel" />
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
