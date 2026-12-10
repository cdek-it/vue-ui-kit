import { ref } from 'vue';
import { ExtraToast, useExtraToast } from '@/primeBlocks';
import { ExtraButton } from '@/primeBlocks';

const MessageIcons = {
  success: 'ti-circle-check',
  info: 'ti-info-circle',
  warn: 'ti-alert-triangle',
  error: 'ti-alert-circle',
};

const SEVERITIES = [
  { type: 'success', icon: MessageIcons.success, label: 'Успех' },
  { type: 'info', icon: MessageIcons.info, label: 'Информация' },
  { type: 'warn', icon: MessageIcons.warn, label: 'Предупреждение' },
  { type: 'error', icon: MessageIcons.error, label: 'Ошибка' },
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
  summary: 'Заголовок сообщения',
  detail: 'Дополнительная информация',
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
        <div v-for="({ type, icon }, index) in severities" :key="index">
          <div :class="'p-toast-message p-toast-message-' + type">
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
          v-for="({ type, icon, label }, index) in severities"
          :key="index"
          :label="'Показать Toast: ' + label"
          :severity="type === 'error' ? 'danger' : type"
          @click="showToast(type, icon)"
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
        closable: true,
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
        <div v-for="({ type, icon }, index) in severities" :key="index">
          <div :class="'p-toast-message p-toast-message-' + type">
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
          v-for="({ type, icon, label }, index) in severities"
          :key="index"
          :label="'Показать Toast: ' + label"
          :severity="type === 'error' ? 'danger' : type"
          @click="showToast(type, icon)"
        />
      </div>
    </div>
  `,
});

export const TemplateWithContent = (args) => ({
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
      severities: SEVERITIES,
      showToast,
    };
  },
  template: `
    <div class="extra-toast">
      <ExtraToast :group="args.group" :width="args.width" style="z-index:1">
        <template #container="{ message }">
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
          </div>
        </template>
      </ExtraToast>
      <div class="grid grid-cols-2 gap-4">
        <div v-for="({ type, icon }, idx) in severities" :key="idx">
          <div :class="'p-toast-message p-toast-message-' + type">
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
            </div>
          </div>
        </div>
      </div>
      <br>
      <hr>
      <div class="flex flex-wrap gap-2 mt-6">
        <ExtraButton
          v-for="({ type, icon, label }, index) in severities"
          :key="index"
          :label="'Показать Toast: ' + label"
          :severity="type === 'error' ? 'danger' : type"
          @click="showToast(type, icon)"
        />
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
          v-for="({ type, icon }, index) in severities"
          :key="index"
        >
          <div :class="'p-toast-message p-toast-message-' + type">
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
          v-for="({ type, icon, label }, index) in severities"
          :key="index"
          :label="'Показать Toast: ' + label"
          :severity="type === 'error' ? 'danger' : type"
          @click="showToast(type, icon)"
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
        detail: 'Ширина: ' + size.width,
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
        closable: true,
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
      // Без поля life сообщение не получает таймер автозакрытия (sticky):
      // закрывается только кнопкой закрытия, поэтому передаём closable: true.
      toast.add({
        group,
        severity: 'success',
        summary: 'Несгораемое уведомление',
        detail: 'Не закроется само — закройте кнопкой справа',
        closable: true,
      });
    };

    const showAuto = () => {
      toast.removeGroup(group);
      toast.add({
        group,
        severity: 'info',
        summary: 'Обычное уведомление',
        detail: 'Закроется само через 3 секунды',
        closable: true,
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
        Sticky-уведомление не получает таймер автозакрытия (поле <code>life</code> не передаётся)
        и остаётся на экране до закрытия пользователем. Кнопка закрытия обязательна,
        иначе уведомление нельзя убрать.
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
        detail: 'Позиция: ' + position,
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
