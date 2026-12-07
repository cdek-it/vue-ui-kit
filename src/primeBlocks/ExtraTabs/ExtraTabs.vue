<script setup lang="ts">
import { Fragment, h, isVNode, mergeProps, ref, useAttrs, useId } from 'vue';
import type { Component, VNode, VNodeChild } from 'vue';
import Tabs from 'primevue/tabs';
import TabList from 'primevue/tablist';
import Tab from 'primevue/tab';
import TabPanels from 'primevue/tabpanels';
import TabPanel from 'primevue/tabpanel';
import { ExtraBadge } from '../ExtraBadge';
import ExtraTabItem from './ExtraTabItem.vue';
import type { ExtraTabItemProps, ExtraTabsProps } from './types';

defineOptions({ inheritAttrs: false });
const props = defineProps<ExtraTabsProps>();
const emit = defineEmits<{
  'update:value': [value: string];
  valueChange: [value: string | undefined];
}>();
const slots = defineSlots<{ default?: () => VNode[] }>();
const attrs = useAttrs();
const localValue = ref<string>();
const visited = new Set<string>();
const id = useId();

interface TabItem {
  vnode: VNode;
  props: ExtraTabItemProps;
}

function getItems(children: VNodeChild): TabItem[] {
  if (Array.isArray(children)) {
    return children.flatMap(getItems);
  }
  if (!isVNode(children)) {
    return [];
  }
  if (children.type === Fragment && Array.isArray(children.children)) {
    return children.children.flatMap(getItems);
  }
  if (
    children.type !== ExtraTabItem ||
    typeof children.props?.name !== 'string'
  ) {
    return [];
  }
  const itemProps = children.props;
  return [
    {
      vnode: children,
      props: {
        name: itemProps.name,
        icon: itemProps.icon,
        badge: itemProps.badge,
        badgeSeverity: itemProps.badgeSeverity ?? itemProps['badge-severity'],
        disabled: itemProps.disabled === '' || itemProps.disabled === true,
      },
    },
  ];
}

function select(value: string | number) {
  if (typeof value !== 'string') {
    return;
  }
  localValue.value = value;
  emit('update:value', value);
  emit('valueChange', value);
}

function Render() {
  const items = getItems(slots.default?.());
  const requestedValue = props.value ?? localValue.value;
  const active =
    items.find(
      ({ props: item }) => !item.disabled && item.name === requestedValue
    ) ?? items.find(({ props: item }) => !item.disabled);
  const value = active?.props.name;
  if (value !== undefined) {
    visited.add(value);
  }
  const tabId = (name: string) => `${id}-tab-${encodeURIComponent(name)}`;
  const panelId = (name: string) => `${id}-panel-${encodeURIComponent(name)}`;
  return h(
    Tabs as Component,
    mergeProps(attrs, {
      class: 'extra-tabs',
      scrollable: props.scrollable,
      value,
      'onUpdate:value': select,
    }),
    {
      default: () => [
        h(TabList, null, {
          default: () =>
            items.map(({ props: item }) =>
              h(
                Tab,
                {
                  key: item.name,
                  value: item.name,
                  disabled: item.disabled,
                  pt: {
                    root: {
                      id: tabId(item.name),
                      'aria-controls': panelId(item.name),
                    },
                  },
                },
                {
                  default: () => [
                    item.icon &&
                      h('span', {
                        class: ['extra-tabs__icon', item.icon],
                        'aria-hidden': 'true',
                      }),
                    h('span', item.name),
                    item.badge &&
                      h(ExtraBadge, {
                        value: item.badge,
                        severity: item.badgeSeverity,
                      }),
                  ],
                }
              )
            ),
        }),
        h(TabPanels, null, {
          default: () =>
            items.map(({ props: item, vnode }) =>
              h(
                TabPanel,
                {
                  key: item.name,
                  value: item.name,
                  pt: {
                    root: {
                      id: panelId(item.name),
                      'aria-labelledby': tabId(item.name),
                    },
                  },
                },
                {
                  default: () =>
                    !props.lazy || visited.has(item.name) ? [vnode] : [],
                }
              )
            ),
        }),
      ],
    }
  );
}
</script>

<template>
  <Render />
</template>

<style scoped>
.extra-tabs.p-tabs {
  gap: var(--p-dimension-space-50);
}

/* Design conflict DTC-TABS-001: линия списка в макете 2 px, в экспорте 1 px. */
.extra-tabs :deep(.p-tablist-tab-list) {
  border-block-end-width: var(--p-dimension-border-width-200);
}

.extra-tabs :deep(.p-tab) {
  display: flex;
  align-items: center;
  font-family: var(--p-fonts-font-family-base), sans-serif;
  font-size: var(--p-fonts-font-size-300);
  line-height: var(--p-fonts-line-height-300);
}

.extra-tabs :deep(.extra-tabs__icon) {
  flex: none;
  font-size: var(--p-dimension-size-500);
  line-height: 1;
}

.extra-tabs :deep(.p-tab:disabled) {
  opacity: var(--p-effects-opacity-50);
  cursor: default;
}

/* Макет помещает индикатор внутри списка. Прокрутка PrimeVue остаётся доступной. */
.extra-tabs :deep(.p-tablist-active-bar) {
  bottom: 0;
}
</style>
