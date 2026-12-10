import { mount } from '@vue/test-utils';
import { nextTick } from 'vue';
import { describe, expect, test, vi } from 'vitest';
import PrimeVue from 'primevue/config';
import ToastService, { type ToastServiceMethods } from 'primevue/toastservice';
import ExtraToast from './ExtraToast.vue';
import { toastService } from '@/services';

const addMessage = (
  wrapper: ReturnType<typeof mount<typeof ExtraToast>>,
  message: Record<string, unknown>
) => {
  (
    wrapper.vm.$.appContext.config.globalProperties
      .$toast as ToastServiceMethods
  ).add(message);
};

describe('ExtraToast template precedence', () => {
  test('renders messageicon inside the default message and preserves message override', async () => {
    const wrapper = mount(ExtraToast, {
      props: { group: 'icon-test' },
      slots: { messageicon: '<span data-custom-icon>★</span>' },
      global: { plugins: [PrimeVue, ToastService], stubs: { teleport: true } },
    });
    (
      wrapper.vm.$.appContext.config.globalProperties
        .$toast as ToastServiceMethods
    ).add({
      group: 'icon-test',
      severity: 'success',
      summary: 'Saved',
      detail: 'Details',
    });
    await nextTick();
    expect(wrapper.get('[data-custom-icon]').text()).toBe('★');
    expect(wrapper.get('.p-toast-summary').text()).toBe('Saved');
    expect(wrapper.find('.extra-toast__accent-line').exists()).toBe(true);
    wrapper.unmount();
    const custom = mount(ExtraToast, {
      props: { group: 'message-test' },
      slots: {
        message: '<span data-message>Custom message</span>',
        messageicon: '<span data-custom-icon>★</span>',
      },
      global: { plugins: [PrimeVue, ToastService], stubs: { teleport: true } },
    });
    (
      custom.vm.$.appContext.config.globalProperties
        .$toast as ToastServiceMethods
    ).add({ group: 'message-test', summary: 'Saved' });
    await nextTick();
    expect(custom.get('[data-message]').text()).toBe('Custom message');
    expect(custom.find('[data-custom-icon]').exists()).toBe(false);
    custom.unmount();
  });
});

describe('toastService export', () => {
  test('toastService реэкспортируется из пакета как Vue-плагин PrimeVue', () => {
    expect(toastService).toBe(ToastService);
    expect(typeof (toastService as { install?: unknown }).install).toBe(
      'function'
    );
  });
});

describe('ExtraToast sticky и автозакрытие', () => {
  test('сообщение без life не автозакрывается, с life закрывается по таймеру', async () => {
    vi.useFakeTimers();
    const wrapper = mount(ExtraToast, {
      props: { group: 'life-test' },
      global: { plugins: [PrimeVue, ToastService], stubs: { teleport: true } },
    });

    addMessage(wrapper, {
      group: 'life-test',
      severity: 'success',
      summary: 'Sticky',
      detail: 'Без таймера',
    });
    await nextTick();
    expect(wrapper.get('.p-toast-summary').text()).toBe('Sticky');

    await vi.advanceTimersByTime(10_000);
    await nextTick();
    expect(wrapper.get('.p-toast-summary').text()).toBe('Sticky');

    addMessage(wrapper, {
      group: 'life-test',
      severity: 'info',
      summary: 'Auto',
      life: 1_000,
    });
    await nextTick();
    expect(wrapper.findAll('.p-toast-summary')).toHaveLength(2);

    await vi.advanceTimersByTime(1_100);
    await nextTick();
    expect(wrapper.findAll('.p-toast-summary')).toHaveLength(1);
    expect(wrapper.get('.p-toast-summary').text()).toBe('Sticky');

    wrapper.unmount();
    vi.useRealTimers();
  });

  test('sticky-сообщение закрывается кнопкой при closable: true', async () => {
    const wrapper = mount(ExtraToast, {
      props: { group: 'close-test' },
      global: { plugins: [PrimeVue, ToastService], stubs: { teleport: true } },
    });

    addMessage(wrapper, {
      group: 'close-test',
      severity: 'success',
      summary: 'Sticky',
      closable: true,
    });
    await nextTick();
    expect(wrapper.find('.p-toast-close-button').exists()).toBe(true);

    await wrapper.get('.p-toast-close-button').trigger('click');
    await nextTick();
    expect(wrapper.find('.p-toast-summary').exists()).toBe(false);

    wrapper.unmount();
  });
});
