import ExtraProgressSpinner from './ExtraProgressSpinner.vue';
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
  return `<ExtraProgressSpinner${
    attributes.length ? ' ' + attributes.join(' ') : ''
  } />`;
};

const argTypes = {
  size: {
    control: 'select',
    options: ['sm', 'md', 'lg', 'xl'],
    description: 'Размер спиннера (переключает соответствующие CSS-классы)',
  },
  fill: {
    control: 'select',
    options: ['primary', 'white'],
    description: 'Цвет линии спиннера',
  },
};

export default {
  title: 'Extra/ExtraProgressSpinner',
  id: 'prime-blocks-extraprogressspinner',
  component: ExtraProgressSpinner,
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
export const Sizes = { args: storyArgs.Sizes };
export const Animation = { args: storyArgs.Animation };
