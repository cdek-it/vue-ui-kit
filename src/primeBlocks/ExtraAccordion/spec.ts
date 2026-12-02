import type { ExtraStorySpec } from '../storybook/storyMeta';
import type { ExtraAccordionPanelProps, ExtraAccordionProps } from './types';

export const spec: ExtraStorySpec = {
  description: 'Группирует контент в раскрывающиеся панели.',
  importName: 'ExtraAccordion',
  figmaUrl:
    'https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=24043-1592',
  designTokensPrefix: '--p-accordion',
};

const defaults = {
  multiple: false,
  expanded: true,
  disabled: false,
  icon: 'ti ti-user',
};

export const storyArgs: Record<
  string,
  ExtraAccordionProps & ExtraAccordionPanelProps
> = {
  Default: defaults,
  Multiple: { ...defaults, multiple: true },
  Disabled: { ...defaults, disabled: true, expanded: false },
  Controlled: defaults,
};
