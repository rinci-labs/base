<script lang="ts">
  import { cn, textarea, type VariantProps } from "@rinci-labs/styles";
  import type { HTMLTextareaAttributes } from "svelte/elements";

  interface Props extends HTMLTextareaAttributes, VariantProps<typeof textarea> {
    ref?: HTMLTextAreaElement | null;
  }

  let {
    ref = $bindable(null),
    value = $bindable(),
    class: className,
    size,
    ...rest
  }: Props = $props();
</script>

<textarea bind:this={ref} bind:value {...rest} class={cn(textarea({ size }), className)}></textarea>
