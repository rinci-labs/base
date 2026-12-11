<script lang="ts">
  import { cn, separator, type VariantProps } from "@rinci-labs/styles";
  import type { HTMLAttributes } from "svelte/elements";

  interface Props extends HTMLAttributes<HTMLDivElement>, VariantProps<typeof separator> {
    ref?: HTMLDivElement | null;
  }

  let { ref = $bindable(null), class: className, orientation, ...rest }: Props = $props();

  const resolved = $derived(orientation ?? "horizontal");
</script>

<div
  bind:this={ref}
  role="separator"
  aria-orientation={resolved}
  data-orientation={resolved}
  {...rest}
  class={cn(separator({ orientation }), className)}
></div>
