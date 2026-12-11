<script lang="ts">
  import { Portal } from "@ark-ui/svelte/portal";
  import { Popover } from "@ark-ui/svelte/popover";
  import { cn, popoverContent } from "@rinci-labs/styles";

  let { ref = $bindable(null), class: className, ...rest }: Popover.ContentProps = $props();
</script>

<Portal>
  <Popover.Positioner>
    <Popover.Content bind:ref {...rest} class={cn(popoverContent, className)} />
  </Popover.Positioner>
</Portal>
