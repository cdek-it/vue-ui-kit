import { h, ref } from 'vue';
import { ExtraToast, useExtraToast } from '@/primeBlocks';
import { ExtraButton } from '@/primeBlocks';

const MessageIcons = {
  success: 'ti-circle-check',
  info: 'ti-info-circle',
  warn: 'ti-alert-triangle',
  error: 'ti-alert-circle',
};

// severity — спековые значения (info | success | warning | danger);
// cls — внутреннее PrimeVue-имя для превью и severity кнопки.
const SEVERITIES = [
  {
    severity: 'success',
    cls: 'success',
    icon: MessageIcons.success,
    label: 'Успех',
  },
  {
    severity: 'info',
    cls: 'info',
    icon: MessageIcons.info,
    label: 'Информация',
  },
  {
    severity: 'warning',
    cls: 'warn',
    icon: MessageIcons.warn,
    label: 'Предупреждение',
  },
  {
    severity: 'danger',
    cls: 'error',
    icon: MessageIcons.error,
    label: 'Ошибка',
  },
];

const POSITIONS = [
  { position: 'top-left', label: 'Вверх слева', group: 'pos-top-left' },
  { position: 'top-center', label: 'Вверх по центру', group: 'pos-top-center' },
  { position: 'top-right', label: 'Вверх справа', group: 'pos-top-right' },
  { position: 'bottom-left', label: 'Вниз слева', group: 'pos-bottom-left' },
  {
    position: 'bottom-center',
    label: 'Вниз по центру',
    group: 'pos-bottom-center',
  },
  { position: 'bottom-right', label: 'Вниз справа', group: 'pos-bottom-right' },
];

const SIZES = [
  {
    key: 'sm',
    label: 'Small (17rem)',
    width: '17rem',
    group: 'width-sm',
  },
  {
    key: 'md',
    label: 'Medium (21rem)',
    width: '21rem',
    group: 'width-md',
  },
  {
    key: 'lg',
    label: 'Large (25rem)',
    width: '25rem',
    group: 'width-lg',
  },
  {
    key: 'xlg',
    label: 'X-Large (39.375rem)',
    width: '39.375rem',
    group: 'width-xlg',
  },
];

const commonToastConfig = {
  message: 'Заголовок сообщения',
  caption: 'Дополнительная информация',
};

export const Template = (args) => ({
  components: { ExtraToast, ExtraButton },
  setup() {
    const toast = useExtraToast();

    const showToast = (severity, icon) => {
      toast.add({
        severity,
        ...commonToastConfig,
        life: args.life ?? 5_000,
        icon,
        group: args.group || `story_${Date.now()}`,
      });
    };

    return {
      args,
      showToast,
      severities: SEVERITIES,
    };
  },
  template: `
    <div class="extra-toast">
      <ExtraToast
        :position="args.position"
        :group="args.group"
        :width="args.width"
        style="z-index:1"
      />

      <div class="grid grid-cols-2 gap-4">
        <div v-for="({ cls, icon }, index) in severities" :key="index">
          <div :class="'p-toast-message p-toast-message-' + cls">
            <div class="p-toast-message-content">
              <div class="extra-toast__accent-line"></div>
              <i :class="'p-toast-message-icon ti ' + icon"></i>
              <div class="p-toast-message-text">
                <span class="p-toast-summary">Заголовок сообщения</span>
                <div class="p-toast-detail">Дополнительная информация</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <br>
      <hr>
      <div class="flex flex-wrap gap-2 mt-6">
        <ExtraButton
          v-for="({ severity, cls, icon, label }, index) in severities"
          :key="index"
          :label="'Показать Toast: ' + label"
          :severity="cls === 'error' ? 'danger' : cls"
          @click="showToast(severity, icon)"
        />
      </div>
    </div>
  `,
});

