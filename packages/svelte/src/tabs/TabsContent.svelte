<script lang="ts">
  import { Tabs } from "@ark-ui/svelte/tabs";
  import { cn, tabsContent } from "@rinci/styles";

  let { ref = $bindable(null), class: className, ...rest }: Tabs.ContentProps = $props();
</script>

<Tabs.Content bind:ref {...rest} class={cn(tabsContent, className)} />
