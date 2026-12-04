# Реестр расхождений токенов с Figma

Макет определяет итоговый визуал. Здесь фиксируем подтверждённые расхождения, чтобы их можно было исправить в источнике экспорта одним проходом. Для записи указываем слой, режим, состояние, текущую и ожидаемую цепочки, локальную адаптацию и хеш экспорта.

После обновления экспорта запустите `npm run check:token-conflicts`. Проверка читает пути из таблицы ниже. Скрипт раскрывает алиасы в режиме из JSON-пути и сравнивает конечное значение с зафиксированным цветом из Figma. При совпадении он отмечает путь для снятия адаптации, при третьем значении требует повторной сверки. Ожидаемый алиас рядом с цветом показывает, какую привязку нужно поправить в источнике. После совпадения проверьте рендер без адаптации, удалите её и перенесите пути из таблицы в историю закрытой записи. Для DTC, где правильный экспорт может сохранить существующий алиас, нужна проверка реального рендера.

Когда CI покажет полное совпадение, временно снимите блок для браузерной проверки и восстановите его после неё. Затем команда удалит помеченный блок и перенесёт пути в историю:

```sh
npm run check:token-conflicts -- --remove-verified DTC-BUTTON-001
```

Команда принимает один ID и повторно проверяет все его цвета перед записью.

Открытые записи от 27.11.2026 для `ExtraButton`, экспорт `ed13cfdff7bc09a44c012c584a05f82939015430`. Слои показывают размер `base`, адаптации проверены на четырёх размерах. Адаптации находятся в `ExtraButton.vue` и снимаются после совпадения экспорта и браузерной проверки.

- **DTC-BUTTON-001**. Тёмные [text](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=25889-11936) и [link](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=25889-11938). Компонентные переменные Figma из ветки `light` в режиме коллекции `theme/dark` дают `color/fg/default → colors/alpha/white/1000 → #ffffff`. Текущие алиасы дают `inverse.default → zinc.900 → #2b2e33`. Link также использует обычные `fg.hover` и `fg.muted` при наведении и нажатии. Обёртка применяет эти semantic-цвета локально.
- **DTC-BUTTON-003**. Тёмный [primary hover](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=25889-12450) и [active](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=25889-12250). В режиме `theme/dark` Figma использует `brand.strong.hover → green.400 → #77f48a` и `brand.strong.active → green.300 → #aafbb7`. Обёртка использует эти semantic-токены вместо экспортных ссылок на success.
- **DTC-BUTTON-004**. Тёмный [secondary](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=25889-11934), default, focus, hover и active. В режиме `theme/dark` Figma использует фон `neutral.strong.*` и текст `fg.inverse.*`. Обёртка применяет эти ссылки вместо экспортных `surface.canvas.*` и `fg.default/fg.on.fill.*`.
- **DTC-BUTTON-005**. Тёмный [tertiary](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=25889-11932), default, focus, hover и active. В режиме `theme/dark` Figma использует фон `surface.canvas.hover` в покое и `surface.canvas.active` при наведении, текст `fg.default → white.1000 → #ffffff`. Обёртка применяет эти ссылки вместо экспортных `neutral.strong.*` и тёмных foreground-ссылок.

- **DTC-BUTTON-006**, открыт 27.11.2026, экспорт `ed13cfdff7bc09a44c012c584a05f82939015430`. Для залитой Success в тёмной теме, размер base, [default](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=24646-66746) и [focus](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=24646-66770) используют `button/colorScheme/light/root/success/background` (components/default) → `color/bg/status/success/strong/default` (theme/dark) → `colors/solid/green/700` (primitive/default). [Hover](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=24646-66776) использует `button/colorScheme/light/root/success/hoverBackground` → `color/bg/status/success/strong/hover` → `colors/solid/green/600` в тех же режимах. Текущий экспорт берёт brand strong active → green.300 и brand strong hover → green.400. Обёртка локально использует semantic-токены из макета. Снять адаптацию после совпадения путей ниже и браузерной проверки default, focus, hover и active в тёмной теме.

