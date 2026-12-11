import {
  Dialog as ArkDialog,
  type DialogCloseTriggerProps as ArkDialogCloseTriggerProps,
  type DialogContentProps as ArkDialogContentProps,
  type DialogDescriptionProps as ArkDialogDescriptionProps,
  type DialogRootProps as ArkDialogRootProps,
  type DialogTitleProps as ArkDialogTitleProps,
  type DialogTriggerProps as ArkDialogTriggerProps,
} from "@ark-ui/solid/dialog";
import {
  cn,
  dialogBackdrop,
  dialogCloseTrigger,
  dialogContent,
  dialogDescription,
  dialogPositioner,
  dialogTitle,
} from "@rinci-labs/styles";
import { type JSX, splitProps } from "solid-js";
import { Portal } from "solid-js/web";
import { CloseIcon } from "./icons.js";

export interface DialogProps extends ArkDialogRootProps {}
export interface DialogTriggerProps extends ArkDialogTriggerProps {}
export interface DialogContentProps extends ArkDialogContentProps {
  closeLabel?: string;
}
export interface DialogTitleProps extends ArkDialogTitleProps {}
export interface DialogDescriptionProps extends ArkDialogDescriptionProps {}
export interface DialogCloseProps extends ArkDialogCloseTriggerProps {}

export function Dialog(props: DialogProps): JSX.Element {
  return <ArkDialog.Root {...props} />;
}

export function DialogTrigger(props: DialogTriggerProps): JSX.Element {
  return <ArkDialog.Trigger {...props} />;
}

export function DialogContent(props: DialogContentProps): JSX.Element {
  const [local, others] = splitProps(props, [
    "class",
    "children",
    "closeLabel",
  ]);
  return (
    <Portal>
      <ArkDialog.Backdrop class={dialogBackdrop} />
      <ArkDialog.Positioner class={dialogPositioner}>
        <ArkDialog.Content {...others} class={cn(dialogContent, local.class)}>
          {local.children}
          <ArkDialog.CloseTrigger
            class={dialogCloseTrigger}
            aria-label={local.closeLabel ?? "Close"}
          >
            <CloseIcon />
          </ArkDialog.CloseTrigger>
        </ArkDialog.Content>
      </ArkDialog.Positioner>
    </Portal>
  );
}

export function DialogTitle(props: DialogTitleProps): JSX.Element {
  const [local, others] = splitProps(props, ["class"]);
  return <ArkDialog.Title {...others} class={cn(dialogTitle, local.class)} />;
}

export function DialogDescription(props: DialogDescriptionProps): JSX.Element {
  const [local, others] = splitProps(props, ["class"]);
  return (
    <ArkDialog.Description
      {...others}
      class={cn(dialogDescription, local.class)}
    />
  );
}

export function DialogClose(props: DialogCloseProps): JSX.Element {
  return <ArkDialog.CloseTrigger {...props} />;
}
