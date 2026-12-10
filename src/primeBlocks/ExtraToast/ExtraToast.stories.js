import { ExtraToast } from '@/primeBlocks';
import { extraToastSpec } from './spec';
import { buildStoryParameters } from '../storybook/storyMeta';
import { useExtraToast } from './useExtraToast';
import { liveToastVisualAudit } from './visualAudit';

import {
  Template,
  TemplateBasic,
  TemplateCloseButton,
  TemplateCustomContentWithCloseButton,
  TemplateWithContent,
  TemplateWidth,
  TemplatePosition,
  TemplateSticky,
} from './ExtraToast.template';

const meta = {
  title: 'Extra/ExtraToast',
  id: 'prime-messages-extratoast',
  component: ExtraToast,
  tags: ['autodocs'],
  parameters: buildStoryParameters(extraToastSpec),
  argTypes: {
    position: {
      control: 'select',
      options: [
        'top-right',
        'top-left',
        'top-center',
        'bottom-right',
        'bottom-left',
        'bottom-center',
        'center',
      ],
      description: 'Позиция тоста на экране.',
      table: {
        category: 'Props',
        type: {
          summary:
            "'top-right' | 'top-left' | 'top-center' | 'bottom-right' | 'bottom-left' | 'bottom-center' | 'center'",
        },
      },
    },
    group: {
      control: 'text',
      description:
        'Идентификатор группы тостов для адресной отправки сообщений.',
      table: {
        category: 'Props',
        type: { summary: 'string' },
      },
    },
    life: {
      control: 'number',
      description: 'Время (мс) до автоматического закрытия тоста.',
      table: {
        category: 'Props',
        type: { summary: 'number' },
      },
    },
    width: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xlg'],
      description: 'Ширина тоста на экране.',
      table: {
        category: 'Props',
        type: { summary: "'sm' | 'md' | 'lg' | 'xlg'" },
      },
    },
  },
  args: {
    position: 'top-right',
    group: 'basic',
    life: 5000,
    width: 'md',
  },
};

export default meta;

export const VisualAudit = liveToastVisualAudit;

export const Default = {
  name: 'ExtraToast',
  render: TemplateBasic,
  args: {
    group: 'basic',
    position: 'top-right',
    life: 5_000,
  },
  parameters: {
    docs: {
      source: {
        language: 'html',
        code: `
<script setup lang="ts">
import { ExtraToast, useExtraToast } from '@cdek-it/vue-ui-kit';

const toast = useExtraToast();

const showToast = () => {
  toast.add({
    severity: 'info',
    summary: 'Заголовок сообщения',
    detail: 'Дополнительная информация',
    life: 5_000, // мс
  });
};
</script>

<template>
  <div>
    <ExtraToast />
    <ExtraButton label="Показать toast" @click="showToast" />
  </div>
</template>
        `,
      },
    },
  },
};

export const Severity = {
  render: Template,
  args: {
    group: 'severity',
    position: 'top-right',
    life: 5_000,
  },
  parameters: {
    docs: {
      source: {
        language: 'html',
        code: `
<script setup lang="ts">
import { ExtraToast, useExtraToast } from '@cdek-it/vue-ui-kit';

const toast = useExtraToast();

// severity: 'success' | 'info' | 'warn' | 'error'
const showToast = (severity) => {
  toast.add({
    severity,
    summary: 'Заголовок сообщения',
    detail: 'Дополнительная информация',
    life: 5_000, // мс
  });
};
</script>

<template>
  <div>
    <ExtraToast />
    <ExtraButton label="Показать toast: Успех" @click="showToast('success')" />
    <ExtraButton label="Показать toast: Информация" @click="showToast('info')" />
    <ExtraButton label="Показать toast: Предупреждение" @click="showToast('warn')" />
    <ExtraButton label="Показать toast: Ошибка" @click="showToast('error')" />
  </div>
</template>
        `,
      },
    },
  },
};

