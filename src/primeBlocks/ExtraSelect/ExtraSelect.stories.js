import { createElement, Fragment } from 'react';
import {
  Controls,
  Description,
  Primary,
  Stories,
  Title,
} from '@storybook/addon-docs/blocks';
import { IftaLabel } from 'primevue';
import { ref, watch } from 'vue';
import { useArgs } from 'storybook/preview-api';
import ExtraSelect from './ExtraSelect.vue';
import { basicSelectArgs, selectSpec } from './spec';
import { buildStoryParameters } from '../storybook/storyMeta';

const argTypes = {
  modelValue: { control: 'object', description: 'Выбранное значение.' },
  options: { control: 'object', description: 'Список вариантов или групп.' },
  optionLabel: { control: 'text', description: 'Поле с отображаемым текстом.' },
  optionValue: { control: 'text' },
  optionDisabled: { control: 'text' },
  group: { control: 'boolean' },
  floatLabel: { control: 'boolean' },
  showFilter: { control: 'boolean' },
  editable: { control: 'boolean' },
  emptyMessage: { control: 'text' },
  emptyFilterMessage: { control: 'text' },
  inputId: { control: 'text' },
  appendTo: { control: 'text' },
  checkmarkIcon: { control: 'text' },
  ariaLabel: { control: 'text' },
  ariaLabelledBy: { control: 'text' },
  autofocus: { control: 'boolean' },
  tabindex: { control: 'number' },
  label: { control: 'text', description: 'Подпись поля.' },
  labelPosition: {
    control: 'select',
    options: ['top', 'left'],
    type: { name: 'enum', value: ['top', 'left'] },
  },
  placeholder: { control: 'text', description: 'Текст пустого поля.' },
  caption: { control: 'text', description: 'Пояснение под полем.' },
  severityCaption: {
    control: 'select',
    options: ['base', 'success', 'warning', 'danger', 'info'],
    type: {
      name: 'enum',
      value: ['base', 'success', 'warning', 'danger', 'info'],
    },
    description: 'Тип пояснения под полем.',
  },
  showCaptionIcon: {
    control: 'boolean',
    description: 'Показывать иконку в пояснении.',
  },
  info: { control: 'text', description: 'Текст подсказки у метки.' },
  size: {
    control: 'select',
    options: ['small', 'base', 'large', 'xlarge'],
    type: { name: 'enum', value: ['small', 'base', 'large', 'xlarge'] },
  },
  variant: {
    control: 'select',
    options: ['outlined', 'filled'],
    type: { name: 'enum', value: ['outlined', 'filled'] },
  },
  clearable: { control: 'boolean', description: 'Кнопка очистки выбора.' },
  showCheckbox: { control: 'boolean', description: 'Отметка выбранной опции.' },
  disabled: { control: 'boolean' },
  readonly: { control: 'boolean' },
  invalid: { control: 'boolean' },
  required: { control: 'boolean' },
  loading: { control: 'boolean' },
  fluid: { control: 'boolean' },
  onChange: { action: 'change', table: { category: 'Events' } },
  onShow: { action: 'show', table: { category: 'Events' } },
  onHide: { action: 'hide', table: { category: 'Events' } },
  onClear: { action: 'clear', table: { category: 'Events' } },
  onFilter: { action: 'filter', table: { category: 'Events' } },
  onFocus: { action: 'focus', table: { category: 'Events' } },
  onBlur: { action: 'blur', table: { category: 'Events' } },
};

const controlProps = Object.keys(argTypes).filter(
  (key) => argTypes[key].table?.category !== 'Events'
);
const sizes = ['small', 'base', 'large', 'xlarge'];

function escape(text) {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;');
}

function renderSource(_, { args, id, parameters }) {
  if (parameters?.selectSizes) {
    return sizes
      .map((size) => renderSource('', { args: { ...args, size }, id }))
      .join('\n\n');
  }
  const values = controlProps.flatMap((name) => {
    const value = args[name];
    const isBooleanProp = argTypes[name].control === 'boolean';
    if (
      value == null ||
      (value === false && isBooleanProp && name !== 'showCheckbox')
    ) {
      return [];
    }
    const attr = name.replace(/[A-Z]/g, (char) => `-${char.toLowerCase()}`);
    if (value === true && isBooleanProp) {
      return [attr];
    }
    if (typeof value === 'string') {
      return [`${attr}="${escape(value)}"`];
    }
    return [`:${attr}="${escape(JSON.stringify(value))}"`];
  });
  const ifta = parameters?.selectIftaLabel;
  if (ifta) {
    values.push(`id="${id}"`, `aria-labelledby="${id}-label"`);
  }
  const input = `<ExtraSelect${values.length ? ` ${values.join(' ')}` : ''} />`;
  return ifta
    ? `<IftaLabel>\n  ${input}\n  <label id="${id}-label" for="${id}">Label</label>\n</IftaLabel>`
    : input;
}

