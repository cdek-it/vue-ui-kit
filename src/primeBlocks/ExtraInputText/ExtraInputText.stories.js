import { reactive } from 'vue';
import { createElement, Fragment } from 'react';
import {
  Canvas,
  Controls,
  Description,
  Title,
} from '@storybook/addon-docs/blocks';
import { useArgs } from 'storybook/preview-api';
import ExtraInputText from './ExtraInputText.vue';
import { extraInputTextSpec, extraInputTextStoryArgs } from './spec';
import { buildStoryParameters } from '../storybook/storyMeta';

function renderSource(_, { args }) {
  const attributes = Object.keys(meta.argTypes).flatMap((name) => {
    const value = args[name];
    if (name === 'onValueChange' || value == null) {
      return [];
    }

    const attribute = name.replace(
      /[A-Z]/g,
      (letter) => `-${letter.toLowerCase()}`
    );
    if (value === true) {
      return [attribute];
    }
    if (value === false) {
      return name === 'clearable' || name === 'showCaptionIcon'
        ? [`:${attribute}="false"`]
        : [];
    }

    const escaped = value
      .replaceAll('&', '&amp;')
      .replaceAll('"', '&quot;')
      .replaceAll('<', '&lt;');
    return [`${attribute}="${escaped}"`];
  });
  return `<ExtraInputText${
    attributes.length ? ' ' + attributes.join(' ') : ''
  } />`;
}

function renderDocs() {
  const examples = [
    ['Disabled', Disabled],
    ['Readonly', Readonly],
    ['Invalid', Invalid],
    ['Invalid + focus', InvalidFocus],
    ['Caption severity', CaptionSeverity],
    ['Caption icon', CaptionIcon],
    ['Caption icon hidden', CaptionIconHidden],
    ['FloatLabel', FloatLabel],
    ['FloatLabel + Invalid', FloatLabelInvalid],
    ['Sizes', Sizes],
  ];
  return createElement(
    Fragment,
    null,
    createElement(Title),
    createElement(Description, { of: 'meta' }),
    createElement(Description, { of: Default }),
    createElement(Canvas, { of: Default }),
    createElement(Controls, { of: Default }),
    ...examples.map(([name, story]) =>
      createElement(
        Fragment,
        { key: name },
        createElement('h2', null, name),
        createElement(Description, { of: story }),
        createElement(Canvas, { of: story })
      )
    )
  );
}

