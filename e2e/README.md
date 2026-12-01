# E2E-тесты компонентов в Storybook

Браузерные тесты поведения через Playwright: пропсы, состояния, клавиатура, фокус,
доступность и обе темы. Не дублируют vitest-юниты и проверку CSS-переменных —
здесь проверяется то, что видит пользователь.

Основа — спека `Button` из `cdek-it/angular-ui-kit` PR #188; состав тестов сохранён,
API и сторис адаптированы под `ExtraButton` этого репозитория.

## Запуск

```bash
# Storybook (обязательно, по умолчанию ожидается http://localhost:6007)
yarn storybook -- --port 6007

# все спеки
yarn e2e

# один компонент
yarn e2e button
yarn -s e2e:button                 # button в обеих темах
node e2e/run.mjs button --grep=disabled
node e2e/run.mjs button --headed   # смотреть глазами
```

Код возврата `1` — есть `failed`. `known` прогон не валит.

## Состав

```
e2e/
├── run.mjs                  # раннер: спеки, темы, ассерты, отчёты
└── specs/
    └── button.e2e.mjs       # ExtraButton: 36 сценариев
```

Отчёты и скриншоты падений не коммитятся (`.gitignore`):

- `e2e/reports/<component>-e2e.json` — статусы, длительности, ошибки, тема, story id;
- `e2e/artifacts/<component>/*.png` — снимок экрана на упавшем тесте.

## Контракт спеки

```js
export default {
  component: 'button',
  stories: { default: 'prime-blocks-extrabutton--button-default' },
  tests: [
    {
      name: 'Пропсы: size=large',
      story: 'default',        // ключ из stories или готовый story id
      args: { size: 'large' }, // применяются как Controls
      theme: 'dark',           // необязательно: иначе все темы из --theme
      viewport: { width: 1280, height: 800 },
      knownIssue: 'почему падает', // не валит прогон, но остаётся в отчёте
      run: async ({ page, expect, wait, applyArgs, focused, errors }) => {},
    },
  ],
};
```

Контекст теста: `page`, `expect(actual, label)`, `wait(fn)`, `applyArgs(args)`,
`focused()`, `errors` (pageerror и console.error), `theme`, `url`, `storyId`.

## Почему args применяются через канал Storybook

У обёрток `Extra*` пропсы описаны TypeScript-union'ами, поэтому docgen отдаёт
`argTypes.size.type = { name: 'union', value: ['"small"', …] }`. Storybook при разборе
`&args=size:large` сверяет значение с членами union (они в кавычках) и отбрасывает его —
в итоге в компонент приходит дефолт. На сторис PrimeVue-компонентов (`Tag`, `Badge`)
этого не происходит, потому что там тип `string`.

Поэтому раннер применяет args через `updateStoryArgs` в канале preview — это тот же
путь, которым ходят Controls: значение доходит до компонента при любом типе argType.
Проверить, что путь рабочий, можно по классам: `size=large` → `p-button-lg`.

## Известные дефекты (`known`)

Оба помечены `knownIssue` и остаются в отчёте, пока их не починят:

1. **`autofocus` не доходит до `<button>`.** Обёртка не объявляет такой проп, а PrimeVue
   собирает attrs без него. Нужен проп или явный проброс.
2. **Icon-only сторис без доступного имени.** В `IconOnly` нет ни `label`, ни `aria-label`,
   поэтому у кнопки с одной иконкой нет `aria-label`. Нужен `ariaLabel` в сторис или в API.

## Чем отличается от спеки PR #188

| В PR #188 (Angular) | Здесь |
|---|---|
| `badge`, `showBadge`, `badgeSeverity` — пропсы кнопки | badge приходит через `OverlayBadge` в сторис; тесты идут по сторис `Badge` |
| `ariaLabel` — проп | `aria-label` как attr-проброс (`label: ''` + `ariaLabel`) |
| `focus`/`blur` — Angular `@Output` | нативные события `focus`/`blur` + проверка `:focus-visible` |
| одна story = один инстанс у всех сторис | матричные сторис (`Sizes`, `Variants`, `Severity`) проверяются как `≥ 1` кнопка |
| `args` в URL | `applyArgs` через канал Storybook (см. выше) |

Дополнительно к паритету проверяется прозрачный фон Text-кнопки в обеих темах —
регрессия по DTC-BUTTON-002.
