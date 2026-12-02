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
