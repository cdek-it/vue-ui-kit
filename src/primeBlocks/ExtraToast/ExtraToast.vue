<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { Toast, type ToastEvent } from 'primevue';
import { ExtraToastMessageIcon } from './useExtraToast';
import type { ExtraToastProps } from './types';

import {
  IconCircleCheck,
  IconInfoCircle,
  IconAlertTriangle,
  IconAlertCircle,
  IconX,
} from '@tabler/icons-vue';

const props = withDefaults(defineProps<ExtraToastProps>(), {
  size: 'base',
  life: 5_000,
  fluid: false,
});

const emit = defineEmits<{
  (e: 'close', event: ToastEvent): void;
  (e: 'life-end', event: ToastEvent): void;
}>();

const toastRef = ref();

// PrimeVue Toast не имеет пропа life (таймер есть только у сообщения).
// Применяем дефолт компонента адаптацией инстанса: add() подставляет
// props.life сообщениям без явного life; life: 0 (sticky) не трогается.
onMounted(() => {
  const toast = toastRef.value as
    | { add?: (message: Record<string, unknown>) => void }
    | undefined;
  if (typeof toast?.add !== 'function') {
    return;
  }

  const originalAdd = toast.add.bind(toast);
  toast.add = (message) => {
    originalAdd({ ...message, life: message.life ?? props.life });
  };
});

// Диспетчеризует пользовательский onClose конкретного сообщения (крестик или таймер).
const onClose = (event: ToastEvent) => {
  emit('close', event);
  const data = (
    event.message as { data?: { onClose?: () => void } } | undefined
  )?.data;
  data?.onClose?.();
};
</script>

<template>
  <Toast
    ref="toastRef"
    v-bind="$attrs"
    :group="group"
    :position="position"
    :class="[
      'extra-toast',
      `extra-toast--${size}`,
      { 'extra-toast--fluid': fluid },
    ]"
    @close="onClose"
    @life-end="emit('life-end', $event)"
  >
    <template v-if="$slots.container" #container="slotProps">
      <slot name="container" v-bind="slotProps || {}" />
    </template>
    <template v-if="$slots.message" #message="slotProps">
      <slot name="message" v-bind="slotProps" />
    </template>
    <template v-else #message="slotProps">
      <span
        v-if="slotProps.message.showIcon !== false"
        class="extra-toast__media"
      >
        <img
          v-if="slotProps.message.image"
          :src="slotProps.message.image"
          class="extra-toast__image"
          alt=""
        />
        <slot v-else name="messageicon" class="p-toast-message-icon">
          <IconCircleCheck
            v-if="slotProps.message.icon === ExtraToastMessageIcon.success"
            class="p-toast-message-icon"
          />
          <IconInfoCircle
            v-else-if="
              slotProps.message.icon === ExtraToastMessageIcon.info ||
              slotProps.message.icon === ExtraToastMessageIcon.secondary
            "
            class="p-toast-message-icon"
          />
          <IconAlertTriangle
            v-else-if="slotProps.message.icon === ExtraToastMessageIcon.warn"
            class="p-toast-message-icon"
          />
          <IconAlertCircle
            v-else-if="slotProps.message.icon === ExtraToastMessageIcon.error"
            class="p-toast-message-icon"
          />
          <i
            v-else
            :class="`p-icon p-toast-message-icon ti ${slotProps.message.icon}`"
          />
        </slot>
      </span>
      <div class="p-toast-message-text">
        <span class="p-toast-summary">
          {{ slotProps.message.summary }}
        </span>
        <div class="p-toast-detail">
          {{ slotProps.message.detail }}
        </div>
        <slot v-if="$slots.content" name="content" v-bind="slotProps" />
        <div v-if="$slots.footer" class="p-toast-footer">
          <slot name="footer" v-bind="slotProps" />
        </div>
      </div>
      <!-- Полоса таймера: absolute низ карточки, сжимается за life мс. -->
      <div
        v-if="slotProps.message.life"
        class="extra-toast__timer"
        aria-hidden="true"
      >
        <div class="extra-toast__timer-track"></div>
        <div
          class="extra-toast__timer-fill"
          :style="{ animationDuration: `${slotProps.message.life}ms` }"
        ></div>
      </div>
    </template>
    <template #closeicon="slotProps">
      <slot name="closeicon" v-bind="slotProps">
        <!-- Figma uses Tabler ti-x; Prime's TimesIcon has a different path. -->
        <IconX :class="slotProps.class" />
      </slot>
    </template>
  </Toast>
</template>

<style scoped lang="scss">
/* Лестница размеров макета (узел sizes): small 272 / base 304 / large 336 /
   xlarge 400. base — дизайн-токен toast.root.width; остальные — dimension-ступени. */