function renderSelect(args, { id, parameters }) {
  const [, updateArgs] = useArgs();
  const ifta = parameters.selectIftaLabel;
  const form = parameters.selectForm;
  const input = `<ExtraSelect
    v-bind="args"
    :model-value="value"
    :invalid="form && submitted ? value == null : args.invalid"
    :caption="form && submitted && value == null ? 'Выберите город.' : args.caption"
    :id="id"
    :aria-labelledby="ifta ? id + '-label' : args.ariaLabelledBy"
    @update:model-value="updateValue"
  />`;
  return {
    components: { ExtraSelect, IftaLabel },
    setup() {
      const submitted = ref(false);
      const value = ref(args.modelValue);
      watch(
        () => args.modelValue,
        (modelValue) => {
          value.value = modelValue;
        }
      );
      return {
        args,
        id,
        ifta,
        form,
        submitted,
        value,
        submit() {
          submitted.value = true;
          updateArgs({ invalid: value.value == null });
        },
        updateValue(modelValue) {
          value.value = modelValue;
          updateArgs({
            modelValue,
            ...(submitted.value ? { invalid: modelValue == null } : {}),
          });
        },
      };
    },
    template: ifta
      ? `<IftaLabel>${input}<label :id="id + '-label'" :for="id">Label</label></IftaLabel>`
      : form
      ? `<form @submit.prevent="submit">${input}<div><button type="submit">Проверить</button></div></form>`
      : input,
  };
}

function renderDocs() {
  return createElement(
    Fragment,
    null,
    createElement(Title),
    createElement(Description, { of: 'meta' }),
    createElement(Primary),
    createElement(Controls, { of: Basic }),
    createElement(Stories, { includePrimary: false })
  );
}

const parameters = buildStoryParameters(selectSpec);

export default {
  title: 'Extra/ExtraSelect',
  id: 'prime-blocks-extraselect',
  component: ExtraSelect,
  tags: ['autodocs'],
  args: basicSelectArgs,
  argTypes,
  render: renderSelect,
  parameters: {
    ...parameters,
    docs: {
      ...parameters.docs,
      page: renderDocs,
      source: { type: 'dynamic', language: 'html', transform: renderSource },
    },
  },
};

export const Basic = {};
export const Forms = {
  args: { label: 'Город', required: true },
  parameters: { selectForm: true },
};
const longOption = {
  name: 'Санкт-Петербург, Васильевский остров',
  code: 'spb-vo',
};
export const AutoResize = {
  name: 'Long value (ellipsis)',
  args: {
    label: 'Город',
    options: [...basicSelectArgs.options, longOption],
    modelValue: longOption,
  },
  parameters: {
    docs: {
      description: {
        story:
          'Длинное значение обрезается многоточием в пределах ширины поля; полное значение доступно при фокусе и в открытом списке.',
      },
    },
  },
};
export const FloatLabel = {
  args: { floatLabel: true, info: 'Выберите город' },
};
export const Ifta = {
  name: 'Ifta Label',
  args: { label: '', modelValue: basicSelectArgs.options[0], fluid: true },
  parameters: { selectIftaLabel: true },
};
export const Sizes = {
  render: (args) => ({
    components: { ExtraSelect },
    setup() {
      const values = ref(
        Object.fromEntries(sizes.map((size) => [size, args.modelValue]))
      );
      return { args, sizes, values };
    },
    template: `
      <div style="display: flex; flex-direction: column; gap: 24px;">
        <div v-for="size in sizes" :key="size" style="display: grid; grid-template-columns: 4rem minmax(0, 1fr); place-items: start; gap: 16px;">
          <code aria-hidden="true">{{ size }}</code>
          <ExtraSelect v-bind="args" v-model="values[size]" :size="size"
            :aria-label="[args.label, size].filter(Boolean).join(' ')" />
        </div>
      </div>
    `,
  }),
  parameters: { selectSizes: true, controls: { disable: true } },
};
export const Fluid = { args: { fluid: true } };
export const Filled = {
  args: { variant: 'filled', modelValue: basicSelectArgs.options[0] },
};
export const Disabled = {
  args: { disabled: true, modelValue: basicSelectArgs.options[0] },
};
export const Readonly = {
  args: { readonly: true, modelValue: basicSelectArgs.options[0] },
};
export const Invalid = { args: { invalid: true } };
export const Loading = { args: { loading: true } };
export const Accessibility = {
  args: { label: 'Город', required: true, caption: 'Выберите один город.' },
  parameters: {
    docs: {
      description: {
        story:
          'Tab переводит фокус на поле. Стрелки перемещают активную опцию, Enter выбирает её, Escape закрывает список.',
      },
    },
  },
};
export const Grouped = {
  args: {
    group: true,
    showCheckbox: true,
    options: [
      { name: 'Запад', options: [basicSelectArgs.options[1]] },
      {
        name: 'Сибирь',
        options: [basicSelectArgs.options[0], basicSelectArgs.options[2]],
      },
    ],
    modelValue: basicSelectArgs.options[0],
  },
};

export const Filter = { args: { showFilter: true, optionValue: 'code' } };
export const Editable = { args: { editable: true, optionValue: 'code' } };

export const CaptionSeverity = {
  name: 'Caption severity',
  render: () => ({
    components: { ExtraSelect },
    setup: () => ({
      variants: ['base', 'info', 'success', 'warning', 'danger'],
      options: basicSelectArgs.options,
    }),
    template: `
      <div style="display: grid; gap: 1rem">
        <ExtraSelect v-for="variant in variants" :key="variant"
          label="Label" caption="Caption" :severity-caption="variant"
          :options="options" />
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story:
          'Типы пояснения: base, info, success, warning, danger. showCaptionIcon управляет иконкой.',
      },
      source: {
        code: `<template>
  <div style="display: grid; gap: 1rem">
    <ExtraSelect label="Label" caption="Caption" severity-caption="base" :options="options" />
    <ExtraSelect label="Label" caption="Caption" severity-caption="info" :options="options" />
    <ExtraSelect label="Label" caption="Caption" severity-caption="success" :options="options" />
    <ExtraSelect label="Label" caption="Caption" severity-caption="warning" :options="options" />
    <ExtraSelect label="Label" caption="Caption" severity-caption="danger" :options="options" />
  </div>
</template>`,
      },
    },
  },
};
