# Controls: описание пропса после имени

## Развёрнутая панель

В `meta` компонента задаётся:

```js
parameters: {
  controls: { expanded: true },
}
```

В развёрнутом Controls Storybook выводит колонки **Name / Description / Default / Control**.
Колонка `Description` идёт сразу после имени пропса. Это встроенная возможность Storybook;
кастомная панель и изменения `.storybook/` не нужны.

## Описания

- У каждого публичного пропса и события должен быть `description`.
- Описание — одна короткая фраза: что делает пропс или когда вызывается событие.
- Не пересказывать в описании тип и дефолт — для них есть колонки `Default` и `Control`.
- Описание хранится только в `argTypes[prop].description` и используется одновременно в
  Controls и Docs. Отдельный словарь описаний не заводится.
- В `argTypes[prop].name` описание не добавлять: `name` — человекочитаемое имя пропса, а не
  текст описания.
- Если `Description` пустой, требование не выполнено, даже если Control присутствует.

## Контракт `argTypes`

Для публичного пропса:

- `control` соответствует типу значения: `text`, `boolean`, `select`, `number`, `object`;
- для `select` перечислены `options`;
- `description` — краткая фраза;
- `table.category: 'Props'`;
- `table.type.summary` — фактический тип из API;
- `table.defaultValue.summary` — фактический дефолт из кода.

Для события:

- `action` или `fn()` для реального события;
- `description` — когда вызывается;
- `table.category: 'Events'`.

Пример:

```js
argTypes: {
  label: {
    control: 'text',
    description: 'Текст кнопки',
    table: {
      category: 'Props',
      defaultValue: { summary: "''" },
      type: { summary: 'string' },
    },
  },
  onClick: {
    action: 'clicked',
    description: 'Вызывается при нажатии',
    table: { category: 'Events' },
  },
}
```

## `v-model`, слоты и события

- Для `v-model` в Controls задаётся `modelValue`.
- Слоты не получают фиктивных Controls; они описываются в Docs.
- События объявляются явно через `action`/`fn()`. Не использовать глобальную регулярку по
  `on*`: строковые пропсы вроде `onLabel`, `onIcon` не являются событиями.
- Контролы в story не отключаются: `controls: { disable: true }` не применяется.

## Проверка

Подробный сценарий проверки — в `verification.md`. Минимум:

1. Открыть story в Storybook.
2. Убедиться, что Controls развёрнут и видны колонки Name, Description, Default, Control.
3. Проверить, что у каждого пропса и события колонка Description заполнена.
4. Изменить значение в Controls: компонент обновляется, Show code меняется.
