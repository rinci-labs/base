import {
  card,
  cardContent,
  cardDescription,
  cardFooter,
  cardHeader,
  cardTitle,
  cn,
  type VariantProps,
} from "@rinci-labs/styles";
import { type JSX, splitProps } from "solid-js";

type DivProps = JSX.HTMLAttributes<HTMLDivElement>;

export interface CardProps extends DivProps, VariantProps<typeof card> {}
export interface CardHeaderProps extends DivProps {}
export interface CardTitleProps extends DivProps {}
export interface CardDescriptionProps extends DivProps {}
export interface CardContentProps extends DivProps {}
export interface CardFooterProps extends DivProps {}

export function Card(props: CardProps): JSX.Element {
  const [local, others] = splitProps(props, ["class", "variant"]);
  return (
    <div
      {...others}
      class={cn(card({ variant: local.variant }), local.class)}
    />
  );
}

export function CardHeader(props: CardHeaderProps): JSX.Element {
  const [local, others] = splitProps(props, ["class"]);
  return <div {...others} class={cn(cardHeader, local.class)} />;
}

export function CardTitle(props: CardTitleProps): JSX.Element {
  const [local, others] = splitProps(props, ["class"]);
  return <div {...others} class={cn(cardTitle, local.class)} />;
}

export function CardDescription(props: CardDescriptionProps): JSX.Element {
  const [local, others] = splitProps(props, ["class"]);
  return <div {...others} class={cn(cardDescription, local.class)} />;
}

export function CardContent(props: CardContentProps): JSX.Element {
  const [local, others] = splitProps(props, ["class"]);
  return <div {...others} class={cn(cardContent, local.class)} />;
}

export function CardFooter(props: CardFooterProps): JSX.Element {
  const [local, others] = splitProps(props, ["class"]);
  return <div {...others} class={cn(cardFooter, local.class)} />;
}
