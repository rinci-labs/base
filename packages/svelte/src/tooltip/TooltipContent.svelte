<script lang="ts">
  import { Portal } from "@ark-ui/svelte/portal";
  import { Tooltip } from "@ark-ui/svelte/tooltip";
  import { cn, tooltipContent } from "@rinci-labs/styles";

  let { ref = $bindable(null), class: className, ...rest }: Tooltip.ContentProps = $props();
</script>

<Portal>
  <Tooltip.Positioner>
    <Tooltip.Content bind:ref {...rest} class={cn(tooltipContent, className)} />
  </Tooltip.Positioner>
</Portal>