export const TemplateCloseButton = (args) => ({
  components: { ExtraToast, ExtraButton },
  setup() {
    const toast = useExtraToast();

    const showToast = (severity, icon) => {
      toast.add({
        severity,
        ...commonToastConfig,
        life: args.life ?? 5_000,
        icon,
        group: args.group || `story_${Date.now()}`,
        showClose: true,
      });
    };

    return {
      args,
      showToast,
      severities: SEVERITIES,
    };
  },
  template: `
    <div class="extra-toast">
      <ExtraToast
        :position="args.position"
        :group="args.group"
        :width="args.width"
        style="z-index:1"
      />

      <div class="grid grid-cols-2 gap-4">
        <div v-for="({ cls, icon }, index) in severities" :key="index">
          <div :class="'p-toast-message p-toast-message-' + cls">
            <div class="p-toast-message-content">
              <div class="extra-toast__accent-line"></div>
              <i :class="'p-toast-message-icon ti ' + icon"></i>
              <div class="p-toast-message-text">
                <span class="p-toast-summary">Заголовок сообщения</span>
                <div class="p-toast-detail">Дополнительная информация</div>
              </div>
              <button class="p-toast-close-button" type="button">
                <i class="ti ti-x"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
      <br>
      <hr>
      <div class="flex flex-wrap gap-2 mt-6">
        <ExtraButton
          v-for="({ severity, cls, icon, label }, index) in severities"
          :key="index"
          :label="'Показать Toast: ' + label"
          :severity="cls === 'error' ? 'danger' : cls"
          @click="showToast(severity, icon)"
        />
      </div>
    </div>
  `,
});

export const TemplateWithContent = (args) => ({
  components: { ExtraToast, ExtraButton },
  setup() {
    const toast = useExtraToast();
    const group = args.group || 'content';

    const showToast = () => {
      toast.removeGroup(group);
      toast.add({
        group,
        severity: 'info',
        message: 'Заголовок сообщения',
        caption: 'Дополнительная информация',
        showClose: true,
        content: h('div', { class: 'flex flex-col gap-2 mt-2' }, [
          h('div', { class: 'text-sm' }, 'Дополнительный контент'),
          h('div', { class: 'flex gap-2' }, [
            h('div', { class: 'text-sm' }, 'Ячейка 1'),
            h('div', { class: 'text-sm' }, 'Ячейка 2'),
          ]),
        ]),
        footer: h('div', { class: 'text-sm' }, 'Футер уведомления'),
      });
    };

    return { args, showToast };
  },
  template: `
    <div class="extra-toast">
      <ExtraToast :group="args.group || 'content'" :width="args.width" style="z-index:1" />
      <div class="p-toast-message p-toast-message-info" style="max-width: var(--p-toast-width)">
        <div class="p-toast-message-content">
          <div class="extra-toast__accent-line"></div>
          <i class="p-toast-message-icon ti ti-info-circle"></i>
          <div class="p-toast-message-text">
            <span class="p-toast-summary">Заголовок сообщения</span>
            <div class="p-toast-detail">Дополнительная информация</div>
            <div class="flex flex-col gap-2 mt-2">
              <div class="text-sm">Дополнительный контент</div>
              <div class="flex gap-2">
                <div class="text-sm">Ячейка 1</div>
                <div class="text-sm">Ячейка 2</div>
              </div>
            </div>
            <div class="p-toast-footer">
              <div class="text-sm">Футер уведомления</div>
            </div>
          </div>
        </div>
      </div>
      <div class="flex flex-wrap gap-2 mt-6">
        <ExtraButton label="Показать toast с контентом и футером" @click="showToast" />
      </div>
    </div>
  `,
});

