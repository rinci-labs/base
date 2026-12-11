<script lang="ts">
  import { cn, alert, type VariantProps } from "@rinci-labs/styles";
  import type { HTMLAttributes } from "svelte/elements";

  interface Props extends HTMLAttributes<HTMLDivElement>, VariantProps<typeof alert> {
    ref?: HTMLDivElement | null;
  }

  let { ref = $bindable(null), class: className, variant, children, ...rest }: Props = $props();
</script>

<div bind:this={ref} role="alert" {...rest} class={cn(alert({ variant }), className)}>
  {@render children?.()}
</div>
