---
name: generate-stories
description: "Оформление Docs и stories одного компонента кита в Storybook: одна story — один вид или состояние, остальные пропсы меняются через Controls с описанием после имени, Docs собирается по шаблону проекта и содержит ссылку на Figma-узел компонента. Триггеры: «добавь сторисы», «оформи Docs и stories», «приведи сторисы к виду остальных компонентов», «собери Docs для <компонента>»."
---

# generate-stories — Docs и stories компонента

## Когда использовать

Задача касается Storybook-страницы компонента: нужно создать или привести к единому виду
`*.stories.js`, `Docs`, `spec.ts` с описанием, `argTypes`, Show code или проверки сториз.

## Вход

- `<component>` — имя компонента в kebab-case, например `button`, `checkbox`.
- `<Component>` — имя в PascalCase для `Extra*`-обёртки.
- `<port>` — порт запущенного Storybook; по умолчанию `6006`.

Расположение файлов:

- компонент с `Extra*`-обёрткой — `src/primeBlocks/Extra<Component>/Extra<Component>.stories.js`,
  `title: 'Prime Blocks/Extra<Component>'`;
- компонент без обёртки — существующий каталог в `src/plugins/prime/stories/**`,
  `title: 'Prime/<Group>/<Name>'`.

Работа идёт в ветке компонента. В компонентной задаче не изменяются `.storybook/`,
глобальные стили, чужие stories, gates и baselines.

## Обязательное чтение

Перед первым изменением прочитать целиком:

1. [references/story.md](references/story.md) — состав story, один вид на story, события.
2. [references/controls.md](references/controls.md) — Controls, `argTypes`, описания.
3. [references/docs.md](references/docs.md) — Docs, Figma-ссылка, Show code.
4. [references/verification.md](references/verification.md) — проверки и отчёт.

Дополнительно открыть:

- [references/templates/spec.md](references/templates/spec.md) и
  [references/templates/stories.md](references/templates/stories.md) — при создании или
  переписывании файлов компонента;
- [references/figma-nodes.md](references/figma-nodes.md) — когда нужна ссылка на Figma-узел
  компонента.

Не начинать правки, пока обязательные файлы не прочитаны. Правила живут в этих файлах;
в `SKILL.md` они не дублируются.

## Источники правды

| Что | Где |
|---|---|
| публичный API | `types.ts`, `Extra<Component>.vue`; для Prime-компонента — его props/emits |
| Figma-узел компонента | [references/figma-nodes.md](references/figma-nodes.md); если компонента нет в списке — узел из Figma или задачи |
| спецификация и ограничения | подтверждённая спецификация компонента, `spec.ts`, документация компонента |
| существующие описания | `origin/main`, если компонент там уже есть; тексты переносятся дословно |
| эталон оформления | соседние stories и шаблоны в `references/templates/` |
| визуал | Figma и `AGENTS.md` |

Тип и фактический дефолт брать из кода или docgen. Не придумывать назначение пропсов,
описания и URL.

## Маршрутизация

| Что предстоит сделать | Что читать |
|---|---|
| Понять состав stories, состояния и события | `references/story.md` |
| Добавить или изменить пропс, Control, `argType`, описание | `references/controls.md` |
| Оформить Docs, Figma-ссылку, Show code | `references/docs.md` |
| Создать `spec.ts` | `references/templates/spec.md` + `references/docs.md` |
| Создать или переписать `*.stories.js` | `references/templates/stories.md` + `references/story.md` |
| Найти ссылку на компонент в Figma | `references/figma-nodes.md` |
| Завершить работу и подготовить отчёт | `references/verification.md` |

## Порядок работы

1. Прочитать обязательные файлы и источники правды, включая API компонента и существующие
   stories.
2. Найти Figma-узел компонента в `references/figma-nodes.md`; если компонента там нет —
   получить ссылку из задачи или Figma. Не придумывать URL.
3. Определить виды и состояния компонента по `references/story.md`. Каждый вид — отдельная
   story; остальные пропсы не превращать в отдельные story.
4. Создать или обновить `meta`, `argTypes`, `args`, Docs и story по
   `references/templates/spec.md` и `references/templates/stories.md`.
5. Заполнить краткие описания всех пропсов и событий по `references/controls.md`.
6. Собрать Show code из текущих `args` по `references/docs.md`.
7. Проверить story, Controls и Docs в браузере и прогнать проверки из
   `references/verification.md`.
8. Подготовить отчёт по `references/verification.md`.

## Стоп-условия

- Нет ссылки на Figma-узел компонента и её нельзя получить — зафиксировать блокер, не
  подставлять ссылку на файл, страницу или другой компонент.
- Нет данных для описания пропса в API, спецификации или `origin/main` — не выдумывать текст.
- Storybook или Figma недоступны — записать, какая проверка не выполнена и почему.
- Требуется изменить `.storybook/` или сделать кастомную панель — в компонентной задаче это
  не делается; используется встроенный `controls.expanded`.

## Критерий готовности

Выполнены все пункты чек-листа и получены результаты команд из
`references/verification.md`. Любой FAIL исправляется до завершения работы.
