<script lang="ts">
  import { RadioGroup } from "@ark-ui/svelte/radio-group";
  import {
    cn,
    radioGroupItem,
    radioGroupItemControl,
    radioGroupItemText,
  } from "@rinci-labs/styles";

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...rest
  }: RadioGroup.ItemProps = $props();
</script>

<RadioGroup.Item bind:ref {...rest} class={cn(radioGroupItem, className)}>
  <RadioGroup.ItemControl class={radioGroupItemControl} />
  {#if children}
    <RadioGroup.ItemText class={radioGroupItemText}>
      {@render children()}
    </RadioGroup.ItemText>
  {/if}
  <RadioGroup.ItemHiddenInput />
</RadioGroup.Item>
