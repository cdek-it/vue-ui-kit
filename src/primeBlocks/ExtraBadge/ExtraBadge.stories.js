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
  title: 'Extra/ExtraBadge',
  id: 'prime-blocks-extrabadge',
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
  render: () => ({
    components: { ExtraBadge },
    template: `
      <div style="display: flex; align-items: center; gap: 0.5rem">
        <ExtraBadge value="Badge" />
        <ExtraBadge value="Badge" size="large" />
        <ExtraBadge value="Badge" size="xlarge" />
      </div>
    `,
  }),
  parameters: {
    controls: { disable: true },
    docs: {
      description: { story: 'Доступные размеры бейджа: base, large и xlarge.' },
      source: {
        code: `<template>
  <div style="display: flex; align-items: center; gap: 0.5rem">
    <ExtraBadge value="Badge" />
    <ExtraBadge value="Badge" size="large" />
    <ExtraBadge value="Badge" size="xlarge" />
  </div>
</template>`,
      },
    },
  },
};

export const Severity = {
  render: () => ({
    components: { ExtraBadge },
    template: `
      <div style="display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap">
        <ExtraBadge value="Badge" />
        <ExtraBadge value="Badge" severity="info" />
        <ExtraBadge value="Badge" severity="success" />
        <ExtraBadge value="Badge" severity="warning" />
        <ExtraBadge value="Badge" severity="danger" />
      </div>
    `,
  }),
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story: 'Цветовые варианты бейджа для обозначения различных состояний.',
      },
      source: {
        code: `<template>
  <div style="display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap">
    <ExtraBadge value="Badge" />
    <ExtraBadge value="Badge" severity="info" />
    <ExtraBadge value="Badge" severity="success" />
    <ExtraBadge value="Badge" severity="warning" />
    <ExtraBadge value="Badge" severity="danger" />
  </div>
</template>`,
      },
    },
  },
};

export const Dot = {
  render: () => ({
    components: { ExtraBadge },
    template: `
      <div style="display: flex; align-items: center; gap: 0.5rem">
        <ExtraBadge dot severity="danger" />
        <ExtraBadge dot severity="danger" size="large" />
        <ExtraBadge dot severity="danger" size="xlarge" />
      </div>
    `,
  }),
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          'Бейдж без значения отображается в виде точки. Доступны размеры base, large и xlarge.',
      },
      source: {
        code: `<template>
  <div style="display: flex; align-items: center; gap: 0.5rem">
    <ExtraBadge dot severity="danger" />
    <ExtraBadge dot severity="danger" size="large" />
    <ExtraBadge dot severity="danger" size="xlarge" />
  </div>
</template>`,
      },
    },
  },
};
