<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, unref, watch } from 'vue';
import Menu from 'primevue/menu';
import type { MenuItem } from 'primevue/menuitem';
import type {
  ExtraMenuAction,
  ExtraMenuAnchorLike,
  ExtraMenuEntry,
  ExtraMenuItemSelectEvent,
  ExtraMenuProps,
} from './types';

defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<ExtraMenuProps>(), {
  items: () => [],
  popup: false,
  open: false,
  appendTo: 'body',
});
const emit = defineEmits<{
  itemSelect: [event: ExtraMenuItemSelectEvent];
  'update:open': [value: boolean];
  show: [];
  hide: [];
}>();
defineSlots<{ itemEnd(props: { item: ExtraMenuAction }): unknown }>();

const menu = ref<InstanceType<typeof Menu>>();
const fallbackAnchor = ref<HTMLElement>();
const appendTarget = computed(
  () =>
    unref<'body' | 'self' | HTMLElement | null | undefined>(props.appendTo) ??
    'body'
);
let coordinateAnchor: HTMLElement | undefined;
let visible = false;

function toMenuItem(item: ExtraMenuEntry): MenuItem {
  if ('separator' in item) {
    return { separator: true };
  }
  if ('items' in item) {
    return { ...item, items: item.items.map(toMenuItem) };
  }

  return {
    ...item,
    url: item.href,
    action: item,
    class: item.selected ? 'extra-menu__item--selected' : undefined,
    command({ originalEvent }) {
      const event = { item, originalEvent };
      item.command?.(event);
      emit('itemSelect', event);
    },
  };
}

const model = computed(() => props.items.map(toMenuItem));

function clearCoordinateAnchor() {
  coordinateAnchor?.remove();
  coordinateAnchor = undefined;
}

function resolveAnchor(anchor?: ExtraMenuAnchorLike) {
  if (anchor instanceof Event) {
    return anchor.currentTarget instanceof HTMLElement
      ? anchor.currentTarget
      : fallbackAnchor.value;
  }

  const element = unref<
    HTMLElement | { x: number; y: number } | null | undefined
  >(anchor);
  if (!element || element instanceof HTMLElement) {
    return element ?? fallbackAnchor.value;
  }

  coordinateAnchor = document.createElement('span');
  Object.assign(coordinateAnchor.style, {
    position: 'fixed',
    left: `${element.x}px`,
    top: `${element.y}px`,
  });
  document.body.append(coordinateAnchor);
  return coordinateAnchor;
}

function show(anchor?: ExtraMenuAnchorLike) {
  if (!props.popup || !menu.value || visible) {
    return;
  }
  const target = resolveAnchor(anchor);
  if (!target) {
    return;
  }

  visible = true;
  menu.value.show(anchor instanceof Event ? anchor : new Event('open'), target);
}

function hide() {
  if (!visible) {
    return;
  }
  visible = false;
  menu.value?.hide();
}

function toggle(anchor?: ExtraMenuAnchorLike) {
  if (visible) {
    hide();
  } else {
    show(anchor);
  }
}

function onShow() {
  emit('update:open', true);
  emit('show');
}

function onHide() {
  visible = false;
  clearCoordinateAnchor();
  emit('update:open', false);
  emit('hide');
}

function syncOpen() {
  if (props.popup && props.open) {
    show();
  } else {
    hide();
  }
}

onMounted(syncOpen);
watch(() => [props.popup, props.open], syncOpen, { flush: 'post' });
onBeforeUnmount(clearCoordinateAnchor);
defineExpose({ show, hide, toggle });
</script>

<template>
  <span
    v-if="popup"
    ref="fallbackAnchor"
    class="extra-menu__anchor"
    aria-hidden="true"
  />
  <Menu
    ref="menu"
    :pt="{
      root: { ...$attrs, class: ['extra-menu', $attrs.class] },
    }"
    :aria-label="ariaLabel"
    :model="model"
    :popup="popup"
    :append-to="appendTarget"
    @show="onShow"
    @hide="onHide"
  >
    <template #item="{ item, props: itemProps }">
      <a
        v-bind="itemProps.action"
        :href="item.url"
        :target="item.target"
        :aria-current="item.selected ? 'true' : undefined"
      >
        <span v-if="item.icon" v-bind="itemProps.icon" />
        <span class="extra-menu__text">
          <span v-bind="itemProps.label">{{ item.label }}</span>
          <small v-if="item.caption" class="extra-menu__caption">{{
            item.caption
          }}</small>
        </span>
        <slot name="itemEnd" :item="item.action" />
        <span v-if="item.iconEnd" :class="item.iconEnd" aria-hidden="true" />
      </a>
    </template>
  </Menu>