const parameters = buildStoryParameters(extraInputTextSpec);
const meta = {
  title: 'Extra/ExtraInputText',
  id: 'prime-blocks-extrainputtext',
  component: ExtraInputText,
  tags: ['autodocs'],
  args: extraInputTextStoryArgs.Default,
  parameters: {
    ...parameters,
    docs: {
      ...parameters.docs,
      page: renderDocs,
      source: { type: 'dynamic', language: 'html', transform: renderSource },
    },
  },
  render: (args, { id }) => {
    const [, updateArgs] = useArgs();
    return {
      components: { ExtraInputText },
      setup: () => ({
        args,
        id,
        updateValue: (modelValue) => updateArgs({ modelValue }),
      }),
      template:
        '<ExtraInputText v-bind="args" :id="id" @update:model-value="updateValue" />',
    };
  },
  argTypes: {
    modelValue: { control: 'text', description: 'Значение поля.' },
    type: {
      control: 'select',
      options: ['text', 'password'],
      type: { name: 'enum', value: ['text', 'password'] },
      description: 'Тип текстового поля.',
    },
    onValueChange: { action: 'value-change', table: { category: 'Events' } },
    size: {
      control: 'select',
      options: ['sm', 'base', 'lg', 'xlg'],
      type: { name: 'enum', value: ['sm', 'base', 'lg', 'xlg'] },
      description: 'Размер поля по дизайн-спеке.',
      table: {
        category: 'Props',
        type: { summary: "'sm' | 'base' | 'lg' | 'xlg'" },
      },
    },
    clearable: {
      control: 'boolean',
      description: 'Показывает иконку очистки при наличии значения',
      table: {
        category: 'Props',
        defaultValue: { summary: 'true' },
        type: { summary: 'boolean' },
      },
    },
    invalid: {
      control: 'boolean',
      description: 'Невалидное состояние',
      table: {
        category: 'Props',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' },
      },
    },
    disabled: {
      control: 'boolean',
      description: 'Отключает взаимодействие',
      table: {
        category: 'Props',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' },
      },
    },
    readonly: {
      control: 'boolean',
      description: 'Только для чтения',
      table: {
        category: 'Props',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' },
      },
    },
    placeholder: {
      control: 'text',
      description: 'Подсказка при пустом поле',
      table: {
        category: 'Props',
        type: { summary: 'string' },
      },
    },
    labelPosition: {
      control: 'select',
      options: ['default', 'float', 'left'],
      type: { name: 'enum', value: ['default', 'float', 'left'] },
      description: 'Положение лейбла по спецификации',
      table: {
        category: 'Props',
        defaultValue: { summary: 'default' },
        type: { summary: "'default' | 'float' | 'left'" },
      },
    },
    label: {
      control: 'text',
      description: 'Текст названия поля',
      table: {
        category: 'Props',
        type: { summary: 'string' },
      },
    },
    required: {
      control: 'boolean',
      description: 'Показывает маркер обязательного поля `*` рядом с меткой',
      table: {
        category: 'Props',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' },
      },
    },
    caption: {
      control: 'text',
      description: 'Текст пояснения под полем',
      table: {
        category: 'Props',
        type: { summary: 'string' },
      },
    },
    captionSeverity: {
      control: 'select',
      options: ['base', 'success', 'warning', 'danger', 'info'],
      type: {
        name: 'enum',
        value: ['base', 'success', 'warning', 'danger', 'info'],
      },
      description: 'Тип пояснения под полем',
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
    info: {
      control: 'text',
      description: 'Дополнительная информация в tooltip иконки',
      table: {
        category: 'Props',
        type: { summary: 'string' },
      },
    },
    fluid: {
      control: 'boolean',
      description: 'Растягивает поле на всю ширину контейнера',
      table: {
        category: 'Props',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' },
      },
    },
  },
};

export default meta;

function describeStory(description) {
  return { docs: { description: { story: description } } };
}

export const Default = {
  args: extraInputTextStoryArgs.Default,
  parameters: describeStory(
    'Базовый пример компонента. Используйте Controls для интерактивного изменения пропсов.'
  ),
};
export const Disabled = {
  args: extraInputTextStoryArgs.Disabled,
  parameters: describeStory('Отключённое состояние.'),
};
export const Readonly = {
  args: extraInputTextStoryArgs.Readonly,
  parameters: describeStory(
    'Режим только для чтения — поле отображает значение, но недоступно для редактирования.'
  ),
};
export const Invalid = {
  args: extraInputTextStoryArgs.Invalid,
  parameters: describeStory('Невалидное состояние.'),
};
export const FloatLabel = {
  name: 'FloatLabel',
  args: extraInputTextStoryArgs.FloatLabel,
  parameters:
    describeStory(`Сценарий \`label-position="float"\` — лейбл расположен внутри поля.

Можно также использовать \`FloatLabel\` и \`ExtraInputText\` напрямую:

\`\`\`vue
<FloatLabel variant="in">
  <ExtraInputText id="name" v-model="value" variant="filled" />
  <label for="name">Имя<span class="text-red-500">*</span></label>
</FloatLabel>
\`\`\``),
};
export const FloatLabelInvalid = {
  name: 'FloatLabel + Invalid',
  args: extraInputTextStoryArgs.FloatLabelInvalid,
  parameters: describeStory(
    'Сценарий `label-position="float"` с невалидным состоянием.'
  ),
};

export const CaptionSeverity = {
  name: 'Caption severity',
  render: () => ({
    components: { ExtraInputText },
    setup: () => ({
      variants: ['base', 'info', 'success', 'warning', 'danger'],
    }),
    template: `
      <div style="display: grid; gap: 1rem">
        <ExtraInputText v-for="variant in variants" :key="variant"
          label="Label" caption="Caption" :caption-severity="variant" />
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story:
          'Типы пояснения: base, info, success, warning, danger. showCaptionIcon управляет иконкой; invalid принудительно использует danger.',
      },
      source: {
        code: `<template>
  <div style="display: grid; gap: 1rem">
    <ExtraInputText label="Label" caption="Caption" caption-severity="base" />
    <ExtraInputText label="Label" caption="Caption" caption-severity="info" />
    <ExtraInputText label="Label" caption="Caption" caption-severity="success" />
    <ExtraInputText label="Label" caption="Caption" caption-severity="warning" />
    <ExtraInputText label="Label" caption="Caption" caption-severity="danger" />
  </div>
</template>`,
      },
    },
  },
};

export const CaptionIcon = {
  name: 'Caption icon',
  render: () => ({
    components: { ExtraInputText },
    template: `
      <ExtraInputText label="Label" caption="Caption" caption-severity="info">
        <template #captionIcon>
          <span class="ti ti-star" aria-hidden="true" />
        </template>
      </ExtraInputText>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story:
          'Кастомная иконка через #captionIcon; текст берётся из caption, цвет — из captionSeverity.',
      },
      source: {
        code: `<template>
  <ExtraInputText label="Label" caption="Caption" caption-severity="info">
    <template #captionIcon>
      <span class="ti ti-star" aria-hidden="true" />
    </template>
  </ExtraInputText>
</template>`,
      },
    },
  },
};

export const CaptionIconHidden = {
  name: 'Caption icon hidden',
  args: { showCaptionIcon: false },
  parameters: describeStory(
    'showCaptionIcon=false скрывает и штатную, и кастомную иконку.'
  ),
};

export const InvalidFocus = {
  name: 'Invalid + focus',
  args: extraInputTextStoryArgs.Invalid,
  play: async ({ canvasElement }) => {
    canvasElement.querySelector('input')?.focus();
  },
  parameters: describeStory(
    'Invalid при фокусе: danger-кольцо и caption остаются видимыми.'
  ),
};

const sizes = ['sm', 'base', 'lg', 'xlg'];

export const Sizes = {
  args: extraInputTextStoryArgs.Sizes,
  argTypes: { size: { control: false } },
  render: (args, { id }) => ({
    components: { ExtraInputText },
    setup: () => ({ args, id, sizes, values: reactive({}) }),
    template: `
      <dl style="display: grid; grid-template-columns: max-content minmax(0, 1fr);
        align-items: start; row-gap: var(--p-dimension-space-700); column-gap: var(--p-dimension-space-400); margin: 0">
        <template v-for="size in sizes" :key="size">
          <dt><code>{{ size }}</code></dt>
          <dd style="margin: 0">
            <ExtraInputText
              v-bind="args"
              :id="id + '-' + size"
              :size="size"
              :model-value="values[size] ?? args.modelValue"
              @update:model-value="values[size] = $event"
            />
          </dd>
        </template>
      </dl>`,
  }),
  parameters: {
    docs: {
      description: {
        story:
          'Четыре размера рядом. Значение каждого поля меняется независимо.',
      },
      source: {
        transform: (code, context) =>
          sizes
            .map((size) =>
              renderSource(code, {
                ...context,
                args: { ...context.args, size },
              })
            )
            .join('\n'),
      },
    },
  },
};
