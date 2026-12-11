import { ExtraToast } from '@/primeBlocks';
import { extraToastSpec } from './spec';
import { buildStoryParameters } from '../storybook/storyMeta';
import { useExtraToast } from './useExtraToast';
import { liveToastVisualAudit } from './visualAudit';

import {
  Template,
  TemplateBasic,
  TemplateCloseButton,
  TemplateWithContent,
  TemplateSize,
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
      description:
        'Дефолтная длительность таймера (мс) для сообщений без явного life. Переопределяется полем life при показе.',
      table: {
        category: 'Props',
        defaultValue: { summary: '5000' },
        type: { summary: 'number' },
      },
    },
    fluid: {
      control: 'boolean',
      description: 'Растянуть уведомление на всю ширину экрана (макет: fluid).',
      table: {
        category: 'Props',
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    size: {
      control: 'select',
      options: ['small', 'base', 'large', 'xlarge'],
      description:
        'Размер (ширина) тоста: small 272, base 304, large 336, xlarge 400 (макет: sizes).',
      table: {
        category: 'Props',
        type: { summary: "'small' | 'base' | 'large' | 'xlarge'" },
        defaultValue: { summary: 'base' },
      },
    },
  },
  args: {
    position: 'top-right',
    group: 'basic',
    life: 5000,
    size: 'base',
  },
};

export default meta;

export const VisualAudit = { ...liveToastVisualAudit, tags: ['!autodocs'] };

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
    message: 'Заголовок сообщения',
    caption: 'Дополнительная информация',
    showClose: true,
    showTimer: true, // по умолчанию
    // life можно задать здесь — переопределяет дефолт <ExtraToast :life="5000">
  });
};
</script>

<template>
  <div>
    <ExtraToast :life="5000" />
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

// severity: 'secondary' | 'info' | 'success' | 'warning' | 'danger' (по умолчанию secondary)
const showToast = (severity) => {
  toast.add({
    severity,
    message: 'Заголовок сообщения',
    caption: 'Дополнительная информация',
    showClose: true,
    showTimer: true, // по умолчанию; life при показе переопределяет дефолт пропа life
  });
};
</script>

<template>
  <div>
    <ExtraToast />
    <ExtraButton label="Показать toast: Успех" @click="showToast('success')" />
    <ExtraButton label="Показать toast: Информация" @click="showToast('info')" />
    <ExtraButton label="Показать toast: Предупреждение" @click="showToast('warning')" />
    <ExtraButton label="Показать toast: Ошибка" @click="showToast('danger')" />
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
    message: 'Несгораемое уведомление',
    caption: 'Не закроется само — закройте кнопкой справа',
    showClose: true, // обязательно: иначе sticky-уведомление нельзя закрыть
    showTimer: false, // sticky: сообщение остаётся до закрытия пользователем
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
    message: 'Заголовок сообщения',
    caption: 'Дополнительная информация',
    showClose: true, // по умолчанию false
    showTimer: true, // по умолчанию; life при показе переопределяет дефолт пропа life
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

const toast = useExtraToast();

const showToast = () => {
  toast.add({
    severity: 'info',
    message: 'Заголовок сообщения',
    caption: 'Дополнительная информация',
    showClose: true,
    showTimer: true, // по умолчанию; life при показе переопределяет дефолт пропа life
  });
};
</script>

<template>
  <div>
    <ExtraToast>
      <template #content>
        <div>Дополнительный контент</div>
      </template>
      <template #footer>
        <div>Футер уведомления</div>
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

export const Size = {
  render: TemplateSize,
  args: {
    group: 'size-preview',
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
    message: 'Заголовок сообщения',
    caption: 'Дополнительная информация',
    showTimer: true, // по умолчанию; life при показе переопределяет дефолт пропа life
  });
};
</script>

<template>
  <div>
    <ExtraToast size="small" />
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
    message: 'Заголовок сообщения',
    caption: 'Позиция: ' + position,
    showTimer: true, // по умолчанию; life при показе переопределяет дефолт пропа life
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
          message: 'Сохранено',
          caption: 'Пользовательская иконка со стандартным содержимым',
          showClose: true,
          showTimer: true,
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
  parameters: {
    docs: {
      source: {
        language: 'html',
        code: `
<script setup lang="ts">
import { ExtraToast, useExtraToast } from '@cdek-it/vue-ui-kit';

const toast = useExtraToast();

const show = () => {
  toast.removeGroup('custom-message-icon');
  toast.add({
    group: 'custom-message-icon',
    severity: 'success',
    message: 'Сохранено',
    caption: 'Пользовательская иконка со стандартным содержимым',
    showClose: true,
    life: 60000, // переопределение дефолта таймера
  });
};
</script>

<template>
  <button @click="show">Показать Toast</button>
  <!-- messageicon заменяет иконку стандартного сообщения -->
  <ExtraToast group="custom-message-icon">
    <template #messageicon="iconProps">
      <span v-bind="iconProps" class="ti ti-star" />
    </template>
  </ExtraToast>
</template>
        `,
      },
    },
  },
};
