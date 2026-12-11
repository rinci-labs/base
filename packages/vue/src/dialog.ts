import { Dialog as ArkDialog } from "@ark-ui/vue";
import {
  dialogBackdrop,
  dialogCloseTrigger,
  dialogContent,
  dialogDescription,
  dialogPositioner,
  dialogTitle,
} from "@rinci-labs/styles";
import { type DefineSetupFnComponent, defineComponent, h, Teleport } from "vue";
import { closeIcon } from "./_icons.js";
import { part, type PropsOf, withClass } from "./_shared.js";

export type DialogProps = PropsOf<typeof ArkDialog.Root>;
export type DialogTriggerProps = PropsOf<typeof ArkDialog.Trigger>;
export type DialogContentProps = PropsOf<typeof ArkDialog.Content>;
export type DialogTitleProps = PropsOf<typeof ArkDialog.Title>;
export type DialogDescriptionProps = PropsOf<typeof ArkDialog.Description>;
export type DialogCloseProps = PropsOf<typeof ArkDialog.CloseTrigger>;

export const Dialog: DefineSetupFnComponent<DialogProps> =
  defineComponent<DialogProps>(
    (_props, { attrs, slots }) =>
      () =>
        part(ArkDialog.Root, attrs, slots),
    { name: "Dialog", inheritAttrs: false },
  );

export const DialogTrigger: DefineSetupFnComponent<DialogTriggerProps> =
  defineComponent<DialogTriggerProps>(
    (_props, { attrs, slots }) =>
      () =>
        part(ArkDialog.Trigger, attrs, slots),
    { name: "DialogTrigger", inheritAttrs: false },
  );

export const DialogContent: DefineSetupFnComponent<DialogContentProps> =
  defineComponent<DialogContentProps>(
    (_props, { attrs, slots }) =>
      () =>
        h(Teleport, { to: "body" }, [
          part(ArkDialog.Backdrop, { class: dialogBackdrop }),
          part(
            ArkDialog.Positioner,
            { class: dialogPositioner },
            {
              default: () =>
                part(ArkDialog.Content, withClass(attrs, dialogContent), {
                  default: () => [
                    slots.default?.(),
                    part(
                      ArkDialog.CloseTrigger,
                      { class: dialogCloseTrigger, "aria-label": "Close" },
                      { default: () => closeIcon() },
                    ),
                  ],
                }),
            },
          ),
        ]),
    { name: "DialogContent", inheritAttrs: false },
  );

export const DialogTitle: DefineSetupFnComponent<DialogTitleProps> =
  defineComponent<DialogTitleProps>(
    (_props, { attrs, slots }) =>
      () =>
        part(ArkDialog.Title, withClass(attrs, dialogTitle), slots),
    { name: "DialogTitle", inheritAttrs: false },
  );

export const DialogDescription: DefineSetupFnComponent<DialogDescriptionProps> =
  defineComponent<DialogDescriptionProps>(
    (_props, { attrs, slots }) =>
      () =>
        part(ArkDialog.Description, withClass(attrs, dialogDescription), slots),
    { name: "DialogDescription", inheritAttrs: false },
  );

export const DialogClose: DefineSetupFnComponent<DialogCloseProps> =
  defineComponent<DialogCloseProps>(
    (_props, { attrs, slots }) =>
      () =>
        part(ArkDialog.CloseTrigger, attrs, slots),
    { name: "DialogClose", inheritAttrs: false },
  );
