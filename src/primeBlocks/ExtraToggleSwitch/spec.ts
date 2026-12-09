export const description =
  'Используется для переключения между двумя состояниями.';

export const storyArgs = {
  Default: {
    modelValue: false,
    label: 'Label',
    caption: 'Caption',
    severityCaption: 'base',
    showCaptionIcon: true,
  },
  Checked: { modelValue: true },
  Disabled: { modelValue: false, disabled: true },
  Invalid: { invalid: true },
};
