import { useArgs } from 'storybook/preview-api';
import ExtraToggleSwitch from './ExtraToggleSwitch.vue';
import { description, storyArgs } from './spec';

const argTypes = {
  modelValue: { control: 'boolean', description: 'Состояние переключателя' },
  label: { control: 'text', description: 'Текст названия поля.' },
  labelPosition: { control: 'inline-radio', options: ['default', 'left'] },
  caption: { control: 'text', description: 'Пояснение под подписью.' },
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
      (name) => name !== 'change' && args[name] != null && args[name] !== false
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
      return value === true ? attribute : `${attribute}="${escape(value)}"`;
    });
  return `<ExtraToggleSwitch${
    attributes.length ? ' ' + attributes.join(' ') : ''
  } />`;
}

export default {
  title: 'Prime Blocks/ExtraToggleSwitch',
  component: ExtraToggleSwitch,
  tags: ['autodocs'],
  args: storyArgs.Default,
  argTypes,
  render: (args) => {
    const [, updateArgs] = useArgs();
    return {
      components: { ExtraToggleSwitch },
      setup: () => ({
        args,
        listeners: {
          'onUpdate:modelValue': (modelValue) => updateArgs({ modelValue }),
        },
      }),
      template: '<ExtraToggleSwitch v-bind="{ ...args, ...listeners }" />',
    };
  },
  parameters: {
    docs: {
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
