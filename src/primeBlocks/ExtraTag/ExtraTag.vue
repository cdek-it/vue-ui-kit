<script setup lang="ts">
import Tag, { type TagSlots } from 'primevue/tag';
import type { ExtraTagProps } from './types';

withDefaults(defineProps<ExtraTagProps>(), { severity: 'primary' });
defineSlots<TagSlots>();
</script>

<template>
  <Tag
    class="extra-tag"
    :severity="severity === 'warning' ? 'warn' : severity"
    :value="value"
    :rounded="rounded"
    :icon="icon"
  >
    <template v-if="$slots.default" #default><slot /></template>
    <template v-if="$slots.icon" #icon><slot name="icon" /></template>
  </Tag>
</template>

<style scoped>
.extra-tag {
  font-family: var(--p-fonts-font-family-base);
  line-height: var(--p-fonts-line-height-250);
}
</style>
