import type { ExtraStorySpec } from '../storybook/storyMeta';
import type { ExtraBadgeProps } from './types';

export const extraBadgeSpec: ExtraStorySpec = {
  description: 'Используется для отображения статусов, уведомлений и меток.',
  importName: 'ExtraBadge',
  figmaUrl:
    'https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=24043-13668',
  designTokensPrefix: '--p-badge',
};

export const badgeStoryArgs: Record<string, ExtraBadgeProps> = {
  default: {},
  sizes: { size: 'large' },
  severity: { severity: 'success' },
  dot: { dot: true, severity: 'danger' },
};
