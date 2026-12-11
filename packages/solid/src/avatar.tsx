import {
  Avatar as ArkAvatar,
  type AvatarFallbackProps as ArkAvatarFallbackProps,
  type AvatarImageProps as ArkAvatarImageProps,
  type AvatarRootProps as ArkAvatarRootProps,
} from "@ark-ui/solid/avatar";
import {
  avatar,
  avatarFallback,
  avatarImage,
  cn,
  type VariantProps,
} from "@rinci-labs/styles";
import { type JSX, splitProps } from "solid-js";

export interface AvatarProps
  extends ArkAvatarRootProps, VariantProps<typeof avatar> {}
export interface AvatarImageProps extends ArkAvatarImageProps {}
export interface AvatarFallbackProps extends ArkAvatarFallbackProps {}

export function Avatar(props: AvatarProps): JSX.Element {
  const [local, others] = splitProps(props, ["class", "size"]);
  return (
    <ArkAvatar.Root
      {...others}
      class={cn(avatar({ size: local.size }), local.class)}
    />
  );
}

export function AvatarImage(props: AvatarImageProps): JSX.Element {
  const [local, others] = splitProps(props, ["class"]);
  return <ArkAvatar.Image {...others} class={cn(avatarImage, local.class)} />;
}

export function AvatarFallback(props: AvatarFallbackProps): JSX.Element {
  const [local, others] = splitProps(props, ["class"]);
  return (
    <ArkAvatar.Fallback {...others} class={cn(avatarFallback, local.class)} />
  );
}
