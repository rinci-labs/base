<script lang="ts">
  import { Popover } from "@ark-ui/svelte/popover";
  import { cn, popoverTitle } from "@rinci-labs/styles";

  let { ref = $bindable(null), class: className, ...rest }: Popover.TitleProps = $props();
</script>

<Popover.Title bind:ref {...rest} class={cn(popoverTitle, className)} />
