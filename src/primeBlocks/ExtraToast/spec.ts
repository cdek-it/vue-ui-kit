import type { ExtraStorySpec } from '../storybook/storyMeta';

export const extraToastSpec: ExtraStorySpec = {
  description:
    '`Toast` используется для отображения всплывающих уведомлений поверх интерфейса. Требует подключения плагина `ExtraToastService` при инициализации приложения. `<ExtraToast>` задаёт дефолт таймера пропом `life` (5000) и имеет размеры `size` (small 272 / base 304 / large 336 / xlarge 400) и растягивается на всю ширину экрана пропом `fluid`. Сообщение с `showTimer: false` не получает таймер автозакрытия (sticky) и остаётся на экране до закрытия пользователем; при заданном `life` внизу сообщения рисуется полоса таймера. Свойства сообщения (`severity`: secondary (по умолчанию) | info | success | warning | danger, `message`/`caption`/`showClose`/`showTimer`/`showIcon`/`image`) и событие `onClose` передаются в объекте `useExtraToast().add({...})`; `image` (URL) показывает изображение 32×32 вместо иконки, `showIcon: false` скрывает медиа-слот. Контент и футер — слоты `content`/`footer` контейнера (scoped, получают `message`). Для программного скрытия — `removeGroup(group)` / `removeAllGroups()` / `remove(message)`. Слот messageicon заменяет иконку стандартного сообщения; message и container полностью заменяют соответствующее содержимое и имеют приоритет.',
  importName: 'ExtraToast',
  figmaUrl:
    'https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/Extra-UI-Kit--DS---alpha-?node-id=27697-170415&m=dev',
  designTokensPrefix: '--p-toast',
  usageSnippet: `import { createApp } from 'vue';
import { ExtraToastService } from '@cdek-it/vue-ui-kit';

const app = createApp(App);
app.use(ExtraToastService);`,
  usageSnippetLanguage: 'ts',
};
