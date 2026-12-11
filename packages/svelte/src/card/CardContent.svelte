<script lang="ts">
  import { cn, cardContent } from "@rinci-labs/styles";
  import type { HTMLAttributes } from "svelte/elements";

  interface Props extends HTMLAttributes<HTMLDivElement> {
    ref?: HTMLDivElement | null;
  }

  let { ref = $bindable(null), class: className, children, ...rest }: Props = $props();
</script>

<div bind:this={ref} {...rest} class={cn(cardContent, className)}>
  {@render children?.()}
</div>
