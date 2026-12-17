import ExtraButton from './ExtraButton.vue';
import OverlayBadge from 'primevue/overlaybadge';

export const Template = (args) => ({
  components: { ExtraButton },
  setup() {
    return { args };
  },
  template: '<ExtraButton v-bind="args" />',
});

export const TemplateIconOnly = (args) => ({
  components: { ExtraButton },
  setup() {
    return { args };
  },
  template: '<ExtraButton aria-label="Подтвердить" v-bind="args" />',
});

export const TemplateBadge = (args) => {
  const { value = '8', ...buttonArgs } = args;
  return {
    components: { OverlayBadge, ExtraButton },
    setup() {
      return { value, buttonArgs };
    },
    template: `
<OverlayBadge
  :value="value"
  :severity="buttonArgs.severity || 'danger'"
  style="width: max-content"
>
  <ExtraButton v-bind="buttonArgs" />
</OverlayBadge>
`,
  };
};

export const TemplateCustomIcon = (args) => ({
  components: { ExtraButton },
  setup() {
    return { args };
  },
  template: `
<ExtraButton v-bind="args">
  <template #icon="{ class: iconClass }">
    <i :class="[iconClass, 'ti ti-check']" aria-hidden="true" />
  </template>
</ExtraButton>
`,
});
