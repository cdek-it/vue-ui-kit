# Проверки и отчёт

Storybook должен быть запущен на `<port>`.

## Команды

```bash
node .claude/gates/check-stories-single.mjs <component> --port <port>
node .claude/gates/check-stories-controls.mjs <component> --port <port>
node .claude/gates/check-stories-source.mjs <component> --port <port>
node .claude/gates/check-stories-bg.mjs <component> --port <port>
node .claude/gates/check-stories-descriptions.mjs <component>
npm run type-check
npm run lint:cli
```

- `check-stories-single --strict` использовать для обычных story с одним экземпляром
  компонента. Для составного сценария — обычный режим и пояснение в
  `docs.description.story`.
- `check-stories-source` проверяет соответствие Show code рендеру. Для изменённых Controls
  дополнительно прогнать с `--args "<prop>:<value>;..."`.
- `check-stories-descriptions` может вернуть `SKIPPED`, если компонента ещё нет в
  `origin/main`; причина `SKIPPED` фиксируется в отчёте.
- `check-stories-controls` проверяет наличие Control и категории, но не текст описания и не
  Figma-ссылку. Эти пункты проверяются в браузере ниже.

## Проверка в браузере

1. Открыть story компонента в Storybook.
2. Убедиться, что story показывает один вид/состояние, без матрицы вариантов.
3. Убедиться, что Controls развёрнут и видны колонки Name, Description, Default, Control.
4. Проверить, что у каждого пропса и события колонка Description заполнена, а имя пропса в
   Name не заменено описанием.
5. Изменить значение в Controls: компонент обновляется, Show code меняется вместе с ним.
6. Открыть Docs: описание компонента содержит импорт; ссылка на Figma ведёт на узел
   компонента, оформлена отдельной строкой: иконка `ti-brand-figma` и `Figma Design` в одном
   `div` в одну строку и открывают нужный узел; в
   описании нет ссылки на PrimeVue Button; у каждой story есть описание.
7. Проверить, что в Show code нет импортов, скриптов и служебных обёрток.

## Отчёт

В отчёте указать:

- список story и показанных в них видов/состояний;
- созданные и изменённые файлы;
- Figma-ссылку на узел компонента и результат её проверки в Docs;
- результат каждой команды и причину `SKIPPED`;
- результат проверки Controls: Description заполнен у всех пропсов и событий;
- что осталось непроверенным и по какой причине.

## Чек-лист готовности

- [ ] Одна story — один вид или состояние компонента.
- [ ] В story нет матрицы вариантов, размеров или состояний.
- [ ] Controls включены и развёрнуты, колонка Description видна.
- [ ] У каждого пропса и события есть короткое описание в `argTypes.description`.
- [ ] Описание не подменяет имя пропса и не хранится в отдельном словаре.
- [ ] У пропсов заданы control, категория, тип и дефолт.
- [ ] События заданы явно через `action`/`fn()`, без регулярки по `on*`.
- [ ] В Docs есть описание с импортом.
- [ ] В Docs есть ссылка на Figma-узел компонента, и она ведёт на нужный узел.
- [ ] Figma Design и иконка `ti-brand-figma` находятся в одном `div` в одну строку; ссылки
      на PrimeVue Button в описании нет.
- [ ] `figmaUrl` из `spec.ts` не остаётся неиспользованным в Docs.
- [ ] У каждой story есть `docs.description.story`.
- [ ] Show code содержит только разметку компонента и соответствует UI.
- [ ] Show code интерактивной story собирается из `args`.
- [ ] Для компонента с `Extra*` используется обёртка и импорт из пакета.
- [ ] Команды из раздела «Команды» пройдены; FAIL исправлены.