export const TemplateCustomContentWithCloseButton = (args) => ({
  components: { ExtraToast, ExtraButton },
  setup() {
    const toast = useExtraToast();

    const showToast = (severity, icon) => {
      toast.add({
        severity,
        ...commonToastConfig,
        life: args.life ?? 5_000,
        icon,
        group: args.group,
      });
    };

    return {
      args,
      showToast,
      severities: SEVERITIES,
    };
  },
  template: `
    <div class="extra-toast">
      <ExtraToast :group="args.group" :width="args.width" style="z-index:1">
        <template #container="{ message, closeCallback }">
          <div class="p-toast-message-content">
            <div class="extra-toast__accent-line"></div>
            <i :class="'p-toast-message-icon ti ' + message.icon"></i>
            <div class="p-toast-message-text">
              <span class="p-toast-summary">{{ message.summary }}</span>
              <div class="p-toast-detail">{{ message.detail }}</div>
              <div class="mt-4">
                <div class="text-sm">Дополнительный контент</div>
              </div>
              <div class="flex gap-2 mt-2">
                <div class="text-sm">Ячейка 1</div>
                <div class="text-sm">Ячейка 2</div>
              </div>
            </div>
            <button
              class="p-button p-component p-button-text p-toast-close-button"
              type="button"
              @click="closeCallback"
            >
              <span class="p-button-icon ti ti-x"></span>
            </button>
          </div>
        </template>
      </ExtraToast>
      <div class="grid grid-cols-2 gap-4">
        <div
          v-for="({ cls, icon }, index) in severities"
          :key="index"
        >
          <div :class="'p-toast-message p-toast-message-' + cls">
            <div class="p-toast-message-content">
              <div class="extra-toast__accent-line"></div>
              <i :class="'p-toast-message-icon ti ' + icon"></i>
              <div class="p-toast-message-text">
                <span class="p-toast-summary">Заголовок сообщения</span>
                <div class="p-toast-detail">Дополнительная информация</div>
                <div class="mt-4">
                  <div class="text-sm">Дополнительный контент</div>
                </div>
                <div class="flex gap-2 mt-2">
                  <div class="text-sm">Ячейка 1</div>
                  <div class="text-sm">Ячейка 2</div>
                </div>
              </div>
              <button class="p-toast-close-button" type="button">
                <i class="ti ti-x"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
      <br>
      <hr>
      <div class="flex flex-wrap gap-2 mt-6">
        <ExtraButton
          v-for="({ severity, cls, icon, label }, index) in severities"
          :key="index"
          :label="'Показать Toast: ' + label"
          :severity="cls === 'error' ? 'danger' : cls"
          @click="showToast(severity, icon)"
        />
      </div>
    </div>
  `,
});

export const TemplateWidth = (args) => ({
  components: { ExtraToast, ExtraButton },
  setup() {
    const toast = useExtraToast();
    const currentSize = ref(SIZES[1]);
    const group = args?.group || 'width-preview';

    const showToast = (size) => {
      toast.removeGroup(group);
      currentSize.value = size;

      toast.add({
        severity: 'info',
        ...commonToastConfig,
        caption: 'Ширина: ' + size.width,
        life: args.life ?? 5_000,
        group,
      });
    };

    return {
      currentSize,
      sizes: SIZES,
      showToast,
    };
  },
  template: `
    <div class="extra-toast">
      <ExtraToast
        group="width-preview"
        :width="currentSize.key"
        style="z-index:1"
      />
      <div class="flex flex-col gap-4">
        <div
          v-for="({ key, width }, index) in sizes"
          :key="index"
          class="p-toast-message p-toast-message-info"
          :style="{ width, maxWidth: '100%' }"
        >
          <div class="p-toast-message-content">
            <div class="extra-toast__accent-line"></div>
            <i class="p-toast-message-icon ti ti-info-circle"></i>
            <div class="p-toast-message-text">
              <span class="p-toast-summary">Заголовок сообщения</span>
              <div class="p-toast-detail">Ширина {{ key }}: {{ width }}</div>
            </div>
          </div>
        </div>
      </div>
      <div class="flex flex-wrap gap-2 mt-6">
        <ExtraButton
          v-for="(size) in sizes"
          :key="size.label"
          :label="size.label"
          @click="showToast(size)"
        />
      </div>
    </div>
  `,
});

