export const description =
  'Checkbox — компонент управления формой для выбора одного или нескольких вариантов. [PrimeVue Checkbox](https://primevue.org/checkbox)';

export const storyArgs = {
  Default: { modelValue: false, label: 'Label', caption: 'Caption' },
  Group: { modelValue: ['Pizza'], value: 'Pizza', label: 'Pizza' },
  Indeterminate: { indeterminate: true },
  Disabled: { modelValue: true, disabled: true },
  Invalid: { invalid: true },
};
