import { useArgs } from 'storybook/preview-api';
import { fn } from 'storybook/test';
import { computed, getCurrentInstance, ref, watch } from 'vue';
import ExtraRadioButton from './ExtraRadioButton.vue';

let previewCount = 0;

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
            <ExtraRadioButton v-model="selected" v-bind="optionArgs" :label="args.label" value="courier" />
            <ExtraRadioButton v-model="selected" v-bind="optionArgs" label="Самовывоз" value="pickup"
              caption="Из пункта выдачи" />
            <ExtraRadioButton v-model="selected" v-bind="optionArgs" label="Постамат" value="locker"
              caption="Из ячейки самообслуживания" />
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
