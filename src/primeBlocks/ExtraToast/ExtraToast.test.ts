import { mount } from '@vue/test-utils';
import { defineComponent, h, nextTick } from 'vue';
import { describe, expect, test, vi } from 'vitest';
import PrimeVue from 'primevue/config';
import ToastService from 'primevue/toastservice';
import ExtraToast from './ExtraToast.vue';
import { useExtraToast } from './useExtraToast';
import { ExtraToastService } from '@/services';

// Хост для вызова useExtraToast из setup-контекста (composable требует инстанс).
const ToastHost = defineComponent({
  components: { ExtraToast },
  props: {
    group: { type: String, default: 'test' },
    life: { type: Number, default: undefined },
  },
  setup() {
    const toast = useExtraToast();
    return { toast };
  },
  template: `<ExtraToast :group="group" :life="life" />`,
});

const mountHost = (group = 'test', props = {}) =>
  mount(ToastHost, {
    props: { group, ...props },
    global: { plugins: [PrimeVue, ToastService], stubs: { teleport: true } },
  });

describe('ExtraToast template precedence', () => {
  test('renders messageicon inside the default message and preserves message override', async () => {
    const wrapper = mount(ExtraToast, {
      props: { group: 'icon-test' },
      slots: { messageicon: '<span data-custom-icon>★</span>' },
      global: { plugins: [PrimeVue, ToastService], stubs: { teleport: true } },
    });
    const custom = mount(ExtraToast, {
      props: { group: 'message-test' },
      slots: {
        message: '<span data-message>Custom message</span>',
        messageicon: '<span data-custom-icon>★</span>',
      },
      global: { plugins: [PrimeVue, ToastService], stubs: { teleport: true } },
    });

    wrapper.vm.$.appContext.config.globalProperties.$toast.add({
      group: 'icon-test',
      severity: 'success',
      summary: 'Saved',
      detail: 'Details',
    });
    await nextTick();
    expect(wrapper.get('[data-custom-icon]').text()).toBe('★');
    expect(wrapper.get('.p-toast-summary').text()).toBe('Saved');
    expect(wrapper.find('.extra-toast__timer').exists()).toBe(true);
    wrapper.unmount();

    custom.vm.$.appContext.config.globalProperties.$toast.add({
      group: 'message-test',
      summary: 'Saved',
    });
    await nextTick();
    expect(custom.get('[data-message]').text()).toBe('Custom message');
    expect(custom.find('[data-custom-icon]').exists()).toBe(false);
    custom.unmount();
  });
});

describe('ExtraToastService export', () => {
  test('ExtraToastService реэкспортируется из пакета как Vue-плагин PrimeVue', () => {
    expect(ExtraToastService).toBe(ToastService);
    expect(typeof (ExtraToastService as { install?: unknown }).install).toBe(
      'function'
    );
  });
});

describe('ExtraToast спека: severity и текст', () => {
  test('спековые warning/danger маппятся на внутренние warn/error', async () => {
    const wrapper = mountHost('severity-map');

    wrapper.vm.toast.add({
      group: 'severity-map',
      severity: 'warning',
      message: 'W',
    });
    await nextTick();
    expect(wrapper.get('.p-toast-message').classes()).toContain(
      'p-toast-message-warn'
    );

    wrapper.vm.toast.add({
      group: 'severity-map',
      severity: 'danger',
      message: 'D',
    });
    await nextTick();
    expect(wrapper.findAll('.p-toast-message')[1].classes()).toContain(
      'p-toast-message-error'
    );
    wrapper.unmount();
  });

  test('message/caption рендерятся в summary/detail', async () => {
    const wrapper = mountHost('text');
    wrapper.vm.toast.add({
      group: 'text',
      severity: 'info',
      message: 'Заголовок',
      caption: 'Подробности',
    });
    await nextTick();
    expect(wrapper.get('.p-toast-summary').text()).toBe('Заголовок');
    expect(wrapper.get('.p-toast-detail').text()).toBe('Подробности');
    wrapper.unmount();
  });

  test('upstream-имена не входят в публичный API', async () => {
    // Проверка типом: объект с upstream-полями не соответствует
    // ExtraToastMessageOptions (summary/detail/closable/timer убраны).
    const invalid = {
      group: 'compat',
      severity: 'warn',
      summary: 'S',
      detail: 'D',
      closable: true,
    } as never as Parameters<ReturnType<typeof useExtraToast>['add']>[0];
    const wrapper = mountHost('compat');
    wrapper.vm.toast.add(invalid);
    await nextTick();
    // severity 'warn' не входит в спеку — upstream-имена не принимаются.
    expect(wrapper.get('.p-toast-message').classes()).not.toContain(
      'p-toast-message-warn'
    );
    expect(wrapper.get('.p-toast-summary').text()).not.toBe('S');
    wrapper.unmount();
  });
});

