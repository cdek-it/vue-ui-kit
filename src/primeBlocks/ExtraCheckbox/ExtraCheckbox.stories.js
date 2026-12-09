import { useArgs } from 'storybook/preview-api';
import ExtraCheckbox from './ExtraCheckbox.vue';
import { description, storyArgs } from './spec';

const argTypes = {
  modelValue: { control: 'boolean', description: 'Значение чекбокса' },
  label: { control: 'text', description: 'Текст названия поля.' },
  labelPosition: { control: 'inline-radio', options: ['right', 'left'] },
  caption: { control: 'text', description: 'Пояснение под подписью.' },
  required: { control: 'boolean', description: 'Обязательное поле.' },
  disabled: {
    control: 'boolean',
    description: 'Отключает возможность взаимодействия',
  },
  invalid: {
    control: 'boolean',
    description: 'Подсвечивает поле как невалидное',
  },
  indeterminate: {
    control: 'boolean',
    description: 'Устанавливает неопределенное состояние',
  },
  value: { control: 'text', description: 'Значение опции в группе.' },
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
  return `<ExtraCheckbox${
    attributes.length ? ' ' + attributes.join(' ') : ''
  } />`;
}

export default {
  title: 'Extra/ExtraCheckbox',
  id: 'prime-blocks-extracheckbox',
  component: ExtraCheckbox,
  tags: ['autodocs'],
  args: storyArgs.Default,
  argTypes,
  render: (args) => {
    const [, updateArgs] = useArgs();
    return {
      components: { ExtraCheckbox },
      setup: () => ({
        args,
        listeners: {
          'onUpdate:modelValue': (modelValue) => updateArgs({ modelValue }),
          'onUpdate:indeterminate': (indeterminate) =>
            updateArgs({ indeterminate }),
        },
      }),
      template: '<ExtraCheckbox v-bind="{ ...args, ...listeners }" />',
    };
  },
  parameters: {
    docs: {
      description: {
        component: `${description}\n\nИмпорт: \`import { ExtraCheckbox } from "@cdek-it/vue-ui-kit"\`.`,
      },
      source: { type: 'dynamic', transform: renderSource },
    },
    designToken: { disable: false },
    designTokens: { prefix: '--p-checkbox' },
  },
};

export const Default = { args: storyArgs.Default };
export const Group = {
  args: storyArgs.Group,
  argTypes: { modelValue: { control: 'object' } },
  // Группа чекбоксов — это несколько <ExtraCheckbox>, связанных одним общим
  // массивом :model-value. Чтобы показать ещё как минимум один инстанс,
  // нужно разместить второй <ExtraCheckbox> с тем же :model-value и своим
  // уникальным value (и label).
  render: (args) => {
    const [, updateArgs] = useArgs();
    return {
      components: { ExtraCheckbox },
      setup: () => ({
        args,
        listeners: {
          'onUpdate:modelValue': (modelValue) => updateArgs({ modelValue }),
        },
      }),
      template: `
        <div style="display: flex; flex-direction: column; gap: var(--p-dimension-space-300);">
          <ExtraCheckbox v-bind="{ ...args, ...listeners }" />
          <ExtraCheckbox
            :model-value="args.modelValue"
            value="Sushi"
            label="Sushi"
            @update:model-value="listeners['onUpdate:modelValue']"
          />
        </div>
      `,
    };
  },
};
export const Indeterminate = { args: storyArgs.Indeterminate };
export const Disabled = { args: storyArgs.Disabled };
export const Invalid = { args: storyArgs.Invalid };
