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
 * Design conflict DTC-BADGE-001: Figma `<Badge>` (21:1193) uses
 * badge/root/fontSize → fonts/fontSize/50 = 10px for size=base, but the
 * exported theme has no fontSize/50 step (badge/root/fontSize resolves to
 * fonts.fontSize/100 = 12px). The mockup wins; the literal is local to the
 * wrapper until the token export includes the missing step.
 *
 * Design conflict DTC-BADGE-003: Figma line-height is fonts/lineHeight/250
 * for size=base and fonts/lineHeight/300 for large/xlarge, while the shared
 * theme styles pin badge line-height to fonts/lineHeight/100.
 */
.extra-badge {
  font-size: 0.625rem;
  line-height: var(--p-fonts-line-height-250);
}

.extra-badge.p-badge-lg {
  font-size: var(--p-fonts-font-size-100);
  line-height: var(--p-fonts-line-height-300);
}

/*
 * Design conflict DTC-BADGE-002: Figma size=xlarge uses
 * badge/xl/fontSize → fonts/fontSize/200 = 14px, while the exported
 * component alias still points to fonts.fontSize/100 = 12px.
 */
.extra-badge.p-badge-xl {
  font-size: var(--p-fonts-font-size-200);
  line-height: var(--p-fonts-line-height-300);
}
</style>
