import type { ExtraStorySpec } from '../storybook/storyMeta';
import type { ExtraProgressSpinnerProps } from './types';

export const spec: ExtraStorySpec = {
  description: 'Используется для отображения неопределенного времени ожидания.',
  importName: 'ExtraProgressSpinner',
  figmaUrl:
    'https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=24043-15392',
  designTokensPrefix: '--p-progressspinner',
};

export const storyArgs: Record<string, ExtraProgressSpinnerProps> = {
  Default: { size: 'md', fill: 'primary' },
  Sizes: { size: 'lg', fill: 'primary' },
  Animation: { size: 'xl', fill: 'primary' },
};