describe('ExtraToast спека: showTimer/showClose/onClose', () => {
  test('проп life компонента — дефолт таймера; переопределяется полем life', async () => {
    vi.useFakeTimers();
    const wrapper = mountHost('container-life', { life: 1_000 });

    // Сообщение без явного life получает контейнерный дефолт 1000.
    wrapper.vm.toast.add({
      group: 'container-life',
      severity: 'info',
      message: 'Default',
    });
    await nextTick();
    await vi.advanceTimersByTime(999);
    await nextTick();
    expect(wrapper.get('.p-toast-summary').text()).toBe('Default');
    await vi.advanceTimersByTime(2);
    await nextTick();
    expect(wrapper.find('.p-toast-summary').exists()).toBe(false);

    // Явный life сообщения переопределяет дефолт контейнера.
    wrapper.vm.toast.add({
      group: 'container-life',
      severity: 'info',
      message: 'Override',
      life: 200,
    });
    await nextTick();
    await vi.advanceTimersByTime(199);
    await nextTick();
    expect(wrapper.get('.p-toast-summary').text()).toBe('Override');
    await vi.advanceTimersByTime(2);
    await nextTick();
    expect(wrapper.find('.p-toast-summary').exists()).toBe(false);

    // showTimer: false — контейнерный дефолт не применяется (sticky).
    wrapper.vm.toast.add({
      group: 'container-life',
      severity: 'success',
      message: 'Sticky',
      showTimer: false,
    });
    await nextTick();
    await vi.advanceTimersByTime(10_000);
    await nextTick();
    expect(wrapper.get('.p-toast-summary').text()).toBe('Sticky');

    wrapper.unmount();
    vi.useRealTimers();
  });

  test('showTimer: false — sticky; по умолчанию таймер 5000 мс', async () => {
    vi.useFakeTimers();
    const wrapper = mountHost('timer');

    wrapper.vm.toast.add({
      group: 'timer',
      severity: 'success',
      message: 'Sticky',
      showClose: true,
      showTimer: false,
    });
    await nextTick();
    expect(wrapper.get('.p-toast-summary').text()).toBe('Sticky');

    await vi.advanceTimersByTime(10_000);
    await nextTick();
    expect(wrapper.get('.p-toast-summary').text()).toBe('Sticky');

    wrapper.vm.toast.add({ group: 'timer', severity: 'info', message: 'Auto' });
    await nextTick();
    expect(wrapper.findAll('.p-toast-summary')).toHaveLength(2);

    await vi.advanceTimersByTime(4_999);
    await nextTick();
    expect(wrapper.findAll('.p-toast-summary')).toHaveLength(2);

    await vi.advanceTimersByTime(2);
    await nextTick();
    expect(wrapper.findAll('.p-toast-summary')).toHaveLength(1);
    expect(wrapper.get('.p-toast-summary').text()).toBe('Sticky');

    wrapper.unmount();
    vi.useRealTimers();
  });

  test('showClose: true рисует кнопку закрытия; onClose срабатывает при закрытии', async () => {
    const wrapper = mountHost('close-cb');
    const onClose = vi.fn();

    wrapper.vm.toast.add({
      group: 'close-cb',
      severity: 'success',
      message: 'Closable',
      showClose: true,
      showTimer: false,
      onClose,
    });
    await nextTick();
    expect(wrapper.find('.p-toast-close-button').exists()).toBe(true);

    await wrapper.get('.p-toast-close-button').trigger('click');
    await nextTick();
    expect(wrapper.find('.p-toast-summary').exists()).toBe(false);
    expect(onClose).toHaveBeenCalledTimes(1);
    wrapper.unmount();
  });
});

describe('ExtraToast спека: слоты content/footer', () => {
  test('слоты content и footer рендерятся в сообщении', async () => {
    const wrapper = mount(ExtraToast, {
      props: { group: 'content' },
      slots: {
        content: ({ message }: { message: { summary?: string } }) =>
          h('div', { 'data-content': true }, `Контент: ${message.summary}`),
        footer: () => h('div', { 'data-footer': true }, 'Футер'),
      },
      global: { plugins: [PrimeVue, ToastService], stubs: { teleport: true } },
    });
    wrapper.vm.$.appContext.config.globalProperties.$toast.add({
      group: 'content',
      severity: 'info',
      summary: 'Заголовок',
      detail: 'Подробности',
    });
    await nextTick();
    expect(wrapper.get('[data-content]').text()).toBe('Контент: Заголовок');
    const footer = wrapper.get('.p-toast-footer');
    expect(footer.find('[data-footer]').text()).toBe('Футер');
    wrapper.unmount();
  });

  test('без слотов content/footer в сообщении нет их контейнеров', async () => {
    const wrapper = mountHost('no-slots');
    wrapper.vm.toast.add({
      group: 'no-slots',
      severity: 'info',
      message: 'M',
    });
    await nextTick();
    expect(wrapper.get('.p-toast-summary').text()).toBe('M');
    expect(wrapper.find('.p-toast-footer').exists()).toBe(false);
    wrapper.unmount();
  });
});

