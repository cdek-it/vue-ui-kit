<script setup lang="ts">
import { ref, watch } from 'vue';
import Message, { type MessageSlots } from 'primevue/message';
import type { ExtraMessageProps, ExtraMessageSeverity } from './types';

const props = withDefaults(defineProps<ExtraMessageProps>(), {
  severity: 'info',
  showTimer: false,
  message: '',
  caption: '',
  showClose: false,
  size: 'base',
  fluid: false,
});

const emit = defineEmits<{ (e: 'close'): void }>();

defineSlots<{
  default?: MessageSlots['default'];
  content?: MessageSlots['default'];
  footer?: MessageSlots['default'];
  icon?: MessageSlots['icon'];
  // В установленном PrimeVue этот слот вызывается без параметров.
  closeicon?: MessageSlots['default'];
  container?: MessageSlots['container'];
}>();

const primeSeverity = {
  info: 'info',
  success: 'success',
  warning: 'warn',
  danger: 'error',
} as const;

const severityIcons: Record<ExtraMessageSeverity, string> = {
  info: 'ti ti-info-circle',
  success: 'ti ti-circle-check',
  warning: 'ti ti-alert-triangle',
  danger: 'ti ti-alert-circle',
};

const timerDuration = 3000;
const closed = ref(false);

function close() {
  if (!closed.value) {
    closed.value = true;
    emit('close');
  }
}

// Prime читает life только при монтировании. Здесь таймер можно отключить через проп.
watch(
  () => props.showTimer && !closed.value,
  (active, _, onCleanup) => {
    if (active) {
      const timeout = setTimeout(close, timerDuration);
      onCleanup(() => clearTimeout(timeout));
    }
  },
  { immediate: true }
);
</script>

<template>
  <Message
    v-if="!closed"
    :pt="{ root: { 'data-extra-message': '' } }"
    :class="[
      'extra-message',
      `extra-message--${size}`,
      `extra-message--${severity}`,
      { 'extra-message--fluid': fluid },
    ]"
    :severity="primeSeverity[severity]"
    :closable="showClose"
    close-icon="ti ti-x"
    @close="close"
  >
    <template v-if="$slots.container" #container="slotProps">
      <slot name="container" v-bind="slotProps" />
    </template>
    <template #icon="slotProps">
      <slot name="icon" v-bind="slotProps">
        <span
          v-if="icon !== ''"
          :class="[slotProps.class, icon ?? severityIcons[severity]]"
          aria-hidden="true"
        ></span>
      </slot>
    </template>
    <template v-if="$slots.closeicon" #closeicon>
      <slot name="closeicon" />
    </template>
    <span v-if="message" class="extra-message__title">{{ message }}</span>
    <div v-if="caption" class="extra-message__caption">{{ caption }}</div>
    <slot name="content"><slot /></slot>
    <div v-if="$slots.footer" class="extra-message__footer">
      <slot name="footer" />
    </div>
    <span
      v-if="showTimer"
      class="extra-message__timer"
      aria-hidden="true"
    ></span>
  </Message>
</template>

<style scoped>
.extra-message {
  /* Актуальный базовый вариант макета — 304px при 16px. */
  inline-size: var(--p-dimension-size-1800);
  max-inline-size: 100%;
  position: relative;
  /* Design conflict DTC-MESSAGE-001: Prime красит обводку статусным токеном. */
  outline-color: transparent;
}
.extra-message--small {
  inline-size: var(--p-dimension-size-1700);
}
.extra-message--large {
  inline-size: var(--p-dimension-size-1900);
}
.extra-message--xlarge {
  inline-size: var(--p-dimension-size-2000);
}
.extra-message--fluid {
  inline-size: 100%;
}
.extra-message--info {
  --extra-message-accent: var(--p-message-ext-info-color);
}
.extra-message--success {
  --extra-message-accent: var(--p-message-ext-success-color);
}
.extra-message--warning {
  --extra-message-accent: var(--p-message-ext-warn-color);
}
.extra-message--danger {
  --extra-message-accent: var(--p-message-ext-error-color);
}
/* Prime выравнивает всё по центру; многострочный контент должен начинаться сверху. */
.extra-message :deep(.p-message-content) {
  align-items: flex-start;
}
.extra-message :deep(.p-message-text) {
  flex: 1;
  min-inline-size: 0;
  display: grid;
  gap: var(--p-message-ext-text-gap);
  overflow-wrap: anywhere;
}
.extra-message :deep(.p-message-icon) {
  color: var(--extra-message-accent);
}
.extra-message__title {
  line-height: var(--p-fonts-line-height-400);
}
.extra-message__caption {
  font-size: var(--p-fonts-font-size-200);
  line-height: var(--p-fonts-line-height-300);
  font-weight: var(--p-fonts-font-weight-regular);
}
.extra-message__footer {
  margin-block-start: var(--p-message-content-gap);
}
.extra-message__timer {
  position: absolute;
  inset-inline: var(--p-message-content-padding);
  inset-block-end: 0;
  block-size: var(--p-dimension-space-100);
  border-radius: var(--p-dimension-border-radius-100);
  background: var(--extra-message-accent);
  transform-origin: left;
  animation: extra-message-timer v-bind('`${timerDuration}ms`') linear forwards;
}
@keyframes extra-message-timer {
  to {
    transform: scaleX(0);
  }
}
@media (prefers-reduced-motion: reduce) {
  .extra-message__timer {
    animation: none;
  }
}
</style>