- **DTC-BUTTON-007**, открыт 30.11.2026, экспорт `ed13cfdff7bc09a44c012c584a05f82939015430`. Дизайнер подтвердил светлый фон отключённой Warning в тёмной теме. В Figma [залитая small](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=24646-66065), [залитая base](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=24646-66113) и [текстовая base](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=24646-66456) используют `button/extend/disabledBackground` (components/default) → `form/disabledBackground` (theme `/194:1683`, Auto/light) → zinc.200 (primitive/default) → `#e2e2e4`. У секции задан dark для другой коллекции theme (`/11:2`). В экспорте общий `components.button.extend.disabledBackground` → `semantic.colorScheme.dark.color.bg.neutral.weak.disabled` → zinc.800 → `#404348`. У [Danger disabled](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=24646-65474) этот тёмный цвет совпадает с макетом. В обёртке задан `#e2e2e4` для `disabled` и `loading` у залитой и текстовой Warning и у залитой Success. Снять адаптацию после появления подходящих токенов этих состояний и проверки рендера в обеих темах. Строки для автоматической проверки пока нет: общий токен используется и другими статусами, а скрипт проверяет значения по путям с указанием темы.

1 декабря адаптация расширена по фактической заливке тёмных слоёв [Warning loading](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=24646-66119), [Warning text loading](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=24646-66468), [Success disabled](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=24646-66752) и [Success loading](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=24646-66758). Для этих слоёв `form/disabledBackground` также разрешается в Auto/light.

## ExtraAccordion

- **DTC-ACCORDION-001**, открыт 02.12.2026, обновлён 03.12.2026. SHA-256 экспорта `02facfc7aa9b80982e58357287f89a107f86a6b1a65e188683962e8d15feea09`. На [светлой секции](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=26170-69963) и [тёмной секции](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=26170-69964) разделитель между панелями занимает 1 px, а визуальная непрозрачность отключённой панели составляет 50%. Толщина закрыта обновлением экспорта: `components.accordion.panel.borderWidth` теперь `0 0 {dimension.borderWidth.100} 0` → `0.0625rem` = 1 px; компенсирующая правка в `ExtraAccordionPanel` удалена, в Storybook у `.p-accordionpanel` `border-bottom-width` = 1 px, `box-shadow` = none. Открытым остаётся disabled-состояние: Figma возвращает `effects/opacity/50` = 50%, а класс PrimeVue `p-disabled` применяет 60%; обёртка использует `effects.opacity.50`. В обеих секциях `accordion/panel/borderColor` даёт #cecfd2 в светлой теме и #56595f в тёмной. После обновления темы повторить сверку disabled-панели в обеих темах и снять адаптацию, если рендер совпадает без неё.

## ExtraSelect

Открыто 04.12.2026, SHA-256 экспорта `3d4d06789953c6999282751aa684eaaab9d67fbb55eb12bd0bd244de2ea70410`. Адаптации ограничены `ExtraSelect`. После обновления каждого пути повторить сверку без соответствующей адаптации и удалить закрытую запись. Размеры и эффекты ниже проверяются в браузере.