export const Sticky = {
  render: TemplateSticky,
  args: {
    group: 'sticky',
    position: 'top-right',
  },
  parameters: {
    docs: {
      source: {
        language: 'html',
        code: `
<script setup lang="ts">
import { ExtraToast, useExtraToast } from '@cdek-it/vue-ui-kit';

const toast = useExtraToast();

const showToast = () => {
  toast.add({
    severity: 'success',
    summary: 'Несгораемое уведомление',
    detail: 'Не закроется само — закройте кнопкой справа',
    closable: true, // обязательно: иначе sticky-уведомление нельзя закрыть
    // life не передаётся — сообщение остаётся на экране до закрытия пользователем
  });
};
</script>

<template>
  <div>
    <ExtraToast />
    <ExtraButton label="Показать несгораемый toast" @click="showToast" />
  </div>
</template>
        `,
      },
    },
  },
};

export const DefaultButton = {
  name: 'ExtraToast / Closable',
  render: TemplateCloseButton,
  args: {
    group: 'basic-button',
    position: 'top-right',
    life: 5_000,
  },
  parameters: {
    docs: {
      source: {
        language: 'html',
        code: `
<script setup lang="ts">
import { ExtraToast, useExtraToast } from '@cdek-it/vue-ui-kit';

const toast = useExtraToast();

const showToast = () => {
  toast.add({
    severity: 'info',
    summary: 'Заголовок сообщения',
    detail: 'Дополнительная информация',
    life: 5_000,
    closable: true, // по умолчанию false
  });
};
</script>

<template>
  <div>
    <ExtraToast />
    <ExtraButton label="Показать toast" @click="showToast" />
  </div>
</template>
        `,
      },
    },
  },
};

export const WithContent = {
  render: TemplateWithContent,
  args: {
    group: 'content',
    position: 'top-right',
    life: 5_000,
  },
  parameters: {
    docs: {
      source: {
        language: 'html',
        code: `
<script setup lang="ts">
import { ExtraToast, useExtraToast } from '@cdek-it/vue-ui-kit';
import { IconCircleCheck } from '@tabler/icons-vue'; // Указано для примера.

const toast = useExtraToast();

const showToast = () => {
  toast.add({
    severity: 'info',
    summary: 'Заголовок сообщения',
    detail: 'Дополнительная информация',
    icon: 'ti-circle-info',
    life: 5_000,
  });
};
</script>

<template>
  <div>
    <ExtraToast>
      <template #container="{ message }">
        <div class="p-toast-message-content">
          <div class="extra-toast__accent-line"></div>
          <!-- Можно указать через icon или через как IconCircleCheck. -->
          <!-- В случае использования иконки как IconCircleCheck, то icon в конфиге не указываем. -->
          <i :class="'p-toast-message-icon ti ' + message.icon"></i>
          <div class="p-toast-message-text">
            <span class="p-toast-summary">{{ message.summary }}</span>
            <div class="p-toast-detail">{{ message.detail }}</div>
            <div class="mt-4">
              <div class="text-sm">Дополнительный контент</div>
            </div>
            <div class="flex gap-2 mt-2">
              <div class="text-sm">Ячейка 1</div>
              <div class="text-sm">Ячейка 2</div>
            </div>
          </div>
        </div>
      </template>
    </ExtraToast>
    <ExtraButton label="Показать toast" @click="showToast" />
  </div>
</template>
        `,
      },
    },
  },
};