</template>

<style scoped>
.extra-menu__anchor {
  display: inline-block;
}

/* Prime переносит корень popup в appendTo. Класс ограничивает стили обёрткой. */
:global(.extra-menu.p-menu) {
  padding: var(--p-menu-padding-y) var(--p-menu-padding-x);
}

:global(.extra-menu .p-menu-item-link) {
  font: var(--p-fonts-font-weight-regular) var(--p-fonts-font-size-300) /
    var(--p-fonts-line-height-300) var(--p-fonts-font-family-base);
  cursor: pointer;
}

/* Hover обычного пункта — focusBackground из Figma. */
:global(
    .extra-menu
      .p-menu-item:not(.p-disabled):not(.p-menuitem-checked):not(.p-focus)
      .p-menu-item-content:hover:not(:active)
  ),
:global(
    .extra-menu
      .p-menu-item:not(.p-disabled):not(.p-menuitem-checked):not(.p-focus)
      .p-menu-item-content:hover:not(:active)
      .p-menu-item-link
  ),
:global(
    .extra-menu
      .p-menu-item:not(.p-disabled):not(.p-menuitem-checked):not(.p-focus)
      .p-menu-item-content:hover:not(:active)
      .p-menu-item-label
  ),
:global(
    .extra-menu
      .p-menu-item:not(.p-disabled):not(.p-menuitem-checked):not(.p-focus)
      .p-menu-item-content:hover:not(:active)
      .p-menu-item-icon
  ) {
  background: var(--p-menu-item-focus-background);
  color: var(--p-color-fg-default);
}

.extra-menu__text {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: var(--p-menu-ext-item-caption-gap);
}

.extra-menu__text :deep(.p-menu-item-label) {
  line-height: var(--p-fonts-line-height-300);
}

.extra-menu__caption {
  font-size: var(--p-fonts-font-size-100);
  line-height: var(--p-fonts-line-height-200);
  color: var(--p-menu-ext-item-caption-color);
}

:global(
    .extra-menu .p-menu-item.extra-menu__item--selected > .p-menu-item-content
  ),
:global(.extra-menu .p-menu-item.p-focus > .p-menu-item-content) {
  background: var(--p-menu-ext-item-active-background);
  color: var(--p-menu-ext-item-active-color);
}

:global(.extra-menu .p-menu-item.extra-menu__item--selected .p-menu-item-icon),
:global(.extra-menu .p-menu-item.p-focus .p-menu-item-icon) {
  color: var(--p-menu-ext-item-icon-active-color);
}

/* Hover выбранного/сфокусированного пункта совпадает с обычным hover. */
:global(
    .extra-menu
      .p-menu-item:not(.p-disabled).p-menuitem-checked
      > .p-menu-item-content:hover
  ),
:global(
    .extra-menu
      .p-menu-item:not(.p-disabled).p-focus
      > .p-menu-item-content:hover
  ) {
  background: var(--p-menu-item-focus-background);
}

/* Нажатие: один pressedBackground из Figma для обычного и выбранного. */
:global(
    .extra-menu
      .p-menu-list
      .p-menu-item:not(.p-disabled)
      > .p-menu-item-content:active
  ) {
  background: var(--p-menu-ext-item-pressed-background);
  transition-duration: 0s;
}

:global(
    .extra-menu
      .p-menu-item:not(.p-disabled)
      > .p-menu-item-content
      > .p-menu-item-link:active
  ) {
  background: var(--p-menu-ext-item-pressed-background);
}

:global(.extra-menu .p-menu-separator) {
  margin-block: var(--p-dimension-space-100);
}

:global(.extra-menu .p-menu-submenu-label) {
  font-family: var(--p-fonts-font-family-base);
  font-size: var(--p-fonts-font-size-100);
  font-weight: var(--p-fonts-font-weight-regular);
  line-height: var(--p-fonts-line-height-200);
  text-transform: none;
}
</style>