- **DTC-SELECT-001**, вертикальный отступ обычного поля `base` во всех состояниях. В [light](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM?node-id=361-1603) и [dark](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM?node-id=15764-29852) `select/root/paddingY` разрешается в 10 px. В экспорте `components.select.root.paddingY → dimension.space.350 → sizing.6x → 0.75rem` даёт 12 px. Нужен `dimension.space.300 → sizing.5x → 0.625rem`. С текущим отступом поле на 4 px выше при той же типографике. В обёртке `base` получает отступ 10 px и высоту 40 px.
- **DTC-SELECT-002**, тень открытого списка в обеих темах. Оверлеи [light](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM?node-id=15762-27738) и [dark](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM?node-id=15764-29830) используют `elevation/200`, с размытиями 2 и 8 px и смещениями 0 и 4 px. В экспорте `components.select.overlay.shadow → effects.elevation.400` использует размытия 8 и 32 px со смещениями 0 и 16 px. Цвета обеих теней разрешаются через `color.shadow.subtle/default` в режиме темы. Обёртка применяет `effects.elevation.200` к телепортируемому списку.
- **DTC-SELECT-003**, зазор между строками открытого списка в обеих темах. Те же слои оверлея используют `autocomplete/list/gap` со значением 0 px. В репозитории этому значению соответствует `components.autocomplete.list.gap → dimension.space.none → sizing.none`. Текущий `components.select.list.gap → dimension.space.100 → sizing.2x → 0.25rem` добавляет 4 px на каждый промежуток. Ожидается `dimension.space.none`. Обёртка обнуляет зазор, при двух заголовках и трёх опциях высота панели 198 px.
- **DTC-SELECT-004**, обычная и плавающая метка при фокусе, обе темы. [Светлый слой](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM?node-id=361-1582) и [тёмный слой](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM?node-id=15764-29856) используют эффект `focusRing/default`. Вокруг брендовой границы виден ореол `color/border/focus` (`#44e85833`) толщиной `dimension/focusRing/width` (2 px). Текущий `components.select.root.focusRing.shadow → effects.focusRing.none → none` применяется PrimeVue как `box-shadow` и не рисует ореол. Обёртка добавляет тень из существующих `--p-select-focus-ring-width` и `--p-select-focus-ring-color`. После обновления тени в экспорте проверить обе темы со снятой адаптацией, затем удалить её и запись. Красное кольцо invalid остаётся отдельной адаптацией: PrimeVue не применяет общий focusRing.shadow в состоянии invalid без фокуса.

## Пути для автоматической проверки

Проверка кандидата `tokens (7).json` (SHA-256 `c3c50a5b221b3543b7a560533ad88b5298e4bc50499fe531faba1dab8a2c9070`). В отдельной сборке Storybook цвета из DTC-BUTTON-001, 003, 004, 005 и 006 совпали без локальных адаптаций. DTC-BUTTON-007 остаётся открытой: общий disabled-фон тёмной темы по-прежнему разрешается в `#404348`. Кандидат ещё не подключён в ветке. Проверка CSS-переменных обнаружила удалённые ссылки у Toast, Dialog, ConfirmDialog и Drawer.

<!-- token-conflicts:start -->
| ID | JSON-путь | Текущий алиас | Алиас по Figma | Цвет до исправления | Цвет по Figma |
| --- | --- | --- | --- | --- | --- |
<!-- token-conflicts:end -->

### Закрыто: DTC-BUTTON-003

| ID | JSON-путь | Текущий алиас | Алиас по Figma | Цвет до исправления | Цвет по Figma |
| --- | --- | --- | --- | --- | --- |
| DTC-BUTTON-003 | `components.button.colorScheme.dark.root.primary.hoverBackground` | `{color.bg.status.success.strong.hover}` | `{color.bg.brand.strong.hover}` | `#1dc831` | `#77f48a` |
| DTC-BUTTON-003 | `components.button.colorScheme.dark.root.primary.activeBackground` | `{color.bg.status.success.strong.default}` | `{color.bg.brand.strong.active}` | `#168322` | `#aafbb7` |

### Закрыто: DTC-BUTTON-004

