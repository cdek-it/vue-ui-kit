import { ref } from 'vue';
import { ExtraToast, useExtraToast } from '@/primeBlocks';
import { ExtraButton } from '@/primeBlocks';

const MessageIcons = {
  secondary: 'ti-info-circle',
  success: 'ti-circle-check',
  info: 'ti-info-circle',
  warn: 'ti-alert-triangle',
  error: 'ti-alert-circle',
};

// severity — значения макета (secondary | info | success | warning | danger);
// cls — внутреннее PrimeVue-имя для превью и severity кнопки.
const SEVERITIES = [
  {
    severity: 'secondary',
    cls: 'secondary',
    icon: MessageIcons.secondary,
    label: 'Нейтральное',
  },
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

// Размеры макета (узел sizes 27722:152848): small 272 / base 304 / large 336 / xlarge 400.
const SIZES = [
  {
    key: 'small',
    label: 'Small (272px)',
    width: '17rem',
    group: 'size-small',
  },
  {
    key: 'base',
    label: 'Base (304px)',
    width: '19rem',
    group: 'size-base',
  },
  {
    key: 'large',
    label: 'Large (336px)',
    width: '21rem',
    group: 'size-large',
  },
  {
    key: 'xlarge',
    label: 'X-Large (400px)',
    width: '25rem',
    group: 'size-xlarge',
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
        showTimer: true,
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
        :life="args.life"
        :size="args.size"
        style="z-index:1"
      />

      <div class="grid grid-cols-2 gap-4">
        <div v-for="({ cls, icon }, index) in severities" :key="index">
          <div :class="'p-toast-message p-toast-message-' + cls">
            <div class="p-toast-message-content">
              <span class="extra-toast__media"><i :class="'p-toast-message-icon ti ' + icon"></i></span>
              <div class="p-toast-message-text">
                <span class="p-toast-summary">Заголовок сообщения</span>
                <div class="p-toast-detail">Дополнительная информация</div>
              </div>
            </div>
            <div class="extra-toast__timer"><div class="extra-toast__timer-track"></div><div class="extra-toast__timer-fill" style="animation: none; width: 75%"></div></div>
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
        showTimer: true,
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
        :life="args.life"
        :size="args.size"
        style="z-index:1"
      />

      <div class="grid grid-cols-2 gap-4">
        <div v-for="({ cls, icon }, index) in severities" :key="index">
          <div :class="'p-toast-message p-toast-message-' + cls">
            <div class="p-toast-message-content">
              <span class="extra-toast__media"><i :class="'p-toast-message-icon ti ' + icon"></i></span>
              <div class="p-toast-message-text">
                <span class="p-toast-summary">Заголовок сообщения</span>
                <div class="p-toast-detail">Дополнительная информация</div>
              </div>
              <button class="p-toast-close-button" type="button">
                <i class="ti ti-x"></i>
              </button>
            </div>
            <div class="extra-toast__timer"><div class="extra-toast__timer-track"></div><div class="extra-toast__timer-fill" style="animation: none; width: 75%"></div></div>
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
        showTimer: true,
      });
    };

    return { args, showToast };
  },
  template: `
    <div class="extra-toast">
      <ExtraToast :group="args.group || 'content'" :size="args.size" style="z-index:1">
        <template #content="{ message }">
          <div class="flex flex-col gap-2 mt-2">
            <div class="text-sm">Дополнительный контент</div>
            <div class="flex gap-2">
              <div class="text-sm">Ячейка 1</div>
              <div class="text-sm">Ячейка 2</div>
            </div>
          </div>
        </template>
        <template #footer>
          <div class="text-sm">Футер уведомления</div>
        </template>
      </ExtraToast>
      <div class="p-toast-message p-toast-message-info" style="max-width: var(--p-toast-width)">
        <div class="p-toast-message-content">
          
          <span class="extra-toast__media"><i class="p-toast-message-icon ti ti-info-circle"></i></span>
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
            <div class="extra-toast__timer"><div class="extra-toast__timer-track"></div><div class="extra-toast__timer-fill" style="animation: none; width: 75%"></div></div>
          </div>
        </div>
      </div>
      <div class="flex flex-wrap gap-2 mt-6">
        <ExtraButton label="Показать toast с контентом и футером" @click="showToast" />
      </div>
    </div>
  `,
});

export const TemplateSize = (args) => ({
  components: { ExtraToast, ExtraButton },
  setup() {
    const toast = useExtraToast();
    const currentSize = ref(SIZES[1]);
    const group = args?.group || 'size-preview';

    const showToast = (size) => {
      toast.removeGroup(group);
      currentSize.value = size;

      toast.add({
        severity: 'info',
        ...commonToastConfig,
        caption: 'Размер: ' + size.key + ' (' + size.width + ')',
        showTimer: true,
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
        group="size-preview"
        :size="currentSize.key"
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
            
            <span class="extra-toast__media"><i class="p-toast-message-icon ti ti-info-circle"></i></span>
            <div class="p-toast-message-text">
              <span class="p-toast-summary">Заголовок сообщения</span>
              <div class="p-toast-detail">Размер {{ key }}: {{ width }}</div>
            </div>
            <div class="extra-toast__timer"><div class="extra-toast__timer-track"></div><div class="extra-toast__timer-fill" style="animation: none; width: 75%"></div></div>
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
        showTimer: true,
        showClose: true,
      });
    };

    return { args, showToast };
  },
  template: `
    <div class="extra-toast">
      <ExtraToast :group="args.group || 'basic'" :life="args.life" :size="args.size" :fluid="args.fluid" style="z-index:1" />
      <div class="p-toast-message p-toast-message-info" style="max-width: var(--p-toast-width)">
        <div class="p-toast-message-content">
          
          <span class="extra-toast__media"><i class="p-toast-message-icon ti ti-info-circle"></i></span>
          <div class="p-toast-message-text">
            <span class="p-toast-summary">Заголовок сообщения</span>
            <div class="p-toast-detail">Дополнительная информация</div>
          </div>
          <div class="extra-toast__timer"><div class="extra-toast__timer-track"></div><div class="extra-toast__timer-fill" style="animation: none; width: 75%"></div></div>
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
        :size="args.size"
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
        :size="args.size"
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
