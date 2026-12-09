import ExtraTag from './ExtraTag.vue';
import { spec, storyArgs } from './spec';

const escapeAttribute = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;');

const renderSource = (_, { args }) => {
  const attributes = Object.keys(argTypes)
    .filter((name) => args[name] != null && args[name] !== false)
    .map((name) =>
      args[name] === true ? name : `${name}="${escapeAttribute(args[name])}"`
    );
  return `<ExtraTag${attributes.length ? ' ' + attributes.join(' ') : ''} />`;
};

const argTypes = {
  value: { control: 'text', description: 'Текст тега.' },
  severity: {
    control: 'select',
    options: ['primary', 'secondary', 'info', 'success', 'warning', 'danger'],
    description: 'Вариант важности (цвета) тега.',
  },
  rounded: { control: 'boolean', description: 'Скругленный вариант тега.' },
  icon: { control: 'text', description: 'Иконка тега.' },
};

export default {
  title: 'Extra/ExtraTag',
  id: 'prime-blocks-extratag',
  component: ExtraTag,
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

export const Default = { args: storyArgs.Default };
export const Severity = { args: storyArgs.Severity };
export const Icon = { args: storyArgs.Icon };
export const Rounded = { args: storyArgs.Rounded };
