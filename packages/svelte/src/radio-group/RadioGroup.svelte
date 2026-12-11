<script lang="ts">
  import { RadioGroup } from "@ark-ui/svelte/radio-group";
  import { cn, radioGroupRoot } from "@rinci-labs/styles";

  let { ref = $bindable(null), value = $bindable(), class: className, ...rest }: RadioGroup.RootProps = $props();
</script>

<RadioGroup.Root bind:ref bind:value {...rest} class={cn(radioGroupRoot, className)} />
