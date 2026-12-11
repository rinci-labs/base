import {
  type TabContentProps as ArkTabContentProps,
  type TabListProps as ArkTabListProps,
  Tabs as ArkTabs,
  type TabsRootProps as ArkTabsRootProps,
  type TabTriggerProps as ArkTabTriggerProps,
} from "@ark-ui/solid/tabs";
import {
  cn,
  tabsContent,
  tabsList,
  tabsRoot,
  tabsTrigger,
  type VariantProps,
} from "@rinci-labs/styles";
import {
  type Accessor,
  createContext,
  type JSX,
  splitProps,
  useContext,
} from "solid-js";

type TabsVariant = VariantProps<typeof tabsList>["variant"];

const TabsVariantContext = createContext<Accessor<TabsVariant>>(
  () => undefined,
);

export interface TabsProps extends ArkTabsRootProps {}
export interface TabsListProps
  extends ArkTabListProps, VariantProps<typeof tabsList> {}
export interface TabsTriggerProps extends ArkTabTriggerProps {}
export interface TabsContentProps extends ArkTabContentProps {}

export function Tabs(props: TabsProps): JSX.Element {
  const [local, others] = splitProps(props, ["class"]);
  return <ArkTabs.Root {...others} class={cn(tabsRoot, local.class)} />;
}

export function TabsList(props: TabsListProps): JSX.Element {
  const [local, others] = splitProps(props, ["class", "variant"]);
  return (
    <TabsVariantContext.Provider value={() => local.variant}>
      <ArkTabs.List
        {...others}
        class={cn(tabsList({ variant: local.variant }), local.class)}
      />
    </TabsVariantContext.Provider>
  );
}

export function TabsTrigger(props: TabsTriggerProps): JSX.Element {
  const [local, others] = splitProps(props, ["class"]);
  const variant = useContext(TabsVariantContext);
  return (
    <ArkTabs.Trigger
      {...others}
      class={cn(tabsTrigger({ variant: variant() }), local.class)}
    />
  );
}

export function TabsContent(props: TabsContentProps): JSX.Element {
  const [local, others] = splitProps(props, ["class"]);
  return <ArkTabs.Content {...others} class={cn(tabsContent, local.class)} />;
}
