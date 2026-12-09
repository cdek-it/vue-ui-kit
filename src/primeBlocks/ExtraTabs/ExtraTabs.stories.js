import { useArgs } from 'storybook/preview-api';
import { getCurrentInstance, ref } from 'vue';
import { fn } from 'storybook/test';
import ExtraTabs from './ExtraTabs.vue';
import ExtraTabItem from './ExtraTabItem.vue';

const basic = [
  { name: 'Профиль', icon: 'ti ti-user', text: 'Личные данные' },
  { name: 'Настройки', icon: 'ti ti-settings', text: 'Параметры аккаунта' },
  {
    name: 'Уведомления',
    icon: 'ti ti-bell',
    badge: '2',
    text: 'Новые уведомления',
  },
];
const itemMarkup = `<ExtraTabItem v-for="tab in tabs" :key="tab.name" :name="tab.name"
  :icon="tab.icon" :badge="tab.badge" :disabled="tab.disabled">{{ tab.text }}</ExtraTabItem>`;
const tabsMarkup = `<ExtraTabs v-bind="tabsProps" @update:value="selectTab">
  ${itemMarkup}
</ExtraTabs>`;

let previewCount = 0;

function render(tabs = basic, controlled = false) {
  return (args) => {
    const [, updateArgs] = useArgs();
    return {
      components: { ExtraTabs, ExtraTabItem },
      setup() {
        // Autodocs монтирует несколько Vue-приложений в одном документе.
        getCurrentInstance().appContext.config.idPrefix = `extra-tabs-preview-${++previewCount}`;
        const value = ref(tabs[0].name);
        const select = (name) => {
          value.value = name;
          updateArgs({ value: name });
        };
        return { tabs, args, value, select };
      },
      template: `
        <div :style="args.scrollable ? { maxInlineSize: '24rem' } : undefined">
          <button v-if="${controlled}" type="button" @click="select(tabs[1].name)">
            Открыть настройки
          </button>
          <ExtraTabs :scrollable="args.scrollable" :lazy="args.lazy"
            :value="args.value ?? (${controlled} ? value : undefined)" @update:value="select" @value-change="args.onValueChange">
            ${itemMarkup}
          </ExtraTabs>
        </div>`,
    };
  };
}

function example(tabs, controlled = false) {
  return {
    render: render(tabs, controlled),
    parameters: {
      docs: {
        source: {
          type: 'dynamic',
          transform: (_, { args }) => {
            const props = ['scrollable', 'lazy'].filter((name) => args[name]);
            const value = JSON.stringify(args.value ?? tabs[0].name);
            const setup = `<script setup>\nimport { ref } from "vue";\nimport { ExtraTabs, ExtraTabItem } from "@cdek-it/vue-ui-kit";\n\nconst tabs = ${JSON.stringify(
              tabs,
              null,
              2
            )};\nconst value = ref(${value});\n</script>`;
            const markup = tabsMarkup.replace(
              'v-bind="tabsProps" @update:value="selectTab"',
              ['v-model:value="value"', ...props].join(' ')
            );
            const button = controlled
              ? '<button type="button" @click="value = tabs[1].name">Открыть настройки</button>\n'
              : '';
            return `${setup}\n\n<template>\n${button}${markup}\n</template>`;
          },
        },
      },
    },
  };
}

export default {
  title: 'Extra/ExtraTabs',
  id: 'prime-blocks-extratabs',
  component: ExtraTabs,
  subcomponents: { ExtraTabItem },
  tags: ['autodocs'],
  args: { scrollable: false, lazy: false, onValueChange: fn() },
  argTypes: {
    value: { control: 'text', description: 'Имя активной вкладки' },
    scrollable: { control: 'boolean', description: 'Прокрутка вкладок' },
    lazy: {
      control: 'boolean',
      description: 'Монтирование панелей при первом открытии',
    },
    valueChange: { table: { category: 'Events' } },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Вкладки управляются через `v-model:value`. Каждая `ExtraTabItem` задаёт заголовок и содержимое панели. Импорт — `import { ExtraTabs, ExtraTabItem } from "@cdek-it/vue-ui-kit"`.',
      },
    },
  },
};

export const Default = example(basic);
export const Scrollable = {
  ...example([
    ...basic,
    { name: 'История', text: 'История действий' },
    { name: 'Безопасность', text: 'Настройки доступа' },
  ]),
  args: { scrollable: true },
};
export const Disabled = example(
  basic.map((tab, index) => ({ ...tab, disabled: index === 1 }))
);
export const Controlled = example(basic, true);
