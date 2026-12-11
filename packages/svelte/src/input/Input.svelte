<script lang="ts">
  import { cn, input, type VariantProps } from "@rinci-labs/styles";
  import type { HTMLInputAttributes } from "svelte/elements";

  interface Props
    extends Omit<HTMLInputAttributes, "size" | "files">,
      VariantProps<typeof input> {
    ref?: HTMLInputElement | null;
    files?: FileList | null;
  }

  let {
    ref = $bindable(null),
    value = $bindable(),
    files = $bindable(),
    class: className,
    size,
    type,
    ...rest
  }: Props = $props();
</script>

{#if type === "file"}
  <input
    bind:this={ref}
    bind:files
    bind:value
    type="file"
    {...rest}
    class={cn(input({ size }), className)}
  />
{:else}
  <input bind:this={ref} bind:value {type} {...rest} class={cn(input({ size }), className)} />
{/if}
