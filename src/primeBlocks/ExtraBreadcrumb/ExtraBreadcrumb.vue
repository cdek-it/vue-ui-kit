<script setup lang="ts">
import { computed } from 'vue';
import { IconChevronRight } from '@tabler/icons-vue';
import Breadcrumb from 'primevue/breadcrumb';
import type { BreadcrumbSlots } from 'primevue/breadcrumb';
import type { ExtraBreadcrumbProps } from './types';

const props = withDefaults(defineProps<ExtraBreadcrumbProps>(), {
  model: () => [],
});

defineSlots<BreadcrumbSlots>();

const model = computed(() =>
  props.model.filter((item) => item.visible !== false)
);
const home = computed(() =>
  props.home?.visible === false ? undefined : props.home
);
const currentItem = computed(() => model.value.at(-1) ?? home.value);
</script>

<template>
  <Breadcrumb
    class="extra-breadcrumb"
    aria-label="Хлебные крошки"
    :model="model"
    :home="home"
  >
    <template #separator>
      <slot name="separator">
        <IconChevronRight
          class="extra-breadcrumb__separator"
          aria-hidden="true"
        />
      </slot>
    </template>
    <template #item="{ item, label, props: bindings }">
      <slot name="item" :item="item" :label="label" :props="bindings">
        <component
          :is="
            item !== currentItem && !item.disabled && item.url ? 'a' : 'span'
          "
          :class="[
            'p-breadcrumb-item-link',
            {
              'extra-breadcrumb__current': item === currentItem,
              'extra-breadcrumb__disabled': item.disabled,
            },
          ]"
          :href="item !== currentItem && !item.disabled ? item.url : undefined"
          :target="
            item !== currentItem && !item.disabled && item.url
              ? item.target
              : undefined
          "
          :aria-current="item === currentItem ? 'page' : undefined"
          :aria-disabled="item.disabled || undefined"
        >
          <slot name="itemicon" :item="item" class="p-breadcrumb-item-icon">
            <span
              v-if="item.icon"
              :class="['p-breadcrumb-item-icon', item.icon]"
              aria-hidden="true"
            />
          </slot>
          <span v-if="label" class="p-breadcrumb-item-label">{{ label }}</span>
        </component>
      </slot>
    </template>
  </Breadcrumb>
</template>

<style scoped>
.extra-breadcrumb {
  /* Кольцо фокуса продолжается за пределами скругления ссылки. */
  overflow: visible;
  font-family: var(--p-fonts-font-family-base), sans-serif;
  font-size: var(--p-fonts-font-size-200);
  line-height: var(--p-fonts-line-height-300);
}

.extra-breadcrumb :deep(.p-breadcrumb-list) {
  flex-wrap: wrap;
  row-gap: var(--p-dimension-space-200);
}

.extra-breadcrumb :deep(.p-breadcrumb-item-link) {
  padding: var(--p-breadcrumb-ext-item-padding);
}

.extra-breadcrumb :deep(a.p-breadcrumb-item-link:hover),
.extra-breadcrumb :deep(a.p-breadcrumb-item-link:focus-visible) {
  background: var(--p-breadcrumb-hover-background);
}

.extra-breadcrumb :deep(a.p-breadcrumb-item-link:focus-visible) {
  /* Design conflict DTC-BREADCRUMB-001: экспорт отключает два слоя кольца фокуса. */
  box-shadow: 0 0 0 var(--p-breadcrumb-item-focus-ring-width)
      var(--p-color-border-neutral-focus),
    0 0 0 var(--p-dimension-border-width-100)
      var(--p-color-border-neutral-strong);
}

.extra-breadcrumb :deep(.p-breadcrumb-item-icon),
.extra-breadcrumb__separator {
  flex: none;
  inline-size: var(--p-breadcrumb-icon-size);
  block-size: var(--p-breadcrumb-icon-size);
  font-size: var(--p-breadcrumb-icon-size);
  line-height: 1;
}

.extra-breadcrumb__separator:dir(rtl) {
  transform: rotate(180deg);
}

.extra-breadcrumb__current,
.extra-breadcrumb__disabled {
  opacity: var(--p-effects-opacity-60);
}
</style>
