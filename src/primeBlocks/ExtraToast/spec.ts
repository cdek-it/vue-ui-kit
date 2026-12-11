import type { ExtraStorySpec } from '../storybook/storyMeta';

export const extraToastSpec: ExtraStorySpec = {
  description:
    '`Toast` используется для отображения всплывающих уведомлений поверх интерфейса. Требует подключения плагина `ExtraToastService` при инициализации приложения. `<ExtraToast>` задаёт дефолт таймера пропом `life` (5000). Сообщение с `showTimer: false` не получает таймер автозакрытия (sticky) и остаётся на экране до закрытия пользователем. Свойства сообщения (`severity`/`message`/`caption`/`showClose`/`showTimer`) и событие `onClose` передаются в объекте `useExtraToast().add({...})`; контент и футер — слоты `content`/`footer` контейнера (scoped, получают `message`). Для программного скрытия — `removeGroup(group)` / `removeAllGroups()` / `remove(message)`. Слот messageicon заменяет иконку стандартного сообщения; message и container полностью заменяют соответствующее содержимое и имеют приоритет.',
  importName: 'ExtraToast',
  figmaUrl:
    'https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=15953-4475&m=dev',
  designTokensPrefix: '--p-toast',
  usageSnippet: `import { createApp } from 'vue';
import { ExtraToastService } from '@cdek-it/vue-ui-kit';

const app = createApp(App);
app.use(ExtraToastService);`,
  usageSnippetLanguage: 'ts',
};
