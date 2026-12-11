<script lang="ts">
  import { Tabs } from "@ark-ui/svelte/tabs";
  import { cn, tabsList, type VariantProps } from "@rinci-labs/styles";
  import { setTabsVariant } from "./context.js";

  interface Props extends Tabs.ListProps, VariantProps<typeof tabsList> {}

  let { ref = $bindable(null), class: className, variant, ...rest }: Props = $props();

  setTabsVariant(() => variant);
</script>

<Tabs.List bind:ref {...rest} class={cn(tabsList({ variant }), className)} />
