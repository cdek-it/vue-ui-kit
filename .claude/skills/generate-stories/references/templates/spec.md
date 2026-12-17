# Шаблон `spec.ts`

Заменяй `<...>` на фактические значения. `figmaUrl` обязателен и ведёт на узел компонента,
а не на файл или страницу.

```ts
import type { ExtraStorySpec } from '../storybook/storyMeta';
import type { Extra<Component>Props } from './types';

export const spec: ExtraStorySpec = {
  description: `Коротко: что делает компонент и над чем обёртка.

[Спецификация](<url>) — если она есть.`,

  importName: 'Extra<Component>',

  // Ссылка именно на узел компонента в Figma.
  figmaUrl:
    'https://www.figma.com/design/<fileKey>/<file>?node-id=<nodeId>',

  designTokensPrefix: '--p-<component>',
};

export const storyArgs: Record<string, Extra<Component>Props> = {
  Default: {
    label: 'Label',
    size: 'base',
  },

  Disabled: {
    label: 'Label',
    size: 'base',
    disabled: true,
  },
};
```

`buildComponentDescription(spec)` добавляет в `docs.description.component` ссылку
`[Макет](figmaUrl)` и блок импорта. Если у компонента нет `spec.ts`, ссылку на Figma-узел
нужно явно включить в `docs.description.component` по `../docs.md`.

Список ссылок на компоненты — в `../figma-nodes.md`.
