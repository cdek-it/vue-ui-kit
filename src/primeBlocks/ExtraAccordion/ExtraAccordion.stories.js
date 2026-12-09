import { h } from 'vue';
import { useArgs } from 'storybook/preview-api';
import ExtraAccordion from './ExtraAccordion.vue';
import ExtraAccordionPanel from './ExtraAccordionPanel.vue';
import { spec, storyArgs } from './spec';

const secondHeader = 'Header II';
const firstContent = 'Содержимое первой панели.';
const secondContent = 'Содержимое второй панели.';

const render = (args, { controlled = false } = {}) => {
  const updateArgs = controlled ? useArgs()[1] : undefined;

  return {
    setup: () => () =>
      h(
        ExtraAccordion,
        {
          multiple: args.multiple,
          onOpen: args.onOpen,
          onClose: args.onClose,
        },
        () => [
          h(
            ExtraAccordionPanel,
            {
              icon: args.icon,
              expanded: args.expanded,
              disabled: args.disabled,
              'onUpdate:expanded':
                updateArgs && ((expanded) => updateArgs({ expanded })),
            },
            {
              header: () => 'Header I',
              content: () => firstContent,
            }
          ),
          h(
            ExtraAccordionPanel,
            { icon: 'ti ti-settings' },
            {
              header: () => secondHeader,
              content: () => secondContent,
            }
          ),
        ]
      ),
  };
};

const renderSource = (_, { args, parameters }) => {
  const icon = args.icon
    ?.replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;');
  const panelAttrs = [
    icon && `icon="${icon}"`,
    parameters.controlled
      ? 'v-model:expanded="expanded"'
      : args.expanded && 'expanded',
    args.disabled && 'disabled',
  ]
    .filter(Boolean)
    .join(' ');

  return `<ExtraAccordion${args.multiple ? ' multiple' : ''}>
  <ExtraAccordionPanel${panelAttrs ? ' ' + panelAttrs : ''}>
    <template #header>Header I</template>
    <template #content>${firstContent}</template>
  </ExtraAccordionPanel>
  <ExtraAccordionPanel icon="ti ti-settings">
    <template #header>${secondHeader}</template>
    <template #content>${secondContent}</template>
  </ExtraAccordionPanel>
</ExtraAccordion>`;
};

export default {
  title: 'Extra/ExtraAccordion',
  id: 'prime-blocks-extraaccordion',
  component: ExtraAccordion,
  subcomponents: { ExtraAccordionPanel },
  tags: ['autodocs'],
  render,
  args: storyArgs.Default,
  parameters: {
    docs: {
      description: { component: spec.description },
      source: { type: 'dynamic', transform: renderSource },
    },
    designToken: { disable: false },
    designTokens: { prefix: spec.designTokensPrefix },
  },
  argTypes: {
    multiple: {
      control: 'boolean',
      description: 'Позволяет открывать несколько панелей одновременно',
    },
    icon: { control: 'text', description: 'Класс иконки первой панели' },
    expanded: { control: 'boolean', description: 'Раскрыта ли первая панель' },
    disabled: {
      control: 'boolean',
      description: 'Недоступна ли первая панель',
    },
    onOpen: { action: 'open' },
    onClose: { action: 'close' },
  },
};

export const Default = { args: storyArgs.Default };
export const Multiple = { args: storyArgs.Multiple };
export const Disabled = { args: storyArgs.Disabled };
export const Controlled = {
  render: (args) => render(args, { controlled: true }),
  args: storyArgs.Controlled,
  parameters: { controlled: true },
};
