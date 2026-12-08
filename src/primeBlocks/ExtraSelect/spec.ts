import type { ExtraStorySpec } from '../storybook/storyMeta';
import type { ExtraSelectOption, ExtraSelectProps } from './types';

export const selectSpec: ExtraStorySpec = {
  description:
    'Выбор одного значения из списка. Поддерживает простые и сгруппированные варианты, очистку и отметку выбранной опции.',
  importName: 'ExtraSelect',
  figmaUrl:
    'https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM?node-id=24037-56',
  designTokensPrefix: '--p-select',
};

const options: ExtraSelectOption[] = [
  { name: 'Новосибирск', code: 'nsk' },
  { name: 'Москва', code: 'msk' },
  { name: 'Санкт-Петербург', code: 'spb' },
];

export const basicSelectArgs: ExtraSelectProps = {
  label: 'Label',
  caption: 'Caption',
  severityCaption: 'base',
  showCaptionIcon: true,
  placeholder: 'Placeholder',
  labelPosition: 'top',
  size: 'base',
  options,
  clearable: true,
  showCheckbox: false,
  required: false,
  disabled: false,
  readonly: false,
  invalid: false,
  loading: false,
  fluid: false,
  variant: 'outlined',
};
