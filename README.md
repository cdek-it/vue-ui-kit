# vue-ui-kit

Библиотека компонентов на Vue 3 для витрин

Актуальный storybook https://cdek-it.github.io/vue-ui-kit/

## Prerequisits

- Node v20.x
- npm 10.x

## Recommended IDE Setup

- [VSCode](https://code.visualstudio.com/)
- [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur)
- [TypeScript Vue Plugin (Volar)](https://marketplace.visualstudio.com/items?itemName=Vue.vscode-typescript-vue-plugin)
- [Eslint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint)
- [Prettier Eslint](https://marketplace.visualstudio.com/items?itemName=rvest.vs-code-prettier-eslint)

VsCode settings for auto-formatting:

- Editor: Format On Save - true
- Editor: Default Formatter - Prettier Eslint

## Versions

- [vue@3.5.18](https://blog.vuejs.org/posts/vue-3-5)

## Commands

- Установка пакетов `npm ci`
- Генерация библиотеки `npm run build`
- Запуск линтера `npm run lint`
- Запуск тестов `npm run test`, с ui `npm run test:ui`
- Проверка типов `npm run type-check`
- Storybook `npm run storybook`
- Генерация типовых файлов для компонента `npm run gen:component -- ComponentName`

## Manual Publishing

Deploy token можно создать в настройках репозитория (доступно только для мейнтейнеров).

Settings > Repository > Deploy tokens

Далее запустить команды:

```bash
npm run build
npm publish
```

Версия пакета возьмется с `package.json`.

## CI publishing

Есть мануальный пайплайн на ветке `main`, версия также возьмется с `package.json`.
