export const description =
  'Tooltip — это компонент, который отображает информационный текст при наведении на элемент.';

export const positions = ['top', 'bottom', 'left', 'right'];
export const events = ['hover', 'focus'];

export const defaultArgs = {
  text: 'Это текст подсказки',
  label: 'Label',
  position: 'right',
  event: 'hover',
  showDelay: 0,
  hideDelay: 0,
};

export const storySpecs = {
  Default: {
    description:
      'Базовый вариант интерактивной подсказки. Настраивайте текст и позицию в таблице ниже.',
    args: {},
  },
  Position: {
    description:
      'Демонстрация различных положений подсказки относительно элемента.',
    args: { text: 'Подсказка сверху', position: 'top' },
  },
  Event: {
    description:
      'Настройка события, по которому должен отображаться тултип (например, при фокусе).',
    args: { text: 'Подсказка при фокусе', event: 'focus' },
  },
  Delay: {
    description:
      'Настройка задержки появления (`showDelay`) и исчезновения (`hideDelay`) подсказки в миллисекундах.',
    args: { text: 'Подсказка с задержкой', showDelay: 1000, hideDelay: 500 },
  },
};