:global(.p-toast.extra-toast--small) {
  width: var(--p-dimension-size-1700);
}
:global(.p-toast.extra-toast--base) {
  width: var(--p-toast-width);
}
:global(.p-toast.extra-toast--large) {
  width: var(--p-dimension-size-1900);
}
:global(.p-toast.extra-toast--xlarge) {
  width: var(--p-dimension-size-2000);
}
// fluid (макет): тост position: fixed и телепортируется в body,
// поэтому width: 100% = ширина вьюпорта (минус отступы позиции из max-width).
:global(.p-toast.extra-toast--fluid) {
  width: 100%;
}
// Teleported Toast does not retain the wrapper scoped context. Limit all
// viewport/scroll deltas to its own extra-toast root; keep Prime transitions.
:global(.p-toast.extra-toast) {
  --extra-toast-viewport-offset: var(--p-dimension-space-600);
  // Preserve the selected width on desktop; keep the entire message and close
  // control within a narrow viewport, including centered teleported toasts.
  max-width: calc(100vw - 2 * var(--extra-toast-viewport-offset));
  display: flex;
  flex-direction: column;
  max-block-size: calc(100dvh - 2 * var(--extra-toast-viewport-offset));
}
// Prime renders a div for TransitionGroup between the root and messages.
:global(.p-toast.extra-toast > div) {
  display: flex;
  flex-direction: column;
  flex: 0 1 auto;
  min-block-size: 0;
}
:global(.extra-toast .p-toast-message-content) {
  flex: 1 1 auto;
  min-block-size: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
}
:global(.extra-toast .p-toast-message) {
  display: flex;
  /* Secondary (макет): нейтральные fg-цвета иконки/крестика; фон, бордер
     и тексты приходят из toast.colorScheme.*.secondary токенов Prime.
     extSecondary-блока в экспорте нет — цвета ведём через fg-токены. */
  --extra-toast-accent-color: var(--p-color-fg-default);
  --extra-toast-close-color: var(--p-color-fg-default);
  --extra-toast-close-border-color: transparent;
  --extra-toast-message-border-color: var(--p-toast-secondary-border-color);
  --extra-toast-timer-track: var(--p-toast-ext-timer-track-secondary);
  --extra-toast-timer-fill: var(--p-toast-ext-timer-fill-secondary);
  flex-direction: column;
  flex: 0 1 auto;
  min-block-size: 0;
  overflow: hidden;
  position: relative;
  border-width: 0;
}
:global(.extra-toast .p-toast-message::after) {
  border: var(--p-toast-border-width) solid
    var(--extra-toast-message-border-color);
  border-radius: inherit;
  content: '';
  inset: 0;
  pointer-events: none;
  position: absolute;
}
:global(.extra-toast .p-toast-message:not(:has(> .p-toast-message-content))) {
  overflow-y: auto;
}
:global(.extra-toast .p-toast-message-info) {
  --extra-toast-accent-color: var(--p-toast-ext-info-color);
  --extra-toast-message-border-color: var(--p-toast-info-border-color);
  --extra-toast-timer-track: var(--p-toast-ext-timer-track-info);
  --extra-toast-timer-fill: var(--p-toast-ext-timer-fill-info);
  --extra-toast-close-color: var(--p-toast-ext-info-close-button-color);
  --extra-toast-close-focus-background: var(
    --p-toast-ext-info-close-button-focus-background
  );
  --extra-toast-close-border-color: var(
    --p-toast-ext-info-close-button-border-color
  );
}
:global(.extra-toast .p-toast-message-success) {
  --extra-toast-accent-color: var(--p-toast-ext-success-color);
  --extra-toast-message-border-color: var(--p-toast-success-border-color);
  --extra-toast-timer-track: var(--p-toast-ext-timer-track-success);
  --extra-toast-timer-fill: var(--p-toast-ext-timer-fill-success);
  --extra-toast-close-color: var(--p-toast-ext-success-close-button-color);
  --extra-toast-close-focus-background: var(
    --p-toast-ext-success-close-button-focus-background
  );
  --extra-toast-close-border-color: var(
    --p-toast-ext-success-close-button-border-color
  );
}
:global(.extra-toast .p-toast-message-warn) {
  --extra-toast-accent-color: var(--p-toast-ext-warn-color);
  --extra-toast-message-border-color: var(--p-toast-warn-border-color);
  --extra-toast-timer-track: var(--p-toast-ext-timer-track-warn);
  --extra-toast-timer-fill: var(--p-toast-ext-timer-fill-warn);
  --extra-toast-close-color: var(--p-toast-ext-warn-close-button-color);
  --extra-toast-close-focus-background: var(
    --p-toast-ext-warn-close-button-focus-background
  );
  --extra-toast-close-border-color: var(
    --p-toast-ext-warn-close-button-border-color
  );
}
:global(.extra-toast .p-toast-message-error) {
  --extra-toast-accent-color: var(--p-toast-ext-error-color);
  --extra-toast-message-border-color: var(--p-toast-error-border-color);
  --extra-toast-timer-track: var(--p-toast-ext-timer-track-error);
  --extra-toast-timer-fill: var(--p-toast-ext-timer-fill-error);
  --extra-toast-close-color: var(--p-toast-ext-error-close-button-color);
  --extra-toast-close-focus-background: var(
    --p-toast-ext-error-close-button-focus-background
  );
  --extra-toast-close-border-color: var(
    --p-toast-ext-error-close-button-border-color
  );
}
// Severity foreground/detail colors are supplied by Prime component tokens.
// Toast has font-size tokens but no line-height settings in the installed Prime.
:global(.extra-toast .p-toast-summary) {
  line-height: var(--p-fonts-line-height-400);
}
:global(.extra-toast .p-toast-detail) {
  line-height: var(--p-fonts-line-height-300);
}
:global(.extra-toast .p-toast-message-icon) {
  color: var(--extra-toast-accent-color);
}
// Медиа-слот 32×32 (иконка или изображение, по макету).
:global(.extra-toast .extra-toast__media) {
  --extra-toast-media-size: var(--p-dimension-size-900);
  // Макет: media 32×32 и gap 8px до текста; у PrimeVue content gap 14px.
  margin-inline-end: calc(
    var(--p-dimension-space-200) - var(--p-toast-content-gap)
  );
  display: flex;
  align-items: center;
  justify-content: center;
  flex: none;
  inline-size: var(--extra-toast-media-size);
  block-size: var(--extra-toast-media-size);
}
:global(.extra-toast .p-toast-message-icon),
:global(.extra-toast .extra-toast__image) {
  flex-shrink: 0;
}
:global(.extra-toast .extra-toast__image) {
  width: var(--p-dimension-size-600);
  height: var(--p-dimension-size-600);
  object-fit: cover;
  border-radius: var(--p-dimension-border-radius-200);
}
// Текстовая группа выровнена по медиа (по макету: padding-top 6px).
:global(.extra-toast .p-toast-message-text) {
  padding-top: var(--p-dimension-space-150);
}
:global(.extra-toast .p-toast-close-button) {
  color: var(--extra-toast-close-color);
  border: var(--p-toast-ext-close-button-width) solid
    var(--extra-toast-close-border-color);
  margin: 0;
  right: 0;
  flex-shrink: 0;
  // 1px: space-ступени в 1px нет — используем border-width (0.0625rem).
  padding: var(--p-dimension-border-width-100);
}
:global(.extra-toast .p-toast-close-icon) {
  font-size: var(--p-toast-close-icon-size);
}

