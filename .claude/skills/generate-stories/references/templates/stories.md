# Шаблон `*.stories.js`

Заменяй `<...>` на фактические значения. Шаблон показывает минимальный компонент с
`Extra*`-обёрткой. Для Prime-компонента без обёртки меняются путь, `title` и импорт.

```js
import ExtraComponent from './Extra<Component>.vue';
import { buildStoryParameters } from '../storybook/storyMeta';
import { spec, storyArgs } from './spec';

const escapeAttribute = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;');

/**
 * Show code собирается из текущих args: Controls должны менять snippet,
 * а сниппет — описывать только разметку показанного UI.
 */
const renderSource = (_, { args }) => {
  const attrs = [];

  if (args.label) {
    attrs.push(`label="${escapeAttribute(args.label)}"`);
  }

  for (const flag of ['disabled', 'loading']) {
    if (args[flag]) {
      attrs.push(flag);
    }
  }

  for (const name of ['size', 'severity', 'variant']) {
    const value = args[name];
    if (value !== undefined && value !== null && value !== '') {
      attrs.push(`${name}="${escapeAttribute(value)}"`);
    }
  }

  if (args.items !== undefined) {
    attrs.push(`:items="${escapeAttribute(JSON.stringify(args.items))}"`);
  }

  return `<Extra<Component>${attrs.length ? ` ${attrs.join(' ')}` : ''} />`;
};

// Для v-model добавьте локальный ref, синхронизируйте его с args.modelValue
// и передайте v-model в шаблон. В renderSource добавьте v-model="value".
const Template = (args) => ({
  components: { ExtraComponent },
  setup() {
    return { args };
  },
  template: '<ExtraComponent v-bind="args" />',
});

const parameters = buildStoryParameters(spec);

parameters.controls = { expanded: true };

parameters.docs = {
  ...parameters.docs,
  source: {
    language: 'html',
    type: 'dynamic',
    transform: renderSource,
  },
};

export default {
  title: 'Prime Blocks/Extra<Component>',
  component: ExtraComponent,
  tags: ['autodocs'],
  parameters,

  argTypes: {
    label: {
      control: 'text',
      description: 'Кратко: что делает пропс',
      table: {
        category: 'Props',
        defaultValue: { summary: "''" },
        type: { summary: 'string' },
      },
    },

    size: {
      control: 'select',
      options: ['small', 'base', 'large', 'xlarge'],
      description: 'Кратко: что делает пропс',
      table: {
        category: 'Props',
        defaultValue: { summary: 'base' },
        type: {
          summary: "'small' | 'base' | 'large' | 'xlarge'",
        },
      },
    },

    disabled: {
      control: 'boolean',
      description: 'Кратко: что делает пропс',
      table: {
        category: 'Props',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' },
      },
    },

    onClick: {
      action: 'clicked',
      description: 'Кратко: когда вызывается событие',
      table: { category: 'Events' },
    },
  },

  args: storyArgs.Default,
};

export const Default = {
  name: 'Default',
  render: Template,
  args: storyArgs.Default,
  parameters: {
    docs: {
      description: {
        story:
          'Что показано и что меняется в Controls. Остальные пропсы настраиваются через панель.',
      },
    },
  },
};

export const Disabled = {
  name: 'Disabled',
  render: Template,
  args: storyArgs.Disabled,
  parameters: {
    docs: {
      description: {
        story: 'Компонент в отключённом состоянии; остальные пропсы доступны в Controls.',
      },
    },
  },
};
```

## Правила

- `renderSource` перечисляет только видимые пропсы и атрибуты, которые реально участвуют в
  UI. Строки экранируются; объекты и массивы передаются через `:prop`.
- `controls: { disable: true }` не используется.
- Одна story показывает один вид или состояние; остальные пропсы меняются через Controls.
- `args` именованных story задают только их состояние.
- Для составного сценария (например, группы checkbox) допустимо несколько экземпляров
  компонента как один логический вид; причина указывается в `docs.description.story`.
- Демо-контент реальный, без декоративных подложек.
