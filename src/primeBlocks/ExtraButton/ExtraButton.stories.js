import ExtraButton from './ExtraButton.vue';
import {
  Template,
  TemplateBadge,
  TemplateCustomIcon,
  TemplateIconOnly,
} from './ExtraButton.template';
import { buttonStoryArgs, extraButtonSpec } from './spec';

const escapeAttribute = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;');

const DEFAULTS = {
  iconPosition: 'left',
  variant: 'primary',
  severity: 'base',
  size: 'base',
};

const buttonAttributes = (args, { omitIcon = false } = {}) => {
  const attrs = [];
  if (args.label) {
    attrs.push(`label="${escapeAttribute(args.label)}"`);
  }
  if (!omitIcon && args.icon) {
    attrs.push(`icon="${escapeAttribute(args.icon)}"`);
  }
  for (const name of ['iconPosition', 'variant', 'severity', 'size']) {
    const value = args[name];
    if (value !== undefined && value !== null && value !== DEFAULTS[name]) {
      attrs.push(`${name}="${escapeAttribute(value)}"`);
    }
  }
  for (const flag of ['rounded', 'fluid', 'disabled', 'loading']) {
    if (args[flag]) {
      attrs.push(flag);
    }
  }
  return attrs;
};

const renderSource = (_, { args }) => {
  const attrs = buttonAttributes(args);
  return `<ExtraButton${attrs.length ? ` ${attrs.join(' ')}` : ''} />`;
};

const renderIconOnlySource = (_, { args }) => {
  const attrs = ['aria-label="Подтвердить"', ...buttonAttributes(args)];
  return `<ExtraButton ${attrs.join(' ')} />`;
};

const renderBadgeSource = (_, { args }) => {
  const value = args.value ?? '8';
  const severity = args.severity ?? 'danger';
  const attrs = buttonAttributes({ ...args, severity });
  return `<OverlayBadge value="${escapeAttribute(
    value
  )}" severity="${escapeAttribute(severity)}" style="width: max-content">
  <ExtraButton${attrs.length ? ` ${attrs.join(' ')}` : ''} />
</OverlayBadge>`;
};

const renderCustomIconSource = (_, { args }) => {
  const attrs = buttonAttributes(args, { omitIcon: true });
  return `<ExtraButton${attrs.length ? ` ${attrs.join(' ')}` : ''}>
  <template #icon="{ class: iconClass }">
    <i :class="[iconClass, 'ti ti-check']" aria-hidden="true" />
  </template>
</ExtraButton>`;
};

const storyDocs = (story, source) => ({
  docs: {
    description: {
      story,
    },
    ...(source ? { source } : {}),
  },
});

const meta = {
  title: 'Extra/ExtraButton',
  id: 'prime-blocks-extrabutton',
  component: ExtraButton,
  tags: ['autodocs'],
  parameters: {
    controls: { expanded: true },
    docs: {
      description: {
        component:
          'Кнопка — базовый интерактивный элемент.\n\n<div style="margin-bottom: 1rem;"><i class="ti ti-brand-figma" aria-hidden="true"></i> <a href="https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=24040-56">Figma Design</a></div>',
      },
      source: { type: 'dynamic', transform: renderSource },
    },
    designToken: { disable: false },
    designTokens: { prefix: extraButtonSpec.designTokensPrefix },
    design: { type: 'figma', url: extraButtonSpec.figmaUrl },
  },
  argTypes: {
    label: {
      control: 'text',
      description: 'Текст кнопки',
      table: {
        category: 'Props',
        defaultValue: { summary: 'undefined' },
        type: { summary: 'string' },
      },
    },
    severity: {
      control: 'select',
      options: ['base', 'danger', 'warning', 'success', 'info'],
      description: 'Семантический акцент кнопки',
      table: {
        category: 'Props',
        defaultValue: { summary: 'base' },
        type: {
          summary: "'base' | 'danger' | 'warning' | 'success' | 'info'",
        },
      },
    },
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'tertiary', 'text', 'link'],
      description: 'Вариант отображения кнопки',
      table: {
        category: 'Props',
        defaultValue: { summary: 'primary' },
        type: {
          summary: "'primary' | 'secondary' | 'tertiary' | 'text' | 'link'",
        },
      },
    },
    size: {
      control: 'select',
      options: ['small', 'base', 'large', 'xlarge'],
      description: 'Размер кнопки',
      table: {
        category: 'Props',
        defaultValue: { summary: 'base' },
        type: {
          summary: "'small' | 'base' | 'large' | 'xlarge'",
        },
      },
    },
    fluid: {
      control: 'boolean',
      description: 'Растягивает кнопку на всю ширину контейнера',
      table: {
        category: 'Props',
        defaultValue: { summary: 'undefined' },
        type: { summary: 'boolean' },
      },
    },
    icon: {
      control: 'text',
      description: 'CSS-класс иконки (например: ti ti-check)',
      table: {
        category: 'Props',
        defaultValue: { summary: 'undefined' },
        type: { summary: 'string' },
      },
    },
    iconPosition: {
      control: 'select',
      options: ['left', 'right'],
      description: 'Позиция иконки относительно текста',
      table: {
        category: 'Props',
        defaultValue: { summary: 'left' },
        type: { summary: "'left' | 'right'" },
      },
    },
    rounded: {
      control: 'boolean',
      description: 'Скруглённая форма кнопки',
      table: {
        category: 'Props',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' },
      },
    },
    disabled: {
      control: 'boolean',
      description: 'Отключённое состояние',
      table: {
        category: 'Props',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' },
      },
    },
    loading: {
      control: 'boolean',
      description: 'Состояние загрузки с индикатором',
      table: {
        category: 'Props',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' },
      },
    },
    onClick: {
      action: 'clicked',
      description: 'Вызывается при нажатии на кнопку',
      table: { category: 'Events' },
    },
  },
  args: buttonStoryArgs.Default,
};

