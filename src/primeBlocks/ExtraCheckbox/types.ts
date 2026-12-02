/**
 * Публичный API обёртки ExtraCheckbox.
 *
 * Источник: макет Checkbox (варианты `state × checked × indeterminate`) и соглашения
 * соседних обёрток (`ExtraInputText`, `ExtraToggleButton`: label/caption/invalid/disabled).
 *
 * TODO(spec): компонентная спецификация публичного API в репозитории отсутствует.
 * Имена и типы ниже выведены из макета и принятых соглашений; после появления
 * спецификации сверить набор и разбиение `modelValue`/`binary`/`value`.
 */
export type ExtraCheckboxValue = boolean | string | number;

export interface ExtraCheckboxProps {
  /** Значение: `boolean` для одиночного чекбокса, массив выбранных `value` для группы. */
  modelValue?: boolean | string[] | number[];
  /** Одиночный чекбокс (true/false) вместо участия в группе значений. */
  binary?: boolean;
  /** Неопределённое состояние — частичный выбор в группе. */
  indeterminate?: boolean;
  /** Состояние ошибки: красное кольцо (danger), `aria-invalid` у нативного input. */
  invalid?: boolean;
  /** Отключает взаимодействие и переводит бокс в disabled-палитру. */
  disabled?: boolean;
  /** Только для чтения: значение нельзя изменить, фокус сохраняется. */
  readonly?: boolean;
  /** Помечает поле обязательным для нативной валидации формы. */
  required?: boolean;
  /** Подпись справа от чекбокса. Клик по подписи переключает значение. */
  label?: string;
  /** Пояснение под подписью: иконка предупреждения и приглушённый текст. */
  caption?: string;
  /** Имя поля в форме. */
  name?: string;
  /** `id` нативного input; без него генерируется и связывается с подписью. */
  inputId?: string;
  /** Значение этого чекбокса в группе. */
  value?: ExtraCheckboxValue;
  /** Значение, соответствующее отмеченному состоянию в `binary`-режиме. */
  trueValue?: ExtraCheckboxValue;
  /** Значение, соответствующее неотмеченному состоянию в `binary`-режиме. */
  falseValue?: ExtraCheckboxValue;
  /** Доступное имя, когда видимой подписи нет. */
  ariaLabel?: string;
  /** Порядок перехода по Tab. */
  tabindex?: number;
}
