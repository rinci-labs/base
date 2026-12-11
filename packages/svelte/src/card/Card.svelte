<script lang="ts">
  import { cn, card, type VariantProps } from "@rinci-labs/styles";
  import type { HTMLAttributes } from "svelte/elements";

  interface Props extends HTMLAttributes<HTMLDivElement>, VariantProps<typeof card> {
    ref?: HTMLDivElement | null;
  }

  let { ref = $bindable(null), class: className, variant, children, ...rest }: Props = $props();
</script>

<div bind:this={ref} {...rest} class={cn(card({ variant }), className)}>
  {@render children?.()}
</div>
