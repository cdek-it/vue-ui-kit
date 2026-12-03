# Реестр расхождений токенов с Figma

Макет определяет итоговый визуал. Здесь храним открытые расхождения, исправимые токенами, которые установленный PrimeVue применяет в нужном состоянии. Для записи указываем слой, режим, состояние, текущую и ожидаемую цепочки, локальную адаптацию и хеш экспорта.

После обновления экспорта запустите `npm run check:token-conflicts`. Проверка читает пути из таблицы ниже. Скрипт раскрывает алиасы в режиме из JSON-пути и сравнивает конечное значение с зафиксированным цветом из Figma. При совпадении он отмечает путь для снятия адаптации, при третьем значении требует повторной сверки. Ожидаемый алиас рядом с цветом показывает, какую привязку нужно поправить в источнике. После совпадения проверьте рендер без адаптации, удалите её и удалите запись из реестра. Историю можно найти в Git. Для DTC, где правильный экспорт может сохранить существующий алиас, нужна проверка реального рендера.

Когда CI покажет полное совпадение, временно снимите блок для браузерной проверки и восстановите его после неё. Затем команда удалит помеченный блок и удалит строки из таблицы. Описание записи удалите при той же правке:

```sh
npm run check:token-conflicts -- --remove-verified DTC-BUTTON-001
```

Команда принимает один ID и повторно проверяет все его цвета перед записью.

## Пути для автоматической проверки

<!-- token-conflicts:start -->
| ID | JSON-путь | Текущий алиас | Алиас по Figma | Цвет до исправления | Цвет по Figma |
| --- | --- | --- | --- | --- | --- |
<!-- token-conflicts:end -->

### DTC-TOGGLESWITCH-001 — видимость фокуса

- 2026-12-03, открыто. ExtraToggleSwitch, `focus-visible`, включённое и выключенное состояние, базовый размер, обе темы. Экспорт `ef60af96921903ac1ff6fa235a12c683851dd216`.
- В Figma виден контур вокруг переключателя в [светлой](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM?node-id=19-13669) и [тёмной](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM?node-id=13479-20004) темах. Изолированный [слой box](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM?node-id=26349-131772) возвращает `dimension/borderWidth/100` = 1 px, `dimension/focusRing/width` = 2 px, `color/border/neutral/strong` = #cecfd2 и `color/border/neutral/focus` = #0000001a. В тёмном экземпляре эти же нейтральные переменные разрешаются в #56595f и #ffffff1a. В экспорте цвет кольца идёт через `semantic.colorScheme.{light,dark}.color.border.neutral.focus` к `primitive.colors.alpha.{black,white}.100`.
- `components.toggleswitch.root.focusRing.style` = `none`, `components.toggleswitch.root.focusRing.shadow` → `{effects.focusRing.none}`. При Tab Chrome вычисляет `outline-style: none` и `box-shadow: none`.
- В экспорте нужно настроить `components.toggleswitch.root.focusRing.shadow` как кольцо 2 px с `color.border.neutral.focus`. После проверки обеих тем и обоих состояний снять CSS-тень обёртки. Токен тени управляет кольцом.
