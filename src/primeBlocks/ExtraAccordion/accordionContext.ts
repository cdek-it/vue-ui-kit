import type { InjectionKey } from 'vue';

interface AccordionContext {
  register: (id: string, notify: (expanded: boolean) => void) => () => void;
  setExpanded: (id: string, expanded: boolean) => void;
}

export const accordionContext: InjectionKey<AccordionContext> =
  Symbol('ExtraAccordion');
