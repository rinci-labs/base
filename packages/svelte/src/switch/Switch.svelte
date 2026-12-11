<script lang="ts">
  import { Switch } from "@ark-ui/svelte/switch";
  import {
    cn,
    switchControl,
    switchLabel,
    switchRoot,
    switchThumb,
    type VariantProps,
  } from "@rinci-labs/styles";

  interface Props extends Switch.RootProps, VariantProps<typeof switchControl> {}

  let {
    ref = $bindable(null),
    checked = $bindable(),
    class: className,
    size,
    children,
    ...rest
  }: Props = $props();
</script>

<Switch.Root bind:ref bind:checked {...rest} class={cn(switchRoot, className)}>
  <Switch.Control class={switchControl({ size })}>
    <Switch.Thumb class={switchThumb({ size })} />
  </Switch.Control>
  {#if children}
    <Switch.Label class={switchLabel}>
      {@render children()}
    </Switch.Label>
  {/if}
  <Switch.HiddenInput />
</Switch.Root>
