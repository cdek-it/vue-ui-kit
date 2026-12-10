import type { ExtraStorySpec } from '../storybook/storyMeta';

export const extraInputTextSpec: ExtraStorySpec = {
  description:
    'Обёртка над PrimeVue InputText с поддержкой очистки, размеров и кастомной иконки. Базовое поле использует типографику 16/20; sm/lg/xlg используют собственные component-токены. В float-варианте пустого поля метка остаётся по центру, а при наличии значения поднимается. Invalid сохраняет danger-кольцо и цвет метки и caption при фокусе. Info отображается у метки поля. Стандартный caption содержит ведущую иконку; caption-слот полностью заменяет его содержимое, captionIcon-слот заменяет только иконку. Пояснение поддерживает captionSeverity (base/success/warning/danger/info) и showCaptionIcon; invalid принудительно использует danger.',
  importName: 'ExtraInputText',
  figmaUrl:
    'https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=24036-56',
  designTokensPrefix: '--p-inputtext',
};

export const extraInputTextStoryArgs = {
  Default: {
    modelValue: '',
    label: 'Label',
    caption: 'Caption',
    captionSeverity: 'base',
    showCaptionIcon: true,
    placeholder: 'Placeholder',
    labelPosition: 'default',
    size: 'base',
    type: 'text',
    clearable: true,
    disabled: false,
    readonly: false,
    invalid: false,
    required: false,
    fluid: false,
    info: '',
  },
  Disabled: { disabled: true, modelValue: 'InputText' },
  Readonly: { readonly: true, modelValue: 'InputText' },
  Invalid: { invalid: true },
  FloatLabel: { labelPosition: 'float' },
  FloatLabelInvalid: { labelPosition: 'float', invalid: true },
  Sizes: { modelValue: '' },
} as const;