// The four design severities replace the normal stroke with the focus ring.
// Keep its layout width so the icon remains centered in the same 24px button.
:global(
    .extra-toast
      :is(
        .p-toast-message-info,
        .p-toast-message-success,
        .p-toast-message-warn,
        .p-toast-message-error
      )
      .p-toast-close-button:focus-visible
  ) {
  border-color: transparent;
  background: var(--extra-toast-close-focus-background);
}
// Полоса таймера по макету: контейнер 4px, трек/заливка 8px и обрезаются.
:global(.extra-toast .extra-toast__timer) {
  border-radius: var(--p-toast-ext-timer-clip-border-radius)
    var(--p-toast-ext-timer-clip-border-radius) 0 0;
  bottom: 0;
  block-size: var(--p-toast-ext-timer-height);
  inset-inline: var(--p-toast-ext-timer-inset);
  overflow: hidden;
  position: absolute;
}
:global(.extra-toast .extra-toast__timer-track) {
  background: var(--extra-toast-timer-track);
  border-radius: var(--p-toast-ext-timer-track-border-radius);
  block-size: calc(2 * var(--p-toast-ext-timer-height));
  inset: 0 0 auto;
  position: absolute;
}
:global(.extra-toast .extra-toast__timer-fill) {
  animation-name: extra-toast-timer;
  animation-timing-function: linear;
  animation-fill-mode: both;
  background: var(--extra-toast-timer-fill);
  border-radius: var(--p-toast-ext-timer-fill-border-radius);
  block-size: calc(2 * var(--p-toast-ext-timer-height));
  inset-block-start: 0;
  inset-inline-start: 0;
  position: absolute;
}
</style>
<style lang="scss">
// Keyframes вынесены в глобальный блок: scoped-компилятор Vue
// переименовывает @keyframes, а animation-name внутри :global() — нет.
@keyframes extra-toast-timer {
  from {
    width: 100%;
  }
  to {
    width: 0;
  }
}
</style>
