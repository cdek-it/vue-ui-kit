import type { ExtraStorySpec } from '../storybook/storyMeta';
import type { ExtraButtonProps } from './types';

export const extraButtonSpec: ExtraStorySpec = {
  description: 'Кнопка — базовый интерактивный элемент.',
  importName: 'ExtraButton',
  figmaUrl:
    'https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/Extra-UI-Kit--DS---alpha-?node-id=24040-56',
  designTokensPrefix: '--p-button',
};

export const buttonStoryArgs: Record<string, ExtraButtonProps> = {
  Default: { label: 'Button' },
  Icons: { label: 'Button', icon: 'ti ti-check' },
  Loading: { label: 'Button', loading: true },
  Link: { label: 'Link Button', variant: 'link' },
  Severity: { label: 'Button', severity: 'success' },
  SeverityText: { label: 'Button', variant: 'text', severity: 'success' },
  Disabled: { label: 'Button', disabled: true },
  Rounded: { label: 'Button', rounded: true },
  Text: { label: 'Button', variant: 'text' },
  IconOnly: { label: '', icon: 'ti ti-check' },
  Badge: { label: 'Button', severity: 'danger' },
  Sizes: { label: 'Button' },
  CustomIcon: { label: 'Сохранить', iconPosition: 'right' },
};
