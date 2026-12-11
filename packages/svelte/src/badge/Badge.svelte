<script lang="ts">
  import { cn, badge, type VariantProps } from "@rinci-labs/styles";
  import type { HTMLAttributes } from "svelte/elements";

  interface Props extends HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badge> {
    ref?: HTMLSpanElement | null;
  }

  let { ref = $bindable(null), class: className, variant, size, children, ...rest }: Props = $props();
</script>

<span bind:this={ref} {...rest} class={cn(badge({ variant, size }), className)}>
  {@render children?.()}
</span>