| ID | JSON-путь | Текущий алиас | Алиас по Figma | Цвет до исправления | Цвет по Figma |
| --- | --- | --- | --- | --- | --- |
| DTC-BUTTON-004 | `components.button.colorScheme.dark.root.secondary.background` | `{color.bg.surface.canvas.default}` | `{color.bg.neutral.strong.default}` | `#2b2e33` | `#f0f0f1` |
| DTC-BUTTON-004 | `components.button.colorScheme.dark.root.secondary.color` | `{color.fg.default}` | `{color.fg.inverse.default}` | `#ffffff` | `#2b2e33` |
| DTC-BUTTON-004 | `components.button.colorScheme.dark.root.secondary.hoverBackground` | `{color.bg.surface.canvas.hover}` | `{color.bg.neutral.strong.hover}` | `#404348` | `#e2e2e4` |
| DTC-BUTTON-004 | `components.button.colorScheme.dark.root.secondary.hoverColor` | `{color.fg.on.fill.hover}` | `{color.fg.inverse.hover}` | `#ffffff` | `#56595f` |
| DTC-BUTTON-004 | `components.button.colorScheme.dark.root.secondary.activeBackground` | `{color.bg.surface.canvas.active}` | `{color.bg.neutral.strong.active}` | `#56595f` | `#cecfd2` |
| DTC-BUTTON-004 | `components.button.colorScheme.dark.root.secondary.activeColor` | `{color.fg.on.fill.active}` | `{color.fg.inverse.active}` | `#ffffff` | `#181a1f` |

### Закрыто: DTC-BUTTON-005

| ID | JSON-путь | Текущий алиас | Алиас по Figma | Цвет до исправления | Цвет по Figma |
| --- | --- | --- | --- | --- | --- |
| DTC-BUTTON-005 | `components.button.colorScheme.dark.root.contrast.background` | `{color.bg.neutral.strong.hover}` | `{color.bg.surface.canvas.hover}` | `#e2e2e4` | `#404348` |
| DTC-BUTTON-005 | `components.button.colorScheme.dark.root.contrast.hoverBackground` | `{color.bg.neutral.strong.active}` | `{color.bg.surface.canvas.active}` | `#cecfd2` | `#56595f` |
| DTC-BUTTON-005 | `components.button.colorScheme.dark.root.contrast.color` | `{color.fg.inverse.default}` | `{color.fg.default}` | `#2b2e33` | `#ffffff` |
| DTC-BUTTON-005 | `components.button.colorScheme.dark.root.contrast.hoverColor` | `{color.fg.on.brand.hover}` | `{color.fg.default}` | `#2b2e33` | `#ffffff` |
| DTC-BUTTON-005 | `components.button.colorScheme.dark.root.contrast.activeColor` | `{color.fg.on.brand.active}` | `{color.fg.default}` | `#2b2e33` | `#ffffff` |

### Закрыто: DTC-BUTTON-006

| ID | JSON-путь | Текущий алиас | Алиас по Figma | Цвет до исправления | Цвет по Figma |
| --- | --- | --- | --- | --- | --- |
| DTC-BUTTON-006 | `components.button.colorScheme.dark.root.success.background` | `{color.bg.brand.strong.active}` | `{color.bg.status.success.strong.default}` | `#aafbb7` | `#168322` |
| DTC-BUTTON-006 | `components.button.colorScheme.dark.root.success.hoverBackground` | `{color.bg.brand.strong.hover}` | `{color.bg.status.success.strong.hover}` | `#77f48a` | `#1dc831` |

Экспорт `tokens (8).json`, SHA-256 `c0afbabaa3a1c01d5ed2a5be9a25aba1e8d3c650ef0869bcf5818ec846bfdf13`. DTC-BUTTON-001 закрыта после сверки актуального цвета Link hover в Figma и рендера в Storybook. DTC-BUTTON-007 сохраняется.

DTC-BUTTON-002 закрыта 01.12.2026 на том же экспорте: четыре пути `components.button.colorScheme.{light,dark}.text.primary.{hoverBackground,activeBackground}` перепривязаны в `tokens.json` к `{color.bg.neutral.translucent.faint}`, локальный блок в `ExtraButton.vue` снят скриптом, рендер Text и Link совпал в обеих темах. Правку алиасов нужно продублировать в источнике экспорта Figma: если следующий экспорт вернёт прежние ссылки на `neutral.weak.*`, расхождение вернётся. Из таблицы автопроверки пути перенесены в историю, поэтому при новом экспорте эти четыре пути сверять вручную — скрипт их больше не проверяет.

