# Реестр расхождений токенов с Figma

Макет определяет итоговый визуал. Здесь остаются открытые расхождения, которые можно исправить поддерживаемым токеном PrimeVue. Для сверки записываем фактические режимы и результаты замеров со ссылками на конкретные слои Figma. Для записи указываем слой, режим, состояние, текущую и ожидаемую цепочки, локальную адаптацию и хеш экспорта.

После обновления экспорта запустите `npm run check:token-conflicts`. Проверка читает пути из таблицы ниже. Скрипт раскрывает алиасы в режиме из JSON-пути и сравнивает конечное значение с зафиксированным цветом из Figma. При совпадении он отмечает путь для снятия адаптации, при третьем значении требует повторной сверки. Ожидаемый алиас рядом с цветом показывает, какую привязку нужно поправить в источнике. После совпадения проверьте рендер без адаптации, удалите её и закройте запись, удалив её текст и строки из таблицы. История сохраняется в Git. Для DTC, где правильный экспорт может сохранить существующий алиас, нужна проверка реального рендера.

Когда CI покажет полное совпадение, временно снимите блок для браузерной проверки и восстановите его после неё. Затем команда удалит помеченный блок и соответствующие строки таблицы:

```sh
npm run check:token-conflicts -- --remove-verified DTC-BUTTON-001
```

Команда принимает один ID и повторно проверяет все его цвета перед записью. После неё удалите текст закрытой записи из реестра. В PR укажите ID, хеш экспорта и результат браузерной сверки.

Открытые записи от 27.11.2026 для `ExtraButton`, экспорт `ed13cfdff7bc09a44c012c584a05f82939015430`. Слои показывают размер `base`, адаптации проверены на четырёх размерах. Адаптации находятся в `ExtraButton.vue` и снимаются после совпадения экспорта и браузерной проверки.

- **DTC-BUTTON-001**. Тёмные [text](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=25889-11936) и [link](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=25889-11938). Компонентные переменные Figma из ветки `light` в режиме коллекции `theme/dark` дают `color/fg/default → colors/alpha/white/1000 → #ffffff`. Текущие алиасы дают `inverse.default → zinc.900 → #2b2e33`. Link также использует обычные `fg.hover` и `fg.muted` при наведении и нажатии. Обёртка применяет эти semantic-цвета локально.
- **DTC-BUTTON-003**. Тёмный [primary hover](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=25889-12450) и [active](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=25889-12250). В режиме `theme/dark` Figma использует `brand.strong.hover → green.400 → #77f48a` и `brand.strong.active → green.300 → #aafbb7`. Обёртка использует эти semantic-токены вместо экспортных ссылок на success.
- **DTC-BUTTON-004**. Тёмный [secondary](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=25889-11934), default, focus, hover и active. В режиме `theme/dark` Figma использует фон `neutral.strong.*` и текст `fg.inverse.*`. Обёртка применяет эти ссылки вместо экспортных `surface.canvas.*` и `fg.default/fg.on.fill.*`.
- **DTC-BUTTON-005**. Тёмный [tertiary](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=25889-11932), default, focus, hover и active. В режиме `theme/dark` Figma использует фон `surface.canvas.hover` в покое и `surface.canvas.active` при наведении, текст `fg.default → white.1000 → #ffffff`. Обёртка применяет эти ссылки вместо экспортных `neutral.strong.*` и тёмных foreground-ссылок.

- **DTC-BUTTON-006**, открыт 27.11.2026, экспорт `ed13cfdff7bc09a44c012c584a05f82939015430`. Для залитой Success в тёмной теме, размер base, [default](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=24646-66746) и [focus](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=24646-66770) используют `button/colorScheme/light/root/success/background` (components/default) → `color/bg/status/success/strong/default` (theme/dark) → `colors/solid/green/700` (primitive/default). [Hover](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=24646-66776) использует `button/colorScheme/light/root/success/hoverBackground` → `color/bg/status/success/strong/hover` → `colors/solid/green/600` в тех же режимах. Текущий экспорт берёт brand strong active → green.300 и brand strong hover → green.400. Обёртка локально использует semantic-токены из макета. Снять адаптацию после совпадения путей ниже и браузерной проверки default, focus, hover и active в тёмной теме.

