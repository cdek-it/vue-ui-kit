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
/*
 * Font sizes come from the badge component tokens
 * (--p-badge-font-size, --p-badge-lg-font-size, --p-badge-xl-font-size).
 *
 * Design conflict DTC-BADGE-003: Figma line-height is fonts/lineHeight/250
 * for size=base and fonts/lineHeight/300 for large/xlarge, while the shared
 * theme styles pin badge line-height to fonts/lineHeight/100.
 */
.extra-badge {
  line-height: var(--p-fonts-line-height-250);
}

.extra-badge.p-badge-lg,
.extra-badge.p-badge-xl {
  line-height: var(--p-fonts-line-height-300);
}
</style>
