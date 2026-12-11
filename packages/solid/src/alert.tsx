import {
  alert,
  alertDescription,
  alertTitle,
  cn,
  type VariantProps,
} from "@rinci-labs/styles";
import { type JSX, splitProps } from "solid-js";

type DivProps = JSX.HTMLAttributes<HTMLDivElement>;

export interface AlertProps extends DivProps, VariantProps<typeof alert> {}
export interface AlertTitleProps extends DivProps {}
export interface AlertDescriptionProps extends DivProps {}

export function Alert(props: AlertProps): JSX.Element {
  const [local, others] = splitProps(props, ["class", "variant"]);
  return (
    <div
      role="alert"
      {...others}
      class={cn(alert({ variant: local.variant }), local.class)}
    />
  );
}

export function AlertTitle(props: AlertTitleProps): JSX.Element {
  const [local, others] = splitProps(props, ["class"]);
  return <div {...others} class={cn(alertTitle, local.class)} />;
}

export function AlertDescription(props: AlertDescriptionProps): JSX.Element {
  const [local, others] = splitProps(props, ["class"]);
  return <div {...others} class={cn(alertDescription, local.class)} />;
}
