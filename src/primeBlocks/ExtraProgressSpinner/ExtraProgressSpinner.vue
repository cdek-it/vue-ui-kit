<script setup lang="ts">
import ProgressSpinner from 'primevue/progressspinner';
import type { ExtraProgressSpinnerProps } from './types';

withDefaults(defineProps<ExtraProgressSpinnerProps>(), {
  size: 'md',
  fill: 'primary',
});
</script>

<template>
  <ProgressSpinner
    :class="[
      'extra-progress-spinner',
      `extra-progress-spinner--${size}`,
      `extra-progress-spinner--${fill}`,
    ]"
  />
</template>

<style scoped>
.extra-progress-spinner {
  width: var(--extra-spinner-size);
  height: var(--extra-spinner-size);
}

.extra-progress-spinner--sm {
  --extra-spinner-size: var(--p-progressspinner-small);
}
.extra-progress-spinner--md {
  --extra-spinner-size: var(--p-progressspinner-medium);
}
.extra-progress-spinner--lg {
  --extra-spinner-size: var(--p-progressspinner-large);
}
.extra-progress-spinner--xl {
  --extra-spinner-size: var(--p-progressspinner-xlarge);
}

.extra-progress-spinner :deep(.p-progressspinner-circle) {
  stroke: var(--extra-spinner-color, var(--p-progressspinner-color-one));
  stroke-width: var(--p-progressspinner-border-width);
  animation: p-progressspinner-dash 1.5s ease-in-out infinite;
}

.extra-progress-spinner--white {
  --extra-spinner-color: var(--p-color-fg-on-fill-default);
}
</style>
