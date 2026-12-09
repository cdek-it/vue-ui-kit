import { IconCircleCheck } from '@tabler/icons-vue';
import ExtraDivider from './ExtraDivider.vue';

const defaults = { layout: 'horizontal', align: 'center', type: 'solid' };

function render(template) {
  return (args) => ({
    components: { ExtraDivider, IconCircleCheck },
    setup: () => ({ args }),
    template,
  });
}

function example(template) {
  return {
    render: render(template),
    parameters: {
      docs: {
        source: {
          type: 'dynamic',
          transform: (_, { args }) => {
            const attributes = Object.keys(defaults)
              .filter((name) => args[name] && args[name] !== defaults[name])
              .map((name) => ` ${name}="${args[name]}"`)
              .join('');
            const imports = [
              'import { ExtraDivider } from "@cdek-it/vue-ui-kit";',
            ];
            if (template.includes('<IconCircleCheck')) {
              imports.push(
                'import { IconCircleCheck } from "@tabler/icons-vue";'
              );
            }
            const markup = template.replace(' v-bind="args"', attributes);
            return `<script setup>\n${imports.join(
              '\n'
            )}\n</script>\n\n<template>\n${markup}\n</template>`;
          },
        },
      },
    },
  };
}

export default {
  title: 'Extra/ExtraDivider',
  id: 'prime-blocks-extradivider',
  component: ExtraDivider,
  tags: ['autodocs'],
  args: defaults,
  argTypes: {
    layout: { control: 'radio', options: ['horizontal', 'vertical'] },
    align: {
      control: 'select',
      options: ['left', 'center', 'right', 'top', 'bottom'],
    },
    type: { control: 'radio', options: ['solid', 'dash'] },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Разделяет контент линией. Слот `content` принимает текст и иконку. Импорт — `import { ExtraDivider } from "@cdek-it/vue-ui-kit"`.',
      },
    },
  },
};

const divider = '<ExtraDivider v-bind="args" />';
const withContent = `<ExtraDivider v-bind="args">
  <template #content><IconCircleCheck aria-hidden="true" /> Подзаголовок</template>
</ExtraDivider>`;

export const Default = example(divider);

export const Content = example(withContent);

export const Vertical = {
  ...example(`<div style="display: flex; align-items: center; min-block-size: var(--p-dimension-size-700)">
  <span>Слева</span>
  <ExtraDivider v-bind="args" style="align-self: stretch" />
  <span>Справа</span>
</div>`),
  args: { layout: 'vertical' },
};

export const Dashed = {
  ...example(divider),
  args: { type: 'dash' },
};

export const VerticalWithContent = {
  ...example(`<div style="display: flex; min-block-size: 8.625rem">
${withContent}
</div>`),
  args: { layout: 'vertical' },
};