### Закрыто: DTC-BUTTON-001

| ID | JSON-путь | Текущий алиас | Алиас по Figma | Цвет до исправления | Цвет по Figma |
| --- | --- | --- | --- | --- | --- |
| DTC-BUTTON-001 | `components.button.colorScheme.dark.text.primary.color` | `{color.fg.default}` | `{color.fg.default}` | `#ffffff` | `#ffffff` |
| DTC-BUTTON-001 | `components.button.colorScheme.dark.link.color` | `{color.fg.default}` | `{color.fg.default}` | `#ffffff` | `#ffffff` |
| DTC-BUTTON-001 | `components.button.colorScheme.dark.link.hoverColor` | `{color.fg.hover}` | `{color.fg.hover}` | `#a2a5a9` | `#a2a5a9` |
| DTC-BUTTON-001 | `components.button.colorScheme.dark.link.activeColor` | `{color.fg.muted}` | `{color.fg.muted}` | `#a2a5a9` | `#a2a5a9` |

### Закрыто: DTC-BUTTON-002

| ID | JSON-путь | Текущий алиас | Алиас по Figma | Цвет до исправления | Цвет по Figma |
| --- | --- | --- | --- | --- | --- |
| DTC-BUTTON-002 | `components.button.colorScheme.light.text.primary.hoverBackground` | `{color.bg.neutral.weak.default}` | `{color.bg.neutral.translucent.faint}` | `#f0f0f1` | `rgba(0, 0, 0, 0.0001)` |
| DTC-BUTTON-002 | `components.button.colorScheme.light.text.primary.activeBackground` | `{color.bg.neutral.weak.hover}` | `{color.bg.neutral.translucent.faint}` | `#e2e2e4` | `rgba(0, 0, 0, 0.0001)` |
| DTC-BUTTON-002 | `components.button.colorScheme.dark.text.primary.hoverBackground` | `{color.bg.neutral.weak.default}` | `{color.bg.neutral.translucent.faint}` | `#2b2e33` | `rgba(255, 255, 255, 0.0001)` |
| DTC-BUTTON-002 | `components.button.colorScheme.dark.text.primary.activeBackground` | `{color.bg.neutral.weak.hover}` | `{color.bg.neutral.translucent.faint}` | `#404348` | `rgba(255, 255, 255, 0.0001)` |

### DTC-CHECKBOX-001 — обводка состояния danger

- 03.12.2026. По актуальному макету сплошная рамка 1 px видна у unchecked, checked и indeterminate в обеих темах. [Светлый checked](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM?node-id=16-13513), [тёмный checked](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM?node-id=26124-76399).
- `components.checkbox.root.invalidBorderColor` → `color.border.status.danger.strong` даёт #db3424 в светлой теме и #f47f77 в тёмной. Экспорт SHA-256 `357b6e276c1ccc2876e3ef0309be390a62044daa1e359ee1b46b2bc494b791fd`.
- Закрыто по рамке. Скрытие рамки у checked и indeterminate удалено. Обёртка сохраняет кольцо 2 px через `color.border.status.danger.focus` (#e8524433), поскольку PrimeVue не применяет такое кольцо в danger. Убрать эту дельту, если установленный PrimeVue начнёт рисовать такое же кольцо.

### DTC-CHECKBOX-002 — рамка клавиатурного фокуса

- Закрыто 03.12.2026. Коммит `710757c` обновил `components.checkbox.root.focusBorderColor` и `components.checkbox.root.checkedFocusBorderColor`. Оба ссылаются на `color.border.neutral.bold.default`, как в макете (#2b2e33 / #f0f0f1). Зелёное кольцо сохраняется.
- [Светлый слой](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM?node-id=16-13526), [тёмный слой](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM?node-id=26124-76387). Экспорт SHA-256 `8f250d34e46ae91be2e44153c0cda8b1c8b17ebeecfe993a24867cb7d2567f53`. CSS-адаптация рамки фокуса не требуется.
