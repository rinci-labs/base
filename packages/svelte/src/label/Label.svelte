<script lang="ts">
  import { cn, label } from "@rinci-labs/styles";
  import type { HTMLLabelAttributes } from "svelte/elements";

  interface Props extends HTMLLabelAttributes {
    ref?: HTMLLabelElement | null;
  }

  let { ref = $bindable(null), class: className, children, ...rest }: Props = $props();
</script>

<label bind:this={ref} {...rest} class={cn(label, className)}>
  {@render children?.()}
</label>
