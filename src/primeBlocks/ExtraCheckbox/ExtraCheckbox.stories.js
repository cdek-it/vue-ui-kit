import { ref, watch } from 'vue';
import ExtraCheckbox from './ExtraCheckbox.vue';
import { spec, storyArgs } from './spec';

const escapeAttribute = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;');

/**
 * Show code собирается из текущих args: Controls должны менять snippet,
 * а сниппет — описывать только разметку этого UI (без настройки формы).
 */
const renderSource = (_, { args }) => {
  const attributes = ['v-model="value"'];

  if (args.label) {
    attributes.push(`label="${escapeAttribute(args.label)}"`);
  }
  if (args.caption) {
    attributes.push(`caption="${escapeAttribute(args.caption)}"`);
  }
  for (const flag of [
    'binary',
    'indeterminate',
    'invalid',
    'disabled',
    'readonly',
    'required',
  ]) {
    if (args[flag]) {
      attributes.push(flag);
    }
  }
  for (const [name, bound] of [
    ['value', false],
    ['name', false],
    ['inputId', false],
    ['ariaLabel', false],
    ['trueValue', true],
    ['falseValue', true],
  ]) {
    const value = args[name];
    if (value === undefined || value === null || value === '') {
      continue;
    }
    attributes.push(
      bound
        ? `:${name}="${escapeAttribute(JSON.stringify(value))}"`
        : `${name}="${escapeAttribute(value)}"`
    );
  }
  if (args.tabindex !== undefined && args.tabindex !== null) {
    attributes.push(`:tabindex="${Number(args.tabindex)}"`);
  }

  return `<ExtraCheckbox ${attributes.join(' ')} />`;
};

const Template = (args) => ({
  components: { ExtraCheckbox },
  setup() {
    const modelValue = ref(args.modelValue ?? false);
    watch(
      () => args.modelValue,
      (value) => {
        modelValue.value = value;
      }
    );
    return { args, modelValue };
  },
  template: `
    <ExtraCheckbox
      v-bind="args"
      :model-value="modelValue"
      @update:model-value="modelValue = $event"
    />
  `,
});

const GroupTemplate = (args) => ({
  components: { ExtraCheckbox },
  setup() {
    const selected = ref([...(args.modelValue ?? [])]);
    watch(
      () => args.modelValue,
      (value) => {
        selected.value = [...(value ?? [])];
      }
    );
    const items = [
      { value: 'first', label: 'Label' },
      { value: 'second', label: 'Label' },
      { value: 'third', label: 'Label' },
    ];
    return { selected, items };
  },
  template: `
    <div class="flex flex-col gap-3">
      <ExtraCheckbox
        v-for="item in items"
        :key="item.value"
        v-model="selected"
        :value="item.value"
        :label="item.label"
      />
    </div>
  `,
});

const argTypes = {
  // Описания существующих входов — дословно из origin/main.
  modelValue: {
    control: 'boolean',
    description: 'Значение чекбокса',
    table: { category: 'Props' },
  },
  binary: {
    control: 'boolean',
    description:
      'Используется ли чекбокс как бинарное поле (true/false) или как часть массива',
    table: { category: 'Props' },
  },
  invalid: {
    control: 'boolean',
    description: 'Подсвечивает поле как невалидное',
    table: { category: 'Props' },
  },
  disabled: {
    control: 'boolean',
    description: 'Отключает возможность взаимодействия',
    table: { category: 'Props' },
  },
  indeterminate: {
    control: 'boolean',
    description: 'Устанавливает неопределенное состояние',
    table: { category: 'Props' },
  },
  label: {
    control: 'text',
    description: 'Подпись справа от чекбокса',
    table: { category: 'Props' },
  },
  caption: {
    control: 'text',
    description: 'Пояснение под подписью с иконкой предупреждения',
    table: { category: 'Props' },
  },
  required: {
    control: 'boolean',
    description:
      'Обязательное поле: маркер у подписи и required у нативного input',
    table: { category: 'Props' },
  },
  readonly: {
    control: 'boolean',
    description: 'Только для чтения: значение нельзя изменить',
    table: { category: 'Props' },
  },
  name: {
    control: 'text',
    description: 'Имя поля в форме',
    table: { category: 'Props' },
  },
  inputId: {
    control: 'text',
    description: 'id нативного input; без него генерируется',
    table: { category: 'Props' },
  },
  value: {
    control: 'text',
    description: 'Значение чекбокса в группе',
    table: { category: 'Props' },
  },
  trueValue: {
    control: 'text',
    description: 'Значение отмеченного состояния в binary-режиме',
    table: { category: 'Props' },
  },
  falseValue: {
    control: 'text',
    description: 'Значение неотмеченного состояния в binary-режиме',
    table: { category: 'Props' },
  },
  ariaLabel: {
    control: 'text',
    description: 'Доступное имя, когда видимой подписи нет',
    table: { category: 'Props' },
  },
  tabindex: {
    control: 'number',
    description: 'Порядок перехода по Tab',
    table: { category: 'Props' },
  },
  'onUpdate:modelValue': {
    action: 'update:modelValue',
    description: 'Изменение значения',
    table: { category: 'Events' },
  },
  onUpdateIndeterminate: {
    action: 'update:indeterminate',
    description: 'Изменение неопределённого состояния',
    table: { category: 'Events' },
  },
  onChange: {
    action: 'change',
    description: 'Изменение выбора в нативном input',
    table: { category: 'Events' },
  },
};

export default {
  title: 'Prime Blocks/ExtraCheckbox',
  component: ExtraCheckbox,
  tags: ['autodocs'],
  args: storyArgs.Default,
  parameters: {
    docs: {
      description: { component: spec.description },
      source: { type: 'dynamic', transform: renderSource },
    },
    designToken: { disable: false },
    designTokens: { prefix: spec.designTokensPrefix },
  },
  argTypes,
};

export const Default = {
  render: Template,
  args: storyArgs.Default,
};

export const Checked = {
  render: Template,
  args: storyArgs.Checked,
};

export const Indeterminate = {
  render: Template,
  args: storyArgs.Indeterminate,
};

export const Invalid = {
  render: Template,
  args: storyArgs.Invalid,
};

export const Disabled = {
  render: Template,
  args: storyArgs.Disabled,
};

export const Group = {
  render: GroupTemplate,
  args: storyArgs.Group,
  parameters: {
    docs: {
      source: {
        code: `
<div class="flex flex-col gap-3">
  <ExtraCheckbox v-model="selected" value="first" label="Label" />
  <ExtraCheckbox v-model="selected" value="second" label="Label" />
  <ExtraCheckbox v-model="selected" value="third" label="Label" />
</div>`,
      },
    },
  },
};
