import type { ExtraStorySpec } from '../storybook/storyMeta';
import type { ExtraTagProps } from './types';

export const spec: ExtraStorySpec = {
  description:
    'Tag — это компонент для цветового выделения и классификации элементов интерфейса.',
  importName: 'ExtraTag',
  figmaUrl:
    'https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=24043-13865',
  designTokensPrefix: '--p-tag',
};

export const storyArgs: Record<string, ExtraTagProps> = {
  Default: { value: 'Tag' },
  Severity: { value: 'Tag', severity: 'success' },
  Icon: { value: 'Verified', severity: 'info', icon: 'ti ti-check' },
  Rounded: { value: 'Rounded', severity: 'success', rounded: true },
};
