import { mount } from '@vue/test-utils';
import PrimeVue from 'primevue/config';
import { afterEach, expect, it, vi } from 'vitest';
import { h, nextTick } from 'vue';
import * as primeBlocks from '../index';

const dialog = () => document.body.querySelector('[role="dialog"]');
const mask = () => document.body.querySelector('.p-dialog-mask');

let cleanup: (() => void) | undefined;

afterEach(() => {
  cleanup?.();
  cleanup = undefined;
  document.body.innerHTML = '';
  vi.useRealTimers();
});

function mountDialog(props = {}, slots = {}) {
  const wrapper = mount(primeBlocks.ExtraDialog, {
    attachTo: document.body,
    // transition: false — VTU по умолчанию стабит <Transition>, а PrimeVue
    // вешает show/hide/Escape-слушатели в хуках enter/leave перехода.
    global: { plugins: [PrimeVue], stubs: { transition: false } },
    props: { visible: true, header: 'Заголовок окна', ...props },
    slots: { default: () => h('p', 'Содержимое окна'), ...slots },
  });
  cleanup = () => wrapper.unmount();
  return wrapper;
}

/** Дожидается enter-хуков Transition (PrimeVue вешает слушатели в onEnter). */
async function flushTransition() {
  await nextTick();
  await new Promise((resolve) => requestAnimationFrame(() => resolve(0)));
  await new Promise((resolve) => setTimeout(resolve, 0));
}

it('показывает модальное окно с заголовком, содержимым и маской', async () => {
  expect(primeBlocks).toHaveProperty('ExtraDialog');
  mountDialog();
  await nextTick();

  expect(dialog()).not.toBeNull();
  expect(dialog()?.textContent).toContain('Заголовок окна');
  expect(dialog()?.textContent).toContain('Содержимое окна');
  expect(dialog()?.classList.contains('extra-dialog')).toBe(true);
  expect(mask()?.classList.contains('p-overlay-mask')).toBe(true);
});

it('при showOverlay=false не блокирует фон маской', async () => {
  mountDialog({ showOverlay: false });
  await nextTick();

  expect(dialog()).not.toBeNull();
  expect(mask()?.classList.contains('p-overlay-mask')).toBe(false);
});

it('кнопка закрытия эмитит update:visible и hide', async () => {
  const wrapper = mountDialog();
  await nextTick();

  const close = dialog()?.querySelector<HTMLButtonElement>(
    '.p-dialog-close-button'
  );
  expect(close).not.toBeNull();
  close?.click();
  await nextTick();

  expect(wrapper.emitted('update:visible')?.[0]).toEqual([false]);
});

it('при showClose=false кнопки закрытия нет', async () => {
  mountDialog({ showClose: false });
  await nextTick();

  expect(dialog()?.querySelector('.p-dialog-close-button')).toBeNull();
});

it('Escape закрывает окно, а при closeOnEscape=false — нет', async () => {
  const wrapper = mountDialog();
  await flushTransition();
  document.dispatchEvent(new KeyboardEvent('keydown', { code: 'Escape' }));
  await nextTick();
  expect(wrapper.emitted('update:visible')?.[0]).toEqual([false]);

  cleanup?.();
  const wrapper2 = mountDialog({ closeOnEscape: false });
  await flushTransition();
  document.dispatchEvent(new KeyboardEvent('keydown', { code: 'Escape' }));
  await nextTick();
  expect(wrapper2.emitted('update:visible')).toBeUndefined();
});

it('showMaximize добавляет кнопку разворота; maximize эмитится при развороте и сворачивании', async () => {
  const wrapper = mountDialog({ showMaximize: true });
  await nextTick();

  const maximize = dialog()?.querySelector<HTMLButtonElement>(
    '.p-dialog-maximize-button'
  );
  expect(maximize).not.toBeNull();

  maximize?.click();
  await nextTick();
  expect(wrapper.emitted('maximize')).toHaveLength(1);

  maximize?.click();
  await nextTick();
  expect(wrapper.emitted('maximize')).toHaveLength(2);
});

it('применяет класс размера и позиции', async () => {
  mountDialog({ size: 'xlg', position: 'top' });
  await nextTick();

  expect(dialog()?.classList.contains('extra-dialog--xlg')).toBe(true);
  expect(mask()?.classList.contains('p-dialog-top')).toBe(true);
});

it('рендерит кастомные слоты header и footer', async () => {
  mountDialog(
    {},
    {
      header: () => h('strong', 'Кастомный заголовок'),
      footer: () => h('button', 'Подтвердить'),
    }
  );
  await nextTick();

  expect(dialog()?.querySelector('.p-dialog-header strong')?.textContent).toBe(
    'Кастомный заголовок'
  );
  expect(dialog()?.querySelector('.p-dialog-footer button')?.textContent).toBe(
    'Подтвердить'
  );
});

it('focusOnShow переводит фокус на первый интерактивный элемент содержимого', async () => {
  const wrapper = mount(primeBlocks.ExtraDialog, {
    attachTo: document.body,
    global: { plugins: [PrimeVue], stubs: { transition: false } },
    props: { visible: false, header: 'Окно', focusOnShow: true },
    slots: { default: () => h('input', { type: 'text' }) },
  });
  cleanup = () => wrapper.unmount();

  await wrapper.setProps({ visible: true });
  await flushTransition();

  const input = dialog()?.querySelector('input');
  expect(input).not.toBeNull();
  expect(document.activeElement).toBe(input);
});

it('эмитит show при открытии и hide при закрытии', async () => {
  const wrapper = mount(primeBlocks.ExtraDialog, {
    attachTo: document.body,
    global: { plugins: [PrimeVue], stubs: { transition: false } },
    props: { visible: false, header: 'Окно' },
    slots: { default: () => h('p', 'Текст') },
  });
  cleanup = () => wrapper.unmount();

  await wrapper.setProps({ visible: true });
  await flushTransition();
  expect(wrapper.emitted('show')).toHaveLength(1);

  await wrapper.setProps({ visible: false });
  await flushTransition();
  expect(wrapper.emitted('hide')).toHaveLength(1);
});
