import { cn } from "@rinci-labs/styles";
import {
  type Component,
  h,
  normalizeClass,
  type Slots,
  type VNode,
  type VNodeChild,
} from "vue";

export type Attrs = Record<string, unknown>;

export type PropsOf<T> = T extends new (...args: never[]) => { $props: infer P }
  ? P
  : never;

export interface ModelModifiers {
  trim?: boolean;
  number?: boolean;
}

export function withClass(attrs: Attrs, recipe: string): Attrs {
  return { ...attrs, class: cn(recipe, normalizeClass(attrs.class)) };
}

export function part(
  component: Component,
  props: Attrs | null,
  children?: Slots | { default: () => VNodeChild },
): VNode {
  return h(component, props, children);
}

export function readFieldValue(
  event: Event,
  modifiers: ModelModifiers | undefined,
): string | number | undefined {
  const target = event.target;
  if (
    !(
      target instanceof HTMLInputElement ||
      target instanceof HTMLTextAreaElement
    )
  ) {
    return undefined;
  }
  const value = modifiers?.trim ? target.value.trim() : target.value;
  if (!modifiers?.number) return value;
  const parsed = Number.parseFloat(value);
  return Number.isNaN(parsed) ? value : parsed;
}
