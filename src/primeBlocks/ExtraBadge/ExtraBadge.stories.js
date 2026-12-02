import ExtraBadge from './ExtraBadge.vue';
import { badgeStoryArgs, extraBadgeSpec } from './spec';

const defaultArgs = {
  value: '8',
  severity: 'primary',
  size: 'base',
  dot: false,
};
const escapeAttribute = (value) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;');

const renderSource = (_, { args }) => {
  const attrs = [
    !args.dot && args.value != null && `value="${escapeAttribute(args.value)}"`,
    args.severity !== 'primary' && `severity="${args.severity}"`,
    args.size !== 'base' && `size="${args.size}"`,
    args.dot && 'dot',
  ].filter(Boolean);

  return attrs.length ? `<ExtraBadge ${attrs.join(' ')} />` : '<ExtraBadge />';
};

export default {
  title: 'Prime Blocks/ExtraBadge',
  component: ExtraBadge,
  tags: ['autodocs'],
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: extraBadgeSpec.description,
      },
      source: { type: 'dynamic', transform: renderSource },
    },
    designToken: { disable: false },
    designTokens: { prefix: extraBadgeSpec.designTokensPrefix },
  },
  argTypes: {
    value: { control: 'text', description: 'Текст внутри бейджа' },
    severity: {
      control: 'select',
      options: ['primary', 'info', 'success', 'warning', 'danger'],
      description: 'Вариант бейджа',
    },
    size: {
      control: 'select',
      options: ['base', 'large', 'xlarge'],
      description: 'Размер бейджа',
    },
    dot: { control: 'boolean', description: 'Режим точки без значения' },
  },
};

export const Default = { args: badgeStoryArgs.default };

export const Sizes = {
  args: badgeStoryArgs.sizes,
  parameters: {
    docs: {
      description: { story: 'Доступные размеры бейджа: base, large и xlarge.' },
    },
  },
};

export const Severity = {
  args: badgeStoryArgs.severity,
  parameters: {
    docs: {
      description: {
        story: 'Цветовые варианты бейджа для обозначения различных состояний.',
      },
    },
  },
};

export const Dot = {
  args: badgeStoryArgs.dot,
  parameters: {
    docs: {
      description: { story: 'Бейдж без значения отображается в виде точки.' },
    },
  },
};
