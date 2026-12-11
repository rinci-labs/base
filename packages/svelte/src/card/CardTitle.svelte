<script lang="ts">
  import { cn, cardTitle } from "@rinci-labs/styles";
  import type { HTMLAttributes } from "svelte/elements";

  interface Props extends HTMLAttributes<HTMLDivElement> {
    ref?: HTMLDivElement | null;
  }

  let { ref = $bindable(null), class: className, children, ...rest }: Props = $props();
</script>

<div bind:this={ref} {...rest} class={cn(cardTitle, className)}>
  {@render children?.()}
</div>
