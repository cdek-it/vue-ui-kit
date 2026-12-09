import {
  BasicTemplate,
  MultipleTemplate,
  CustomTemplate,
} from './ExtraPanelMenu.template';
import { ExtraPanelMenu } from '@/primeBlocks';

export default {
  title: 'Extra/ExtraPanelMenu',
  id: 'prime-menu-extrapanelmenu',
  component: ExtraPanelMenu,
  argTypes: {
    showIcons: {
      name: 'Show Icons',
      control: 'boolean',
      description: 'Показывать иконки в пунктах меню',
    },
  },
  args: {
    showIcons: false,
  },
  parameters: {
    docs: {
      description: {
        component:
          'Аккордеон-меню с поддержкой вложенных подменю и раскрытием нескольких панелей. В стандартном шаблоне headericon задаёт иконку корневого заголовка, itemicon — иконки дочерних пунктов и fallback корневых. Пользовательский item полностью заменяет пункт.',
      },
    },
    designTokens: { prefix: '--p-panelmenu' },
  },
};

const baseItemsWithIcons = `[
  {
    label: 'Home',
    icon: 'ti ti-home',
    items: [
      { label: 'Components' },
      { label: 'Blocks' },
      { label: 'UI Kit' },
      { label: 'Templates', items: [{ label: 'Apollo' }, { label: 'Ultima' }] },
    ],
  },
  { label: 'Features', icon: 'ti ti-star' },
  {
    label: 'Projects',
    icon: 'ti ti-folder',
    items: [
      { label: 'Components' },
      { label: 'Blocks' },
      { label: 'UI Kit' },
    ],
  },
  { label: 'Contact', icon: 'ti ti-user', disabled: true },
]`;

export const Basic = {
  render: BasicTemplate,
  parameters: {
    docs: {
      source: {
        language: 'html',
        code: `
<template>
  <ExtraPanelMenu :model="items" />
</template>

<script setup>
import { ref } from 'vue';
import { ExtraPanelMenu } from '@cdek-it/vue-ui-kit';

const items = ref([
  {
    label: 'Home',
    items: [
      { label: 'Components' },
      { label: 'Blocks' },
      { label: 'UI Kit' },
      { label: 'Templates', items: [{ label: 'Apollo' }, { label: 'Ultima' }] },
    ],
  },
  { label: 'Features' },
  {
    label: 'Projects',
    items: [{ label: 'Components' }, { label: 'Blocks' }, { label: 'UI Kit' }],
  },
  { label: 'Contact', disabled: true },
]);
</script>
        `.trim(),
      },
    },
  },
};

export const Multiple = {
  render: MultipleTemplate,
  parameters: {
    docs: {
      source: {
        language: 'html',
        code: `
<template>
  <ExtraPanelMenu :model="items" multiple />
</template>

<script setup>
import { ref } from 'vue';
import { ExtraPanelMenu } from '@cdek-it/vue-ui-kit';

const items = ref(${baseItemsWithIcons});
</script>
        `.trim(),
      },
    },
  },
};

export const Custom = {
  render: CustomTemplate,
  parameters: {
    docs: {
      source: {
        language: 'html',
        code: `
<template>
  <ExtraPanelMenu :model="items" multiple>
    <template #item="{ item, props, root, active }">
      <ExtraMenuItem
        v-bind="{ ...item, ...props.action }"
        :root="root"
        :expanded="active"
      />
    </template>
  </ExtraPanelMenu>
</template>

<script setup>
import { ref } from 'vue';
import { ExtraPanelMenu, ExtraMenuItem } from '@cdek-it/vue-ui-kit';

const items = ref([
  {
    label: 'Dashboard',
    icon: 'ti ti-layout-dashboard',
    description: 'Главная страница',
    items: [
      { label: 'Analytics', icon: 'ti ti-chart-line', description: 'Аналитика данных' },
      { label: 'Reports', icon: 'ti ti-file-analytics', description: 'Отчёты' },
      { label: 'Statistics', icon: 'ti ti-chart-bar', description: 'Статистика' },
    ],
  },
  {
    label: 'Features',
    icon: 'ti ti-star',
    description: 'Explore features',
    badge: 'New',
  },
  {
    label: 'Files',
    icon: 'ti ti-folder',
    description: 'Файловое хранилище',
    items: [
      { label: 'Documents', icon: 'ti ti-file-text', description: 'Документы' },
      { label: 'Photos', icon: 'ti ti-photo', description: 'Фотографии' },
    ],
  },
  {
    label: 'Settings',
    icon: 'ti ti-settings',
    description: 'Настройки приложения',
    disabled: true,
  },
]);
</script>
        `.trim(),
      },
    },
  },
};

export const IconSlots = {
  render: () => ({
    components: { ExtraPanelMenu },
    setup: () => ({
      model: [
        { key: 'root', label: 'Root header', items: [{ label: 'Child item' }] },
      ],
      expandedKeys: { root: true },
    }),
    template: `
      <ExtraPanelMenu :model="model" :expandedKeys="expandedKeys">
        <template #headericon="{ item }"><span class="ti ti-star" :title="item.label" data-header-icon /></template>
        <template #itemicon="{ item }"><span class="ti ti-box" :title="item.label" data-item-icon /></template>
      </ExtraPanelMenu>
    `,
  }),
};
