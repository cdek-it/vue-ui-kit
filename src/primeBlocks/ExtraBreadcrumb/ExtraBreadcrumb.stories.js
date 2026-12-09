import { IconCircleCheck, IconHome } from '@tabler/icons-vue';
import { ref } from 'vue';
import ExtraBreadcrumb from './ExtraBreadcrumb.vue';

const trail = [
  { label: 'Каталог', url: '/catalog' },
  { label: 'Электроника', url: '/catalog/electronics' },
  { label: 'Ноутбуки' },
];

const home = { label: 'Главная', url: '/' };
const importSource = 'import { ExtraBreadcrumb } from "@cdek-it/vue-ui-kit";';

function example(template, { custom = false, setup } = {}) {
  return {
    render: (args) => ({
      components: { ExtraBreadcrumb, IconCircleCheck, IconHome },
      setup: () => ({ args, ...setup?.() }),
      template,
    }),
    parameters: {
      docs: {
        source: {
          type: 'dynamic',
          transform: (_, { args }) => {
            const props = ['model', 'home']
              .filter((name) => args[name] != null)
              .map(
                (name) =>
                  ` :${name}='${JSON.stringify(args[name]).replaceAll(
                    "'",
                    '&#39;'
                  )}'`
              )
              .join('');
            const imports = custom
              ? `${importSource}\nimport { IconCircleCheck, IconHome } from "@tabler/icons-vue";`
              : importSource;
            if (setup) {
              return `<script setup>\n${importSource}\nimport { RouterLink } from "vue-router";\n</script>\n\n<ExtraBreadcrumb${props}>\n  <template #item="{ item, label, props }">\n    <RouterLink v-if="item.url" v-bind="props.action" :to="item.url">{{ label }}</RouterLink>\n    <span v-else v-bind="props.action" aria-current="page">{{ label }}</span>\n  </template>\n</ExtraBreadcrumb>`;
            }
            return `<script setup>\n${imports}\n</script>\n\n${template.replace(
              ' v-bind="args"',
              props
            )}`;
          },
        },
      },
    },
  };
}

export default {
  title: 'Extra/ExtraBreadcrumb',
  id: 'prime-blocks-extrabreadcrumb',
  component: ExtraBreadcrumb,
  tags: ['autodocs'],
  args: { model: trail },
  argTypes: {
    model: {
      control: 'object',
      description: 'Пункты пути. Последний видимый пункт — текущая страница.',
    },
    home: { control: 'object', description: 'Необязательный корневой пункт.' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Навигация по уровням страницы. Слоты `item`, `itemicon` и `separator` позволяют заменить оформление. Для Vue Router используйте `RouterLink` в слоте `item`.\n\n`import { ExtraBreadcrumb } from "@cdek-it/vue-ui-kit"`.',
      },
    },
  },
};

export const Default = example('<ExtraBreadcrumb v-bind="args" />');

export const Template = example(
  `<ExtraBreadcrumb v-bind="args">
  <template #itemicon><IconCircleCheck class="p-breadcrumb-item-icon" aria-hidden="true" /></template>
</ExtraBreadcrumb>`,
  { custom: true }
);

export const Home = {
  ...example(
    `<ExtraBreadcrumb v-bind="args">
  <template #itemicon="{ item }">
    <IconHome v-if="item.url === '/'" class="p-breadcrumb-item-icon" aria-hidden="true" />
  </template>
</ExtraBreadcrumb>`,
    { custom: true }
  ),
  args: { home },
};

export const Router = example(
  `<ExtraBreadcrumb v-bind="args">
  <template #item="{ item, label, props }">
    <a v-if="item.url" v-bind="props.action" :href="item.url"
      @click.prevent="goTo(item.url)">{{ label }}</a>
    <span v-else v-bind="props.action" aria-current="page">{{ label }}</span>
  </template>
</ExtraBreadcrumb>
<p aria-live="polite">{{ route }}</p>`,
  {
    setup: () => {
      const route = ref('/catalog/electronics/laptops');
      return { route, goTo: (path) => (route.value = path) };
    },
  }
);
