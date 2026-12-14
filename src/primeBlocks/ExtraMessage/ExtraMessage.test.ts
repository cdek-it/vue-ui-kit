import { mount } from '@vue/test-utils';
import PrimeVue from 'primevue/config';
import { afterEach, expect, it, vi } from 'vitest';
import { nextTick } from 'vue';
import * as primeBlocks from '../index';
import type { ExtraMessageProps } from './types';

let cleanup: (() => void) | undefined;

afterEach(() => {
  cleanup?.();
  cleanup = undefined;
  vi.useRealTimers();
});

function mountMessage(props: ExtraMessageProps = {}, slots = {}) {
  const wrapper = mount(primeBlocks.ExtraMessage, {
    global: { plugins: [PrimeVue] },
    props,
    slots,
  });
  cleanup = () => wrapper.unmount();
  return wrapper;
}

it('экспортируется из пакета и показывает информационное сообщение без кнопки закрытия', () => {
  expect(primeBlocks).toHaveProperty('ExtraMessage');
  const wrapper = mountMessage({ message: 'Готово' });
  const alert = wrapper.get('[role="alert"]');
  expect(alert.classes()).toContain('p-message-info');
  expect(alert.attributes('data-extra-message')).toBe('');
  expect(alert.attributes('aria-atomic')).toBe('true');
  expect(alert.text()).toBe('Готово');
  expect(alert.get('.ti-info-circle').attributes('aria-hidden')).toBe('true');
  expect(alert.find('button').exists()).toBe(false);
});

it.each([
  ['success', 'success', 'ti-circle-check'],
  ['warning', 'warn', 'ti-alert-triangle'],
  ['danger', 'error', 'ti-alert-circle'],
] as const)(
  'мапит severity %s для PrimeVue и подбирает иконку',
  (severity, prime, icon) => {
    const alert = mountMessage({ severity }).get('[role="alert"]');
    expect(alert.classes()).toContain(`p-message-${prime}`);
    expect(alert.find(`.${icon}`).exists()).toBe(true);
  }
);

it('переопределяет и скрывает иконку через icon', async () => {
  const wrapper = mountMessage({ icon: 'ti ti-package' });
  expect(wrapper.find('.ti-package').exists()).toBe(true);
  expect(wrapper.find('.ti-info-circle').exists()).toBe(false);
  await wrapper.setProps({ icon: '' });
  expect(wrapper.find('.p-message-icon').exists()).toBe(false);
});

it('скрывает пустой caption и оставляет содержимое слотов', async () => {
  const wrapper = mountMessage(
    { message: 'Важно', caption: 'Пояснение' },
    {
      content: '<a href="#details">Детали</a>',
      footer: '<span>Действия</span>',
    }
  );
  expect(wrapper.text()).toBe('ВажноПояснениеДеталиДействия');
  await wrapper.setProps({ caption: '' });
  expect(wrapper.find('.extra-message__caption').exists()).toBe(false);
  expect(wrapper.text()).toBe('ВажноДеталиДействия');
});

it.each(['small', 'base', 'large', 'xlarge'] as const)(
  'применяет ширину %s и режим fluid независимо',
  async (size) => {
    const wrapper = mountMessage({ size });
    expect(wrapper.classes()).toContain(`extra-message--${size}`);
    expect(wrapper.classes()).not.toContain('extra-message--fluid');
    await wrapper.setProps({ fluid: true });
    expect(wrapper.classes()).toContain('extra-message--fluid');
  }
);

it('закрывается нативной кнопкой с доступным именем и событием close', async () => {
  vi.useFakeTimers();
  const wrapper = mountMessage({ showClose: true, showTimer: true });
  const button = wrapper.get('button');
  expect(button.attributes('type')).toBe('button');
  expect(button.attributes('aria-label')).toBeTruthy();
  await button.trigger('click');
  expect(wrapper.find('[role="alert"]').exists()).toBe(false);
  vi.advanceTimersByTime(3000);
  expect(wrapper.emitted('close')).toEqual([[]]);
});

it('закрывается по таймеру через три секунды', async () => {
  vi.useFakeTimers();
  const wrapper = mountMessage({ showTimer: true });
  vi.advanceTimersByTime(2999);
  expect(wrapper.find('[role="alert"]').exists()).toBe(true);
  vi.advanceTimersByTime(1);
  await nextTick();
  expect(wrapper.find('[role="alert"]').exists()).toBe(false);
  expect(wrapper.emitted('close')).toEqual([[]]);
});

it('отменяет автозакрытие при выключении таймера', async () => {
  vi.useFakeTimers();
  const wrapper = mountMessage({ showTimer: true });
  await wrapper.setProps({ showTimer: false });
  vi.advanceTimersByTime(3000);
  expect(wrapper.find('[role="alert"]').exists()).toBe(true);
  expect(wrapper.emitted('close')).toBeUndefined();
});