describe('ExtraToast size (макет: sizes 27722:152848)', () => {
  test('дефолт — base (304px, токен toast.root.width)', async () => {
    const wrapper = mount(ExtraToast, {
      props: { group: 'size-default' },
      global: { plugins: [PrimeVue, ToastService], stubs: { teleport: true } },
    });
    wrapper.vm.$.appContext.config.globalProperties.$toast.add({
      group: 'size-default',
      summary: 'B',
    });
    await nextTick();
    expect(wrapper.find('.extra-toast--base').exists()).toBe(true);
    wrapper.unmount();
  });

  test('size=small переключает класс extra-toast--small', async () => {
    const wrapper = mount(ExtraToast, {
      props: { group: 'size-small', size: 'small' },
      global: { plugins: [PrimeVue, ToastService], stubs: { teleport: true } },
    });
    wrapper.vm.$.appContext.config.globalProperties.$toast.add({
      group: 'size-small',
      summary: 'S',
    });
    await nextTick();
    expect(wrapper.find('.extra-toast--small').exists()).toBe(true);
    expect(wrapper.find('.extra-toast--base').exists()).toBe(false);
    wrapper.unmount();
  });
});

describe('ExtraToast severity secondary (макет)', () => {
  test('secondary рендерит p-toast-message-secondary и дефолт иконки', async () => {
    const wrapper = mountHost('secondary');
    wrapper.vm.toast.add({
      group: 'secondary',
      severity: 'secondary',
      message: 'S',
    });
    await nextTick();
    expect(wrapper.find('.p-toast-message-secondary').exists()).toBe(true);
    expect(wrapper.find('.p-toast-message-icon').exists()).toBe(true);
    wrapper.unmount();
  });

  test('severity по умолчанию — secondary (макет)', async () => {
    const wrapper = mountHost('default-severity');
    wrapper.vm.toast.add({ group: 'default-severity', message: 'D' });
    await nextTick();
    expect(wrapper.find('.p-toast-message-secondary').exists()).toBe(true);
    expect(wrapper.find('.p-toast-message-info').exists()).toBe(false);
    wrapper.unmount();
  });
});

describe('ExtraToast макет 2026-12: полоса таймера, медиа, fluid', () => {
  test('полоса таймера рендерится для сообщения с life и отсутствует у sticky', async () => {
    const wrapper = mountHost('timer-bar');
    wrapper.vm.toast.add({
      group: 'timer-bar',
      severity: 'info',
      message: 'M',
      life: 1_000,
    });
    await nextTick();
    const bar = wrapper.find('.extra-toast__timer');
    expect(bar.exists()).toBe(true);
    expect(bar.find('.extra-toast__timer-track').exists()).toBe(true);
    expect(bar.find('.extra-toast__timer-fill').attributes('style')).toContain(
      '1000ms'
    );

    wrapper.vm.toast.add({
      group: 'timer-bar',
      severity: 'success',
      message: 'S',
      showTimer: false,
    });
    await nextTick();
    const bars = wrapper.findAll('.extra-toast__timer');
    expect(bars).toHaveLength(1);
    wrapper.unmount();
  });

  test('image рендерится вместо иконки; showIcon: false скрывает медиа', async () => {
    const wrapper = mountHost('media');
    wrapper.vm.toast.add({
      group: 'media',
      severity: 'info',
      message: 'M',
      image: 'https://example.com/pic.png',
    });
    await nextTick();
    expect(wrapper.find('img.extra-toast__image').attributes('src')).toBe(
      'https://example.com/pic.png'
    );
    expect(
      wrapper.find('.extra-toast__media img.extra-toast__image').exists()
    ).toBe(true);
    expect(wrapper.find('.p-toast-message-icon').exists()).toBe(false);

    wrapper.vm.toast.add({
      group: 'media',
      severity: 'info',
      message: 'No icon',
      showIcon: false,
    });
    await nextTick();
    const icons = wrapper.findAll('.p-toast-message-icon');
    const images = wrapper.findAll('img.extra-toast__image');
    expect(icons).toHaveLength(0);
    expect(images).toHaveLength(1);
    wrapper.unmount();
  });

  test('проп fluid добавляет модификатор extra-toast--fluid', async () => {
    const wrapper = mount(ExtraToast, {
      props: { group: 'fluid', fluid: true },
      global: { plugins: [PrimeVue, ToastService], stubs: { teleport: true } },
    });
    wrapper.vm.$.appContext.config.globalProperties.$toast.add({
      group: 'fluid',
      summary: 'F',
    });
    await nextTick();
    expect(wrapper.find('.extra-toast--fluid').exists()).toBe(true);
    wrapper.unmount();
  });
});