- **DTC-BUTTON-007**, открыт 30.11.2026, экспорт `ed13cfdff7bc09a44c012c584a05f82939015430`. Дизайнер подтвердил светлый фон отключённой Warning в тёмной теме. В Figma [залитая small](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=24646-66065), [залитая base](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=24646-66113) и [текстовая base](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=24646-66456) используют `button/extend/disabledBackground` (components/default) → `form/disabledBackground` (theme `/194:1683`, Auto/light) → zinc.200 (primitive/default) → `#e2e2e4`. У секции задан dark для другой коллекции theme (`/11:2`). В экспорте общий `components.button.extend.disabledBackground` → `semantic.colorScheme.dark.color.bg.neutral.weak.disabled` → zinc.800 → `#404348`. У [Danger disabled](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=24646-65474) этот тёмный цвет совпадает с макетом. В обёртке задан `#e2e2e4` для `disabled` и `loading` у залитой и текстовой Warning и у залитой Success. Снять адаптацию после появления подходящих токенов этих состояний и проверки рендера в обеих темах. Строки для автоматической проверки пока нет: общий токен используется и другими статусами, а скрипт проверяет значения по путям с указанием темы.

1 декабря адаптация расширена по фактической заливке тёмных слоёв [Warning loading](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=24646-66119), [Warning text loading](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=24646-66468), [Success disabled](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=24646-66752) и [Success loading](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=24646-66758). Для этих слоёв `form/disabledBackground` также разрешается в Auto/light.

## ExtraDialog

- Вне реестра (Prime не применяет компонентный токен, исправление экспорта не требуется): маска — макет задаёт `dialog/extend/backdrop` #0000004D (≈0.3), PrimeVue красит маску общим semantic mask.background (0.4/0.6); адаптация в обёртке применяет существующий `--p-dialog-backdrop`. Заголовок — line-height по макету `fonts/lineHeight/500` (24px), настройки `dialog.title.lineHeight` у PrimeVue нет; прямое использование semantic-токена.

## ExtraAccordion

- **DTC-ACCORDION-001**, открыт 02.12.2026, обновлён 03.12.2026. SHA-256 экспорта `02facfc7aa9b80982e58357287f89a107f86a6b1a65e188683962e8d15feea09`. На [светлой секции](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=26170-69963) и [тёмной секции](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=26170-69964) разделитель между панелями занимает 1 px, а визуальная непрозрачность отключённой панели составляет 50%. Толщина закрыта обновлением экспорта: `components.accordion.panel.borderWidth` теперь `0 0 {dimension.borderWidth.100} 0` → `0.0625rem` = 1 px; компенсирующая правка в `ExtraAccordionPanel` удалена, в Storybook у `.p-accordionpanel` `border-bottom-width` = 1 px, `box-shadow` = none. Открытым остаётся disabled-состояние: Figma возвращает `effects/opacity/50` = 50%, а класс PrimeVue `p-disabled` применяет 60%; обёртка использует `effects.opacity.50`. В обеих секциях `accordion/panel/borderColor` даёт #cecfd2 в светлой теме и #56595f в тёмной. После обновления темы повторить сверку disabled-панели в обеих темах и снять адаптацию, если рендер совпадает без неё.


## ExtraToast

- **DTC-TOAST-005**, открыт 11.12.2026. Полоса таймера в Figma (`24043:21934`, `27697:170415`) использует primitive `colors/solid/<severity>/200|300`, одинаковые в light/dark. В теме `toast.extend.extTimer.track|fill` и `message.extend.extTimer.track|fill` привязаны к semantic (`color.bg.status.*.weak.active` / `strong.default`, secondary — `color.bg.neutral.weak.*`). В dark semantic даёт другие цвета: info track `#123a61` вместо `#d4ecfe`, fill `#18538d` вместо `#aad7fb`; secondary track `#2b2e33` вместо `#f0f0f1` и т.п. Решение согласовано: semantic-привязка приоритетна, расхождение в dark осознанное. Снять запись при появлении mode-независимых токенов или обновлении макета. Задача: [DS-1111](https://project.cdek.ru/issues/DS-1111).

## Пути для автоматической проверки

Проверка кандидата `tokens (7).json` (SHA-256 `c3c50a5b221b3543b7a560533ad88b5298e4bc50499fe531faba1dab8a2c9070`). В отдельной сборке Storybook цвета из DTC-BUTTON-001, 003, 004, 005 и 006 совпали без локальных адаптаций. DTC-BUTTON-007 остаётся открытой: общий disabled-фон тёмной темы по-прежнему разрешается в `#404348`. Кандидат ещё не подключён в ветке. Проверка CSS-переменных обнаружила удалённые ссылки у Toast, Dialog, ConfirmDialog и Drawer.

<!-- token-conflicts:start -->
| ID | JSON-путь | Текущий алиас | Алиас по Figma | Цвет до исправления | Цвет по Figma |
| --- | --- | --- | --- | --- | --- |
<!-- token-conflicts:end -->
