<script setup lang="ts">
import Badge, { type BadgeSlots } from 'primevue/badge';
import type { ExtraBadgeProps } from './types';

withDefaults(defineProps<ExtraBadgeProps>(), {
  severity: 'primary',
  size: 'base',
});

defineSlots<BadgeSlots>();
</script>

<template>
  <Badge
    class="extra-badge"
    :class="{
      'extra-badge--base-primary': size === 'base' && severity === 'primary',
    }"
    :value="dot ? undefined : value"
    :severity="severity === 'warning' ? 'warn' : severity"
    :size="size === 'base' ? undefined : size"
  >
    <template v-if="!dot" #default>
      <slot>{{ value }}</slot>
    </template>
  </Badge>
</template>

<style scoped>
/* В Figma у base primary высота строки 16px, у остальных вариантов 18px.
   PrimeVue не задаёт высоту строки отдельным токеном Badge. */
.extra-badge {
  line-height: var(--p-fonts-line-height-300);
}

.extra-badge.extra-badge--base-primary {
  line-height: var(--p-fonts-line-height-250);
}
</style>
