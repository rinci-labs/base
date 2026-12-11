<script lang="ts">
  import { Avatar } from "@ark-ui/svelte/avatar";
  import { cn, avatarImage } from "@rinci-labs/styles";

  let { ref = $bindable(null), class: className, ...rest }: Avatar.ImageProps = $props();
</script>

<Avatar.Image bind:ref {...rest} class={cn(avatarImage, className)} />
