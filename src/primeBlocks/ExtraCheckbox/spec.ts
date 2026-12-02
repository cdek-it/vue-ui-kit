import type { ExtraStorySpec } from '../storybook/storyMeta';
import type { ExtraCheckboxProps } from './types';

export const spec: ExtraStorySpec = {
  description:
    'Checkbox — компонент управления формой для выбора одного или нескольких вариантов. [PrimeVue Checkbox](https://primevue.org/checkbox)',
  importName: 'ExtraCheckbox',
  figmaUrl:
    'https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=16-13529',
  designTokensPrefix: '--p-checkbox',
};

export const storyArgs: Record<string, ExtraCheckboxProps> = {
  // Дефолтные тексты макета: label 'Label', caption 'Caption'.
  Default: { label: 'Label', modelValue: false },
  Checked: { label: 'Label', modelValue: true },
  Indeterminate: { label: 'Label', modelValue: false, indeterminate: true },
  Invalid: {
    label: 'Label',
    caption: 'Caption',
    modelValue: false,
    invalid: true,
  },
  Disabled: { label: 'Label', modelValue: true, disabled: true },
  Group: { modelValue: ['first'] },
};
