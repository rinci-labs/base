<script lang="ts">
  import { cn, button, type VariantProps } from "@rinci-labs/styles";
  import type { HTMLButtonAttributes } from "svelte/elements";

  interface Props extends HTMLButtonAttributes, VariantProps<typeof button> {
    ref?: HTMLButtonElement | null;
  }

  let { ref = $bindable(null), class: className, variant, size, children, ...rest }: Props = $props();
</script>

<button bind:this={ref} {...rest} class={cn(button({ variant, size }), className)}>
  {@render children?.()}
</button>
