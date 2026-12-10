<script setup lang="ts">
import { nextTick } from 'vue';
import Dialog from 'primevue/dialog';
import type { ExtraDialogProps } from './types';

const props = withDefaults(defineProps<ExtraDialogProps>(), {
  header: '',
  visible: false,
  size: 'base',
  showOverlay: true,
  showMaximize: false,
  showClose: true,
  dismissableMask: false,
  closeOnEscape: true,
  focusOnShow: false,
  appendTo: 'body',
  position: 'center',
  breakpoints: undefined,
});

const emit = defineEmits<{
  'update:visible': [value: boolean];
  /** Срабатывает при открытии окна. */
  show: [];
  /** Срабатывает при закрытии окна. */
  hide: [];
  /** Срабатывает при развороте и сворачивании окна. */
  maximize: [];
}>();

const slots = defineSlots<{
  header?(): unknown;
  default?(): unknown;
  footer?(): unknown;
}>();

function onShow() {
  emit('show');
  if (!props.focusOnShow) {
    return;
  }
  // PrimeVue Dialog не имеет focusOnShow: переводим фокус на первый
  // интерактивный элемент содержимого сами (оверлей телепортирован в body).
  nextTick(() => {
    const content = document.querySelector('.extra-dialog .p-dialog-content');
    const target = content?.querySelector<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    target?.focus();
  });
}
</script>

<template>
  <Dialog
    :visible="visible"
    :header="header"
    :modal="showOverlay"
    :maximizable="showMaximize"
    :closable="showClose"
    :dismissable-mask="dismissableMask"
    :close-on-escape="closeOnEscape"
    :position="position"
    :breakpoints="breakpoints"
    :append-to="appendTo"
    :class="['extra-dialog', size !== 'base' && `extra-dialog--${size}`]"
    @update:visible="emit('update:visible', $event)"
    @show="onShow"
    @hide="emit('hide')"
    @maximize="emit('maximize')"
    @unmaximize="emit('maximize')"
  >
    <template v-if="slots.header" #header>
      <slot name="header" />
    </template>
    <slot />
    <template v-if="slots.footer" #footer>
      <slot name="footer" />
    </template>
  </Dialog>
</template>

<style scoped>
/* Оверлей телепортируется в body, поэтому scoped-контекст не сохраняется.
   Документированный :global строго ограничен собственным классом .extra-dialog.
   Ширины размеров — с той же ступени примитивов, что рисует Figma
   (overlay/width: 280 / 350 / 420 / 630), как в angular-ui-kit;
   component-level токенов ширины у dialog в теме нет.
   :not(.p-dialog-maximized) — чтобы не перебивать разворот на весь экран. */
:global(.extra-dialog.p-dialog:not(.p-dialog-maximized)) {
  width: var(--p-sizing-175x);
}
:global(.extra-dialog--sm.p-dialog:not(.p-dialog-maximized)) {
  width: var(--p-sizing-140x);
}
:global(.extra-dialog--lg.p-dialog:not(.p-dialog-maximized)) {
  width: var(--p-sizing-210x);
}
:global(.extra-dialog--xlg.p-dialog:not(.p-dialog-maximized)) {
  width: var(--p-sizing-315x);
}

/* Design conflict DTC-DIALOG-001: макет (Figma 520:6572) задаёт паддинги
   header/footer через dimension/space/600 (20px), экспорт привязал
   dialog.header.padding / dialog.footer.padding к space.700 (24px).
   Адаптация semantic-токенами; снять после исправления привязки в экспорте. */
:global(.extra-dialog.p-dialog .p-dialog-header) {
  padding: var(--p-dimension-space-600) var(--p-dimension-space-600)
    var(--p-dimension-space-400);
}
:global(.extra-dialog.p-dialog .p-dialog-footer) {
  padding: var(--p-dimension-space-none) var(--p-dimension-space-600)
    var(--p-dimension-space-600);
}

/* Design conflict DTC-DIALOG-002: в тёмной теме макет использует
   dialog/root/background → surface.raised (zinc.700 #56595f), экспорт
   привязал colorScheme.dark.root.background к canvas.default (#2b2e33).
   Semantic-токен сам резолвится по теме (light → #fff, как у dialog.background). */
:global(.extra-dialog.p-dialog) {
  background: var(--p-color-bg-surface-raised-default);
}

/* Design conflict DTC-DIALOG-003: тень по макету — elevation/300
   (0 0 2px 5%, 0 8px 16px 10%), экспорт привязал dialog.root.shadow
   к elevation.400. Адаптация semantic-токеном. */
:global(.extra-dialog.p-dialog) {
  box-shadow: var(--p-effects-elevation-300);
}

/* Заголовок: шрифт heading по макету; line-height — fonts/lineHeight/500 (24px),
   в экспорте и настройках PrimeVue токена dialog.title.lineHeight нет —
   прямое использование semantic-токенов (legacy-слой css/dialog.ts удалён). */
:global(.extra-dialog .p-dialog-title) {
  font-family: var(--p-fonts-font-family-heading);
  line-height: var(--p-fonts-line-height-500);
}

/* Разделитель между header и content — по макету (border 1px dialog/root/borderColor). */
:global(.extra-dialog.p-dialog .p-dialog-header) {
  border-bottom: var(--p-dialog-border-width) solid var(--p-dialog-border-color);
}

/* Типографика содержимого — Typography.Body по ДС (как в legacy-слое и angular-ui-kit);
   в макете content — слот без собственной типографики. */
:global(.extra-dialog .p-dialog-content) {
  font-family: var(--p-fonts-font-family-base);
  font-size: var(--p-fonts-font-size-300);
  font-weight: var(--p-fonts-font-weight-regular);
  line-height: var(--p-fonts-line-height-500);
}

/* Маска: макет задаёт затемнение dialog/extend/backdrop (#0000004D ≈ 0.3),
   токен есть в теме (--p-dialog-backdrop), но PrimeVue красит маску общим
   semantic mask.background через keyframes-анимацию (p-overlay-mask-enter,
   fill-mode forwards — бьёт любую специфичность). Переопределять --p-mask-background
   в обёртке запрещено (check:css-vars), поэтому заменяем анимацию собственной
   с тем же таймингом. */
@keyframes extra-dialog-mask-enter {
  from {
    background: transparent;
  }

  to {
    background: var(--p-dialog-backdrop);
  }
}

:global(.p-dialog-mask.p-overlay-mask:has(> .extra-dialog)) {
  background: var(--p-dialog-backdrop);
  animation-name: extra-dialog-mask-enter;
}

/* PrimeVue для разворота задаёт 100vw/100vh и top/left:0, но позиционные
   классы оставляют margin:1rem, а max-размеры не сбрасываются. */
:global(.extra-dialog.p-dialog.p-dialog-maximized) {
  margin: 0;
  max-width: none;
  max-height: none;
  inset: 0;
  border-radius: 0;
}
</style>
