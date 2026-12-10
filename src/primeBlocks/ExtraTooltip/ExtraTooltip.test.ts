import { mount } from '@vue/test-utils';
import PrimeVue from 'primevue/config';
import { afterEach, expect, it, vi } from 'vitest';
import { h } from 'vue';
import * as primeBlocks from '../index';

const overlay = () => document.body.querySelector('[role="tooltip"]');

let cleanup: (() => void) | undefined;

afterEach(() => {
  cleanup?.();
  cleanup = undefined;
  document.body
    .querySelectorAll('[role="tooltip"]')
    .forEach((el) => el.remove());
  vi.useRealTimers();
});

it('показывает подсказку справа при наведении на элемент слота', async () => {
  vi.useFakeTimers();
  expect(primeBlocks).toHaveProperty('ExtraTooltip');
  const wrapper = mount(primeBlocks.ExtraTooltip, {
    attachTo: document.body,
    global: { plugins: [PrimeVue] },
    props: { text: 'Текст подсказки' },
    slots: { default: () => h('button', 'Триггер') },
  });
  cleanup = () => wrapper.unmount();

  await wrapper.get('button').trigger('mouseenter');
  vi.advanceTimersByTime(0);

  expect(overlay()?.textContent).toBe('Текст подсказки');
  expect(overlay()?.classList.contains('p-tooltip-right')).toBe(true);
});

it('показывает подсказку сверху по фокусу, а не по наведению', async () => {
  vi.useFakeTimers();
  const wrapper = mount(primeBlocks.ExtraTooltip, {
    attachTo: document.body,
    global: { plugins: [PrimeVue] },
    props: { text: 'Текст подсказки', position: 'top', event: 'focus' },
    slots: { default: () => h('button', 'Триггер') },
  });
  cleanup = () => wrapper.unmount();
  const trigger = wrapper.get('button');

  await trigger.trigger('mouseenter');
  vi.advanceTimersByTime(0);
  expect(overlay()).toBeNull();

  await trigger.trigger('focus');
  vi.advanceTimersByTime(0);
  expect(overlay()?.classList.contains('p-tooltip-top')).toBe(true);

  await trigger.trigger('keydown', { code: 'Escape' });
  vi.advanceTimersByTime(0);
  expect(overlay()).toBeNull();
});

it('применяет задержки показа и скрытия независимо', async () => {
  vi.useFakeTimers();
  const wrapper = mount(primeBlocks.ExtraTooltip, {
    attachTo: document.body,
    global: { plugins: [PrimeVue] },
    props: { text: 'Текст подсказки', showDelay: 100, hideDelay: 200 },
    slots: { default: () => h('button', 'Триггер') },
  });
  cleanup = () => wrapper.unmount();
  const trigger = wrapper.get('button');

  await trigger.trigger('mouseenter');
  vi.advanceTimersByTime(99);
  expect(overlay()).toBeNull();
  vi.advanceTimersByTime(1);
  expect(overlay()?.textContent).toBe('Текст подсказки');

  await trigger.trigger('mouseleave');
  vi.advanceTimersByTime(199);
  expect(overlay()).not.toBeNull();
  vi.advanceTimersByTime(1);
  expect(overlay()).toBeNull();
});

it('меняет событие без перемонтирования триггера и старого слушателя', async () => {
  vi.useFakeTimers();
  const wrapper = mount(primeBlocks.ExtraTooltip, {
    attachTo: document.body,
    global: { plugins: [PrimeVue] },
    props: { text: 'Текст подсказки' },
    slots: { default: () => h('button', 'Триггер') },
  });
  cleanup = () => wrapper.unmount();
  const trigger = wrapper.get('button');

  await wrapper.setProps({ event: 'focus' });
  expect(wrapper.get('button').element).toBe(trigger.element);

  await trigger.trigger('mouseenter');
  vi.advanceTimersByTime(0);
  expect(overlay()).toBeNull();

  await trigger.trigger('focus');
  vi.advanceTimersByTime(0);
  expect(overlay()?.textContent).toBe('Текст подсказки');
});

