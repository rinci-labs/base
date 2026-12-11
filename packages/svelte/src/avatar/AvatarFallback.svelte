<script lang="ts">
  import { Avatar } from "@ark-ui/svelte/avatar";
  import { cn, avatarFallback } from "@rinci-labs/styles";

  let { ref = $bindable(null), class: className, ...rest }: Avatar.FallbackProps = $props();
</script>

<Avatar.Fallback bind:ref {...rest} class={cn(avatarFallback, className)} />