export const WithContentAndCloseButton = {
  render: TemplateCustomContentWithCloseButton,
  args: {
    group: 'content-close-button',
    life: 5_000,
  },
  parameters: {
    docs: {
      source: {
        language: 'html',
        code: `
<script setup lang="ts">
import { ExtraToast, useExtraToast } from '@cdek-it/vue-ui-kit';

const toast = useExtraToast();

const showToast = () => {
  toast.add({
    severity: 'info',
    summary: 'Заголовок сообщения',
    detail: 'Дополнительная информация',
    icon: 'ti-circle-info',
    life: 5_000,
  });
};
</script>

<template>
  <div>
     <ExtraToast>
      <template #container="{ message, closeCallback }">
        <div class="p-toast-message-content">
          <div class="extra-toast__accent-line"></div>
          <i :class="'p-toast-message-icon ti ' + message.icon"></i>
          <div class="p-toast-message-text">
            <span class="p-toast-summary">{{ message.summary }}</span>
            <div class="p-toast-detail">{{ message.detail }}</div>
          </div>
          <button
            class="p-button p-component p-button-text p-toast-close-button"
            type="button"
            @click="closeCallback"
            >
              <span class="p-button-icon ti ti-x"></span>
          </button>
        </div>
      </template>
    </ExtraToast>
    <ExtraButton label="Показать toast" @click="showToast" />
  </div>
</template>
        `,
      },
    },
  },
};

export const Width = {
  render: TemplateWidth,
  args: {
    group: 'width-preview',
    position: 'top-right',
    life: 5_000,
  },
  parameters: {
    docs: {
      source: {
        language: 'html',
        code: `
<script setup lang="ts">
import { ExtraToast, useExtraToast } from '@cdek-it/vue-ui-kit';

const toast = useExtraToast();

const showToast = () => {
  toast.add({
    severity: 'info',
    summary: 'Заголовок сообщения',
    detail: 'Дополнительная информация',
    life: 5_000,
  });
};
</script>

<template>
  <div>
    <ExtraToast width="sm" />
    <ExtraButton label="Показать уведомление" @click="showToast" />
  </div>
</template>
        `,
      },
    },
  },
};

export const Position = {
  render: TemplatePosition,
  parameters: {
    docs: {
      source: {
        language: 'html',
        code: `
<script setup lang="ts">
import { ExtraToast, useExtraToast } from '@cdek-it/vue-ui-kit';

const toast = useExtraToast();

const showToast = (position) => {
  toast.add({
    severity: 'info',
    summary: 'Заголовок сообщения',
    detail: 'Позиция: ' + position,
    life: 5_000,
    group: position,
  });
};
</script>

<template>
  <ExtraToast position="top-left" group="top-left" />
  <ExtraToast position="top-center" group="top-center" />
  <ExtraToast position="top-right" group="top-right" />
  <ExtraToast position="bottom-left" group="bottom-left" />
  <ExtraToast position="bottom-center" group="bottom-center" />
  <ExtraToast position="bottom-right" group="bottom-right" />

  <ExtraButton label="Вверх слева" @click="showToast('top-left')" />
  <ExtraButton label="Вверх по центру" @click="showToast('top-center')" />
  <ExtraButton label="Вверх справа" @click="showToast('top-right')" />
  <ExtraButton label="Вниз слева" @click="showToast('bottom-left')" />
  <ExtraButton label="Вниз по центру" @click="showToast('bottom-center')" />
  <ExtraButton label="Вниз справа" @click="showToast('bottom-right')" />
</template>
        `,
      },
    },
  },
};

export const MessageIconSlot = {
  render: () => ({
    components: { ExtraToast },
    setup() {
      const toast = useExtraToast();
      const show = () => {
        toast.removeGroup('custom-message-icon');
        toast.add({
          group: 'custom-message-icon',
          severity: 'success',
          summary: 'Сохранено',
          detail: 'Пользовательская иконка со стандартным содержимым',
          closable: true,
          life: 60000,
        });
      };
      return { show };
    },
    template: `
      <button @click="show" data-message-icon-trigger>Показать Toast</button>
      <ExtraToast group="custom-message-icon">
        <template #messageicon="iconProps"><span v-bind="iconProps" class="ti ti-star" data-message-icon /></template>
      </ExtraToast>
    `,
  }),
};
