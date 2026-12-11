import { Avatar as ArkAvatar } from "@ark-ui/vue";
import {
  avatar,
  avatarFallback,
  avatarImage,
  type VariantProps,
} from "@rinci-labs/styles";
import { type DefineSetupFnComponent, defineComponent } from "vue";
import { part, type PropsOf, withClass } from "./_shared.js";

export type AvatarProps = PropsOf<typeof ArkAvatar.Root> &
  VariantProps<typeof avatar>;
export type AvatarImageProps = PropsOf<typeof ArkAvatar.Image>;
export type AvatarFallbackProps = PropsOf<typeof ArkAvatar.Fallback>;

export const Avatar: DefineSetupFnComponent<AvatarProps> =
  defineComponent<AvatarProps>(
    (props, { attrs, slots }) =>
      () =>
        part(
          ArkAvatar.Root,
          withClass(attrs, avatar({ size: props.size })),
          slots,
        ),
    { name: "Avatar", inheritAttrs: false, props: ["size"] },
  );

export const AvatarImage: DefineSetupFnComponent<AvatarImageProps> =
  defineComponent<AvatarImageProps>(
    (_props, { attrs }) =>
      () =>
        part(ArkAvatar.Image, withClass(attrs, avatarImage)),
    { name: "AvatarImage", inheritAttrs: false },
  );

export const AvatarFallback: DefineSetupFnComponent<AvatarFallbackProps> =
  defineComponent<AvatarFallbackProps>(
    (_props, { attrs, slots }) =>
      () =>
        part(ArkAvatar.Fallback, withClass(attrs, avatarFallback), slots),
    { name: "AvatarFallback", inheritAttrs: false },
  );
