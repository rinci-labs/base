<script lang="ts">
  import { Avatar } from "@ark-ui/svelte/avatar";
  import { avatar, cn, type VariantProps } from "@rinci-labs/styles";

  interface Props extends Avatar.RootProps, VariantProps<typeof avatar> {}

  let { ref = $bindable(null), class: className, size, ...rest }: Props = $props();
</script>

<Avatar.Root bind:ref {...rest} class={cn(avatar({ size }), className)} />
