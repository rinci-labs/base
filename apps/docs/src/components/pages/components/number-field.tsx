import { NumberField } from "@rinci-labs/ui";
import * as React from "react";
import { ComponentDoc } from "../../component-doc";
import { DemoStack } from "../../docs/demo";

export function NumberFieldPage() {
  return (
    <ComponentDoc
      name="Number Field"
      description="Numeric input with stepper buttons, locale-aware formatting and clamping."
      examples={[
        {
          title: "Default",
          description: "Steppers on both sides, centred value.",
          preview: (
            <NumberField
              className="max-w-[12rem]"
              label="Quantity"
              defaultValue={1}
              minValue={0}
            />
          ),
          code: `<NumberField label="Quantity" defaultValue={1} minValue={0} />`,
        },
        {
          title: "Formatted",
          description:
            "Pass Intl options for currency, percent or unit display.",
          preview: (
            <DemoStack width="md">
              <NumberField
                label="Budget"
                defaultValue={2500}
                minValue={0}
                step={50}
                formatOptions={{ style: "currency", currency: "USD" }}
              />
              <NumberField
                label="Discount"
                defaultValue={0.15}
                minValue={0}
                maxValue={1}
                step={0.05}
                formatOptions={{ style: "percent" }}
              />
            </DemoStack>
          ),
          code: `<NumberField
  label="Budget"
  defaultValue={2500}
  step={50}
  formatOptions={{ style: "currency", currency: "USD" }}
/>`,
          centered: false,
        },
        {
          title: "Sizes and states",
          preview: (
            <DemoStack width="md">
              <NumberField size="sm" label="Small" defaultValue={2} />
              <NumberField
                label="Without steppers"
                defaultValue={12}
                hideStepper
              />
              <NumberField
                label="Invalid"
                defaultValue={0}
                minValue={1}
                errorMessage="Pick at least one."
              />
              <NumberField label="Disabled" defaultValue={5} isDisabled />
            </DemoStack>
          ),
          code: `<NumberField size="sm" label="Small" defaultValue={2} />
<NumberField label="Without steppers" defaultValue={12} hideStepper />
<NumberField label="Invalid" defaultValue={0} minValue={1} errorMessage="Pick at least one." />
<NumberField label="Disabled" defaultValue={5} isDisabled />`,
          centered: false,
        },
        {
          title: "Units",
          description: "Unit formatting with helper text under the field.",
          preview: (
            <NumberField
              className="max-w-[14rem]"
              label="Parcel weight"
              description="Used to estimate the shipping rate."
              defaultValue={2.5}
              minValue={0.5}
              maxValue={30}
              step={0.5}
              formatOptions={{ style: "unit", unit: "kilogram" }}
            />
          ),
          code: `<NumberField
  label="Parcel weight"
  description="Used to estimate the shipping rate."
  defaultValue={2.5}
  minValue={0.5}
  maxValue={30}
  step={0.5}
  formatOptions={{ style: "unit", unit: "kilogram" }}
/>`,
        },
        {
          title: "Controlled",
          description: "Derive a total from the value held in state.",
          preview: <SeatsField />,
          code: `const [seats, setSeats] = React.useState(5);

<NumberField
  label="Seats"
  value={seats}
  onChange={(next) => setSeats(Number.isNaN(next) ? 1 : next)}
  minValue={1}
  maxValue={50}
/>
<p className="text-sm text-muted-foreground">
  Monthly total: \${seats * 12}
</p>`,
        },
        {
          title: "Cart row",
          description: "A small quantity stepper inside a line item.",
          preview: (
            <div className="flex w-full max-w-md items-center gap-4 rounded-lg border border-border p-3">
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">
                  Ceramic pour-over set
                </p>
                <p className="text-xs text-muted-foreground">$48.00 each</p>
              </div>
              <NumberField
                className="w-28"
                size="sm"
                aria-label="Quantity"
                defaultValue={2}
                minValue={1}
                maxValue={10}
              />
            </div>
          ),
          code: `<div className="flex items-center gap-4 rounded-lg border border-border p-3">
  <div className="min-w-0 flex-1">
    <p className="truncate text-sm font-medium">Ceramic pour-over set</p>
    <p className="text-xs text-muted-foreground">$48.00 each</p>
  </div>
  <NumberField
    className="w-28"
    size="sm"
    aria-label="Quantity"
    defaultValue={2}
    minValue={1}
    maxValue={10}
  />
</div>`,
        },
      ]}
      props={[
        {
          name: "value / defaultValue",
          type: "number",
          description: "Controlled and uncontrolled value.",
        },
        {
          name: "onChange",
          type: "(value: number) => void",
          description: "Fired when the committed value changes.",
        },
        {
          name: "minValue / maxValue / step",
          type: "number",
          description: "Bounds and stepper increment.",
        },
        {
          name: "formatOptions",
          type: "Intl.NumberFormatOptions",
          description: "Display and parsing format.",
        },
        {
          name: "label / description / errorMessage",
          type: "React.ReactNode",
          description: "Field label and helper text.",
        },
        {
          name: "error",
          type: "boolean",
          default: "false",
          description:
            "Mark the field invalid. Implied when errorMessage is set.",
        },
        {
          name: "size",
          type: '"sm" | "default" | "lg"',
          default: '"default"',
          description: "Field height, padding and text scale.",
        },
        {
          name: "hideStepper",
          type: "boolean",
          default: "false",
          description: "Hide the increment and decrement buttons.",
        },
      ]}
    />
  );
}

function SeatsField() {
  const [seats, setSeats] = React.useState(5);
  return (
    <div className="flex w-full max-w-[12rem] flex-col gap-2">
      <NumberField
        label="Seats"
        value={seats}
        onChange={(next) => setSeats(Number.isNaN(next) ? 1 : next)}
        minValue={1}
        maxValue={50}
      />
      <p className="text-sm text-muted-foreground">
        Monthly total: ${seats * 12}
      </p>
    </div>
  );
}
