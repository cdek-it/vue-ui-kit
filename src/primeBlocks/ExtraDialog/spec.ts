export const description =
  'Dialog — это универсальное окно (модальное или немодальное) для отображения произвольного содержимого поверх основного контента страницы.';

export const sizes = ['sm', 'base', 'lg', 'xlg'];
export const positions = [
  'center',
  'top',
  'bottom',
  'left',
  'right',
  'topleft',
  'topright',
  'bottomleft',
  'bottomright',
];

export const defaultArgs = {
  header: 'Подтверждение заявки',
  content: 'Заявка на доставку груза №CDEK-2025-00478312 готова к оформлению.',
  size: 'base',
  position: 'center',
  showOverlay: true,
  showMaximize: false,
  showClose: true,
  dismissableMask: false,
  closeOnEscape: true,
  focusOnShow: false,
};

export const storySpecs = {
  Default: {
    description:
      'Базовое модальное окно с заголовком, содержимым и кнопками действий в футере. Управляйте настройками в таблице ниже.',
    args: {},
  },
  Position: {
    description:
      'Позиция окна на экране задаётся пропом `position`: центр, стороны и углы экрана.',
    args: { header: 'Окно сверху', position: 'top' },
  },
  Maximizable: {
    description:
      'С `showMaximize` в заголовке появляется кнопка разворота окна на весь экран; повторное нажатие возвращает исходный размер. Событие `maximize` срабатывает в обоих случаях.',
    args: { header: 'Разворачиваемое окно', showMaximize: true },
  },
  WithoutModal: {
    description:
      'С `showOverlay: false` окно не блокирует фон и не показывает затемнение — пользователь может взаимодействовать с остальным контентом страницы.',
    args: {
      header: 'Маршрут доставки',
      content:
        'Маршрут: Москва → Новосибирск. Это окно не блокирует основной контент.',
      showOverlay: false,
    },
  },
  Responsive: {
    description:
      'Проп `breakpoints` задаёт ширину окна для медиа-брейкпоинтов: при ширине экрана меньше ключа применяется соответствующее значение. Сузьте окно браузера, чтобы увидеть эффект.',
    args: {
      header: 'Адаптивное окно',
      breakpoints: { '960px': '75vw', '640px': '90vw' },
    },
  },
};