it('связывает подсказку с триггером, сохраняя исходное описание', async () => {
  vi.useFakeTimers();
  const wrapper = mount(primeBlocks.ExtraTooltip, {
    attachTo: document.body,
    global: { plugins: [PrimeVue] },
    props: { text: 'Текст подсказки', event: 'focus' },
    slots: {
      default: () => h('button', { 'aria-describedby': 'help' }, 'Триггер'),
    },
  });
  cleanup = () => wrapper.unmount();
  const trigger = wrapper.get('button');

  await trigger.trigger('focus');
  vi.advanceTimersByTime(0);
  expect(trigger.attributes('aria-describedby')).toBe(`help ${overlay()?.id}`);
  await trigger.trigger('blur');
  vi.advanceTimersByTime(0);
  expect(trigger.attributes('aria-describedby')).toBe('help');
});

it('при быстром повторном наведении сохраняет одну подсказку и удаляет её при размонтировании', async () => {
  vi.useFakeTimers();
  const wrapper = mount(primeBlocks.ExtraTooltip, {
    attachTo: document.body,
    global: { plugins: [PrimeVue] },
    props: { text: 'Текст подсказки', showDelay: 100, hideDelay: 300 },
    slots: { default: () => h('button', 'Триггер') },
  });
  cleanup = () => wrapper.unmount();
  const trigger = wrapper.get('button');

  await trigger.trigger('mouseenter');
  vi.advanceTimersByTime(100);
  await trigger.trigger('mouseleave');
  await trigger.trigger('mouseenter');
  vi.advanceTimersByTime(300);
  expect(document.body.querySelectorAll('[role="tooltip"]')).toHaveLength(1);

  wrapper.unmount();
  cleanup = undefined;
  vi.advanceTimersByTime(300);
  expect(overlay()).toBeNull();
});

it('обновляет открытую подсказку без потери фокуса и ложных событий размонтирования', async () => {
  vi.useFakeTimers();
  const unmounted = vi.fn();
  const wrapper = mount(primeBlocks.ExtraTooltip, {
    attachTo: document.body,
    global: {
      plugins: [
        [
          PrimeVue,
          {
            pt: {
              directives: { tooltip: { hooks: { onUnmounted: unmounted } } },
            },
          },
        ],
      ],
    },
    props: { text: 'Исходный текст', event: 'focus' },
    slots: { default: () => h('button', 'Триггер') },
  });
  cleanup = () => wrapper.unmount();
  const trigger = wrapper.get('button');
  trigger.element.focus();
  vi.advanceTimersByTime(0);
  expect(overlay()?.textContent).toBe('Исходный текст');

  await wrapper.setProps({ text: 'Новый текст' });
  vi.advanceTimersByTime(0);
  expect(document.activeElement).toBe(trigger.element);
  expect(overlay()?.textContent).toBe('Новый текст');
  expect(unmounted).not.toHaveBeenCalled();
});

it('не открывает подсказку снова, когда триггер уже потерял фокус', async () => {
  vi.useFakeTimers();
  const wrapper = mount(primeBlocks.ExtraTooltip, {
    attachTo: document.body,
    global: { plugins: [PrimeVue] },
    props: { text: 'Исходный текст', event: 'focus', hideDelay: 200 },
    slots: { default: () => h('button', 'Триггер') },
  });
  cleanup = () => wrapper.unmount();
  const trigger = wrapper.get('button');
  trigger.element.focus();
  vi.advanceTimersByTime(0);
  trigger.element.blur();
  expect(overlay()).not.toBeNull();

  await wrapper.setProps({ text: 'Новый текст' });
  vi.advanceTimersByTime(200);
  expect(overlay()).toBeNull();
});

