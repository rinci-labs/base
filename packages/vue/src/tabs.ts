import { Tabs as ArkTabs } from "@ark-ui/vue";
import {
  tabsContent,
  tabsList,
  tabsRoot,
  tabsTrigger,
  type VariantProps,
} from "@rinci-labs/styles";
import {
  type DefineSetupFnComponent,
  defineComponent,
  type InjectionKey,
  inject,
  provide,
} from "vue";
import { part, type PropsOf, withClass } from "./_shared.js";

type TabsVariant = VariantProps<typeof tabsList>["variant"];

const tabsVariantKey: InjectionKey<() => TabsVariant> = Symbol("tabs-variant");

export type TabsProps = PropsOf<typeof ArkTabs.Root>;
export type TabsListProps = PropsOf<typeof ArkTabs.List> &
  VariantProps<typeof tabsList>;
export type TabsTriggerProps = PropsOf<typeof ArkTabs.Trigger>;
export type TabsContentProps = PropsOf<typeof ArkTabs.Content>;

export const Tabs: DefineSetupFnComponent<TabsProps> =
  defineComponent<TabsProps>(
    (_props, { attrs, slots }) =>
      () =>
        part(ArkTabs.Root, withClass(attrs, tabsRoot), slots),
    { name: "Tabs", inheritAttrs: false },
  );

export const TabsList: DefineSetupFnComponent<TabsListProps> =
  defineComponent<TabsListProps>(
    (props, { attrs, slots }) => {
      provide(tabsVariantKey, () => props.variant);
      return () =>
        part(
          ArkTabs.List,
          withClass(attrs, tabsList({ variant: props.variant })),
          slots,
        );
    },
    { name: "TabsList", inheritAttrs: false, props: ["variant"] },
  );

export const TabsTrigger: DefineSetupFnComponent<TabsTriggerProps> =
  defineComponent<TabsTriggerProps>(
    (_props, { attrs, slots }) => {
      const variant = inject(tabsVariantKey, () => undefined);
      return () =>
        part(
          ArkTabs.Trigger,
          withClass(attrs, tabsTrigger({ variant: variant() })),
          slots,
        );
    },
    { name: "TabsTrigger", inheritAttrs: false },
  );

export const TabsContent: DefineSetupFnComponent<TabsContentProps> =
  defineComponent<TabsContentProps>(
    (_props, { attrs, slots }) =>
      () =>
        part(ArkTabs.Content, withClass(attrs, tabsContent), slots),
    { name: "TabsContent", inheritAttrs: false },
  );
