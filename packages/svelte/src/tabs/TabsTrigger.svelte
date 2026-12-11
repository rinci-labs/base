<script lang="ts">
  import { Tabs } from "@ark-ui/svelte/tabs";
  import { cn, tabsTrigger } from "@rinci-labs/styles";
  import { getTabsVariant } from "./context.js";

  let { ref = $bindable(null), class: className, ...rest }: Tabs.TriggerProps = $props();

  const variant = getTabsVariant();
</script>

<Tabs.Trigger bind:ref {...rest} class={cn(tabsTrigger({ variant: variant() }), className)} />
