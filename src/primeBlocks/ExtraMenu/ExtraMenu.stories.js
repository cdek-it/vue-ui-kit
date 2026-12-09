import { ref } from 'vue';
import { ExtraButton, ExtraMenu } from '@/primeBlocks';

export default {
  title: 'Extra/ExtraMenu',
  id: 'prime-menu-menu',
  component: ExtraMenu,
  tags: ['autodocs'],
  parameters: {
    designTokens: { prefix: '--p-menu' },
    docs: {
      description: {
        component:
          'Меню действий и навигации. Может отображаться на странице или открываться у триггера.\n\n' +
          '[Макет Menu в Figma](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM?node-id=24043-18237&m=dev)',
      },
    },
  },
  argTypes: {
    items: { description: 'Пункты, группы и разделители' },
    popup: { description: 'Режим всплывающего меню' },
    open: { description: 'Управляемая видимость всплывающего меню' },
    appendTo: { description: 'Контейнер для всплывающего меню' },
    ariaLabel: { description: 'Доступное имя меню' },
    itemEnd: { description: 'Дополнительное содержимое в конце пункта' },
    itemSelect: { description: 'Выбор пункта' },
    show: { description: 'Открытие меню' },
    hide: { description: 'Закрытие меню' },
  },
};

function example(items, template, popup = false) {
  const imports = popup ? 'ExtraButton, ExtraMenu' : 'ExtraMenu';
  const setup = popup
    ? "import { ref } from 'vue';\n\nconst menu = ref();\n"
    : '';
  return {
    render: () => ({
      components: { ExtraButton, ExtraMenu },
      setup: () => ({ items, menu: ref() }),
      template,
    }),
    parameters: {
      docs: {
        source: {
          code: `<script setup>
import { ${imports} } from '@cdek-it/vue-ui-kit';
${setup}
const items = ${JSON.stringify(items, null, 2)};
</script>

<template>
  ${template.trim()}
</template>`,
        },
      },
    },
  };
}

const actions = [
  { label: 'Создать', icon: 'ti ti-file-plus' },
  { label: 'Найти', icon: 'ti ti-search' },
  { separator: true },
  { label: 'Экспортировать', icon: 'ti ti-download' },
];

export const Default = example(
  [
    { label: 'Создать' },
    { label: 'Найти' },
    { separator: true },
    { label: 'Экспортировать' },
  ],
  '<ExtraMenu :items="items" aria-label="Действия с документом" />'
);

export const Grouped = example(
  [
    {
      label: 'Документ',
      items: [
        { label: 'Создать', icon: 'ti ti-file-plus' },
        { label: 'Сохранить', icon: 'ti ti-device-floppy' },
      ],
    },
    {
      label: 'Буфер обмена',
      items: [
        { label: 'Копировать', icon: 'ti ti-copy' },
        { label: 'Вставить', icon: 'ti ti-clipboard' },
      ],
    },
  ],
  '<ExtraMenu :items="items" aria-label="Действия по группам" />'
);

export const Custom = example(
  [
    {
      label: 'Уведомления',
      caption: 'Каналы и частота',
      icon: 'ti ti-bell',
      selected: true,
    },
    {
      label: 'Безопасность',
      caption: 'Пароль и сеансы',
      icon: 'ti ti-lock',
      iconEnd: 'ti ti-chevron-right',
    },
  ],
  `<ExtraMenu :items="items" aria-label="Настройки">
    <template #itemEnd="{ item }">
      <small v-if="item.selected">Текущий раздел</small>
    </template>
  </ExtraMenu>`
);

export const Popup = example(
  actions,
  `<ExtraButton label="Показать меню" @click="menu?.toggle($event)" />
  <ExtraMenu ref="menu" :items="items" popup aria-label="Действия с документом" />`,
  true
);
