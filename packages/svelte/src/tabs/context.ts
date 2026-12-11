import type { tabsList, VariantProps } from "@rinci/styles";
import { getContext, setContext } from "svelte";

export type TabsVariant = VariantProps<typeof tabsList>["variant"];

const key = Symbol("rinci-tabs-variant");

export function setTabsVariant(variant: () => TabsVariant): void {
  setContext(key, variant);
}

export function getTabsVariant(): () => TabsVariant {
  return getContext<(() => TabsVariant) | undefined>(key) ?? (() => undefined);
}
