export const description =
  'Компонент для отображения и/или выбора оценки в виде визуальных элементов.';

export const storyArgs = {
  Default: { modelValue: 3, label: 'Label', caption: 'Caption' },
  Disabled: {
    modelValue: 2,
    label: 'Label',
    caption: 'Caption',
    disabled: true,
  },
  ReadOnly: {
    modelValue: 4,
    label: 'Label',
    caption: 'Caption',
    readonly: true,
  },
};
