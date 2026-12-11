<script lang="ts">
  import { Popover } from "@ark-ui/svelte/popover";
  import { cn, popoverDescription } from "@rinci-labs/styles";

  let { ref = $bindable(null), class: className, ...rest }: Popover.DescriptionProps = $props();
</script>

<Popover.Description bind:ref {...rest} class={cn(popoverDescription, className)} />
