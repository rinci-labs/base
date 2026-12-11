<script lang="ts">
  import { cn, alertDescription } from "@rinci-labs/styles";
  import type { HTMLAttributes } from "svelte/elements";

  interface Props extends HTMLAttributes<HTMLDivElement> {
    ref?: HTMLDivElement | null;
  }

  let { ref = $bindable(null), class: className, children, ...rest }: Props = $props();
</script>

<div bind:this={ref} {...rest} class={cn(alertDescription, className)}>
  {@render children?.()}
</div>