it('при event=both показывает подсказку и по наведению, и по фокусу', async () => {
  vi.useFakeTimers();
  const wrapper = mount(primeBlocks.ExtraTooltip, {
    attachTo: document.body,
    global: { plugins: [PrimeVue] },
    props: { text: 'Текст подсказки', event: 'both' },
    slots: { default: () => h('button', 'Триггер') },
  });
  cleanup = () => wrapper.unmount();
  const trigger = wrapper.get('button');

  await trigger.trigger('mouseenter');
  vi.advanceTimersByTime(0);
  expect(overlay()?.textContent).toBe('Текст подсказки');
  await trigger.trigger('mouseleave');
  vi.advanceTimersByTime(0);
  expect(overlay()).toBeNull();

  await trigger.trigger('focus');
  vi.advanceTimersByTime(0);
  expect(overlay()?.textContent).toBe('Текст подсказки');
  await trigger.trigger('blur');
  vi.advanceTimersByTime(0);
  expect(overlay()).toBeNull();
});

it('не показывает подсказку при tooltipDisabled и показывает после включения', async () => {
  vi.useFakeTimers();
  const wrapper = mount(primeBlocks.ExtraTooltip, {
    attachTo: document.body,
    global: { plugins: [PrimeVue] },
    props: { text: 'Текст подсказки', tooltipDisabled: true },
    slots: { default: () => h('button', 'Триггер') },
  });
  cleanup = () => wrapper.unmount();
  const trigger = wrapper.get('button');

  await trigger.trigger('mouseenter');
  vi.advanceTimersByTime(0);
  expect(overlay()).toBeNull();

  await wrapper.setProps({ tooltipDisabled: false });
  await trigger.trigger('mouseenter');
  vi.advanceTimersByTime(0);
  expect(overlay()?.textContent).toBe('Текст подсказки');
});

it('директива vExtraTooltip принимает строковое значение', async () => {
  vi.useFakeTimers();
  const wrapper = mount(
    {
      directives: { extraTooltip: primeBlocks.vExtraTooltip },
      template: '<button v-extra-tooltip="\'Просто строка\'">Триггер</button>',
    },
    { attachTo: document.body, global: { plugins: [PrimeVue] } }
  );
  cleanup = () => wrapper.unmount();

  await wrapper.get('button').trigger('mouseenter');
  vi.advanceTimersByTime(0);
  expect(overlay()?.textContent).toBe('Просто строка');
  expect(overlay()?.classList.contains('extra-tooltip')).toBe(true);
});

it('директива vExtraTooltip принимает text в объекте опций', async () => {
  vi.useFakeTimers();
  const wrapper = mount(
    {
      directives: { extraTooltip: primeBlocks.vExtraTooltip },
      template:
        '<button v-extra-tooltip.top="{ text: \'Спековое имя\', showDelay: 100 }">Триггер</button>',
    },
    { attachTo: document.body, global: { plugins: [PrimeVue] } }
  );
  cleanup = () => wrapper.unmount();
  const trigger = wrapper.get('button');

  await trigger.trigger('mouseenter');
  vi.advanceTimersByTime(99);
  expect(overlay()).toBeNull();
  vi.advanceTimersByTime(1);
  expect(overlay()?.textContent).toBe('Спековое имя');
  expect(overlay()?.classList.contains('p-tooltip-top')).toBe(true);
});

it('директива vExtraTooltip экспортируется и показывает подсказку', async () => {
  vi.useFakeTimers();
  expect(primeBlocks).toHaveProperty('vExtraTooltip');
  const wrapper = mount(
    {
      directives: { extraTooltip: primeBlocks.vExtraTooltip },
      template:
        '<button v-extra-tooltip.top="{ value: \'Из директивы\' }">Триггер</button>',
    },
    { attachTo: document.body, global: { plugins: [PrimeVue] } }
  );
  cleanup = () => wrapper.unmount();

  await wrapper.get('button').trigger('mouseenter');
  vi.advanceTimersByTime(0);
  expect(overlay()?.textContent).toBe('Из директивы');
  expect(overlay()?.classList.contains('p-tooltip-top')).toBe(true);
  expect(overlay()?.classList.contains('extra-tooltip')).toBe(true);
});
