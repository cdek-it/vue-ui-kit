import type { Ref } from 'vue';

export type ExtraMenuElementLike =
  | HTMLElement
  | Ref<HTMLElement | null | undefined>;
export type ExtraMenuAnchorLike =
  | Event
  | ExtraMenuElementLike
  | { x: number; y: number };

export interface ExtraMenuAction {
  label: string;
  caption?: string;
  icon?: string;
  iconEnd?: string;
  selected?: boolean;
  visible?: boolean;
  href?: string;
  target?: '_self' | '_blank';
  command?: (event: ExtraMenuItemSelectEvent) => void;
  id?: string;
}

export interface ExtraMenuSeparator {
  separator: true;
}

export interface ExtraMenuGroup {
  label: string;
  items: (ExtraMenuAction | ExtraMenuSeparator)[];
  visible?: boolean;
  id?: string;
}

// ExtraMenuItem уже экспортируется как Vue-компонент.
export type ExtraMenuEntry =
  | ExtraMenuAction
  | ExtraMenuGroup
  | ExtraMenuSeparator;

export interface ExtraMenuItemSelectEvent {
  item: ExtraMenuAction;
  originalEvent: Event;
}

export interface ExtraMenuProps {
  items?: ExtraMenuEntry[];
  popup?: boolean;
  open?: boolean;
  appendTo?: 'body' | 'self' | ExtraMenuElementLike;
  ariaLabel?: string;
}