export default meta;

export const ButtonDefault = {
  name: 'Button',
  render: Template,
  args: buttonStoryArgs.Default,
  parameters: {
    docs: {
      description: {
        story:
          'Базовый пример компонента. Используйте Controls для интерактивного изменения пропсов.',
      },
    },
    designToken: { disable: false },
  },
};

export const Icons = {
  render: Template,
  args: buttonStoryArgs.Icons,
  parameters: {
    docs: {
      description: {
        story: 'Кнопки с иконками (префикс по умолчанию).',
      },
    },
  },
};

export const Loading = {
  render: Template,
  args: buttonStoryArgs.Loading,
  parameters: {
    docs: {
      description: {
        story: 'Состояние загрузки с индикатором.',
      },
    },
  },
};

export const Link = {
  render: Template,
  args: buttonStoryArgs.Link,
  parameters: {
    docs: {
      description: {
        story: 'Кнопка в виде ссылки.',
      },
    },
  },
};

export const Severity = {
  render: Template,
  args: buttonStoryArgs.Severity,
  parameters: storyDocs(
    'Кнопка с семантическим акцентом success; остальные значения severity доступны в Controls.'
  ),
};

export const SeverityText = {
  render: Template,
  args: buttonStoryArgs.SeverityText,
  parameters: storyDocs('Текстовая кнопка с семантическим акцентом success.'),
};

export const Disabled = {
  render: Template,
  args: buttonStoryArgs.Disabled,
  parameters: storyDocs('Кнопка в отключённом состоянии.'),
};

export const Rounded = {
  render: Template,
  args: buttonStoryArgs.Rounded,
  parameters: {
    docs: {
      description: {
        story: 'Скруглённая форма кнопок.',
      },
    },
  },
};

export const Text = {
  render: Template,
  args: buttonStoryArgs.Text,
  parameters: {
    docs: {
      description: {
        story: 'Текстовый вариант кнопки (без заливки и границ).',
      },
    },
  },
};

export const IconOnly = {
  render: TemplateIconOnly,
  args: buttonStoryArgs.IconOnly,
  parameters: {
    docs: {
      description: {
        story: 'Кнопки без текста, только с иконкой.',
      },
      source: { type: 'dynamic', transform: renderIconOnlySource },
    },
  },
};

export const Badge = {
  render: TemplateBadge,
  args: { ...buttonStoryArgs.Badge, value: '532' },
  parameters: storyDocs('Кнопка с числовым индикатором OverlayBadge.', {
    type: 'dynamic',
    transform: renderBadgeSource,
  }),
};

export const Sizes = {
  render: Template,
  args: buttonStoryArgs.Sizes,
  parameters: {
    docs: {
      description: {
        story: 'Все доступные размеры: small, base, large, xlg.',
      },
    },
  },
};

export const CustomIcon = {
  render: TemplateCustomIcon,
  args: buttonStoryArgs.CustomIcon,
  parameters: storyDocs('Кнопка с собственной иконкой через слот icon.', {
    type: 'dynamic',
    transform: renderCustomIconSource,
  }),
};
