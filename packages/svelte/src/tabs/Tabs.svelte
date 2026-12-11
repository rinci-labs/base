<script lang="ts">
  import { Tabs } from "@ark-ui/svelte/tabs";
  import { cn, tabsRoot } from "@rinci-labs/styles";

  let { ref = $bindable(null), value = $bindable(), class: className, ...rest }: Tabs.RootProps = $props();
</script>

<Tabs.Root bind:ref bind:value {...rest} class={cn(tabsRoot, className)} />
