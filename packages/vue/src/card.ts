import {
  card,
  cardContent,
  cardDescription,
  cardFooter,
  cardHeader,
  cardTitle,
  type VariantProps,
} from "@rinci-labs/styles";
import { defineComponent, h, type HTMLAttributes } from "vue";
import { withClass } from "./_shared.js";

export type CardProps = HTMLAttributes & VariantProps<typeof card>;
export type CardPartProps = HTMLAttributes;

function cardPart(name: string, recipe: string) {
  return defineComponent<CardPartProps>(
    (_props, { attrs, slots }) =>
      () =>
        h("div", withClass(attrs, recipe), slots.default?.()),
    { name, inheritAttrs: false },
  );
}

export const Card = defineComponent<CardProps>(
  (props, { attrs, slots }) =>
    () =>
      h(
        "div",
        withClass(attrs, card({ variant: props.variant })),
        slots.default?.(),
      ),
  { name: "Card", inheritAttrs: false, props: ["variant"] },
);

export const CardHeader = cardPart("CardHeader", cardHeader);
export const CardTitle = cardPart("CardTitle", cardTitle);
export const CardDescription = cardPart("CardDescription", cardDescription);
export const CardContent = cardPart("CardContent", cardContent);
export const CardFooter = cardPart("CardFooter", cardFooter);