export const TemplateBasic = (args) => ({
  components: { ExtraToast, ExtraButton },
  setup() {
    const toast = useExtraToast();
    const group = args.group || 'basic';

    const showToast = () => {
      toast.removeGroup(group);
      toast.add({
        group,
        severity: 'info',
        ...commonToastConfig,
        life: args.life ?? 5_000,
        showClose: true,
      });
    };

    return { args, showToast };
  },
  template: `
    <div class="extra-toast">
      <ExtraToast
        :position="args.position"
        :group="args.group || 'basic'"
        :width="args.width"
        style="z-index:1"
      />
      <div class="p-toast-message p-toast-message-info" style="max-width: var(--p-toast-width)">
        <div class="p-toast-message-content">
          <div class="extra-toast__accent-line"></div>
          <i class="p-toast-message-icon ti ti-info-circle"></i>
          <div class="p-toast-message-text">
            <span class="p-toast-summary">Заголовок сообщения</span>
            <div class="p-toast-detail">Дополнительная информация</div>
          </div>
        </div>
      </div>
      <div class="flex flex-wrap gap-2 mt-6">
        <ExtraButton label="Показать toast" @click="showToast" />
      </div>
    </div>
  `,
});

export const TemplateSticky = (args) => ({
  components: { ExtraToast, ExtraButton },
  setup() {
    const toast = useExtraToast();
    const group = args.group || 'sticky';

    const showSticky = () => {
      toast.removeGroup(group);
      // showTimer: false — сообщение не получает таймер автозакрытия (sticky):
      // закрывается только кнопкой закрытия, поэтому передаём showClose: true.
      toast.add({
        group,
        severity: 'success',
        message: 'Несгораемое уведомление',
        caption: 'Не закроется само — закройте кнопкой справа',
        showClose: true,
        showTimer: false,
      });
    };

    const showAuto = () => {
      toast.removeGroup(group);
      toast.add({
        group,
        severity: 'info',
        message: 'Обычное уведомление',
        caption: 'Закроется само через 3 секунды',
        showClose: true,
        showTimer: true,
        life: 3_000,
      });
    };

    return { args, showSticky, showAuto };
  },
  template: `
    <div class="extra-toast">
      <ExtraToast
        :group="args.group || 'sticky'"
        :width="args.width"
        style="z-index:1"
      />
      <p class="text-sm mb-4">
        Sticky-уведомление задаётся полем <code>showTimer: false</code> — оно не получает
        таймер автозакрытия и остаётся на экране до закрытия пользователем. Кнопка закрытия
        обязательна, иначе уведомление нельзя убрать.
      </p>
      <div class="flex flex-wrap gap-2">
        <ExtraButton label="Показать несгораемый toast" severity="success" @click="showSticky" />
        <ExtraButton label="Показать сгораемый toast (3 с)" @click="showAuto" />
      </div>
    </div>
  `,
});

export const TemplatePosition = (args) => ({
  components: { ExtraToast, ExtraButton },
  setup() {
    const toast = useExtraToast();

    const showToast = (group, position) => {
      toast.add({
        group,
        severity: 'info',
        ...commonToastConfig,
        caption: 'Позиция: ' + position,
        life: 5_000,
      });
    };

    return {
      args,
      showToast,
      positions: POSITIONS,
    };
  },
  template: `
    <div class="extra-toast">
      <ExtraToast
        v-for="({ position, group }) in positions"
        :key="group"
        :position="position"
        :group="group"
        :width="args.width"
        style="z-index:1"
      />
      <div class="grid grid-cols-3 gap-2">
        <ExtraButton
          v-for="({ position, label, group }) in positions"
          :key="group"
          :label="label"
          @click="showToast(group, position)"
        />
      </div>
    </div>
  `,
});
