import { Radio } from "@rinci-labs/ui";
import * as React from "react";
import { ComponentDoc } from "../../component-doc";

const optionCard =
  "rounded-lg border border-border p-3 data-[selected]:border-primary data-[selected]:bg-muted/40";

export function RadioPage() {
  return (
    <ComponentDoc
      name="Radio"
      description="Pick one option from a labelled group."
      examples={[
        {
          title: "Basic",
          description: "A group of labelled options.",
          preview: (
            <Radio defaultValue="member" aria-label="Role">
              <Radio.Item value="admin" label="Admin" />
              <Radio.Item value="member" label="Member" />
              <Radio.Item value="viewer" label="Viewer" />
            </Radio>
          ),
          code: `<Radio defaultValue="member" aria-label="Role">
  <Radio.Item value="admin"  label="Admin" />
  <Radio.Item value="member" label="Member" />
  <Radio.Item value="viewer" label="Viewer" />
</Radio>`,
        },
        {
          title: "With descriptions",
          description: "Options can carry a supporting line.",
          preview: (
            <Radio defaultValue="pro" className="gap-3" aria-label="Plan">
              <Radio.Item
                value="free"
                label="Free"
                description="Up to 3 projects, community support."
              />
              <Radio.Item
                value="pro"
                label="Pro"
                description="Unlimited projects, priority support, analytics."
              />
              <Radio.Item
                value="enterprise"
                label="Enterprise"
                description="SSO, audit logs, dedicated SLA, custom contracts."
              />
            </Radio>
          ),
          code: `<Radio defaultValue="pro" aria-label="Plan">
  <Radio.Item value="free"       label="Free"       description="Up to 3 projects, community support." />
  <Radio.Item value="pro"        label="Pro"        description="Unlimited projects, priority support." />
  <Radio.Item value="enterprise" label="Enterprise" description="SSO, audit logs, dedicated SLA." />
</Radio>`,
        },
        {
          title: "Disabled",
          description: "Set disabled on Radio.Item to dim and lock the row.",
          preview: (
            <Radio defaultValue="b" aria-label="Options">
              <Radio.Item value="a" label="Option A" />
              <Radio.Item value="b" label="Option B" />
              <Radio.Item value="c" label="Option C (unavailable)" disabled />
            </Radio>
          ),
          code: `<Radio defaultValue="b" aria-label="Options">
  <Radio.Item value="a" label="Option A" />
  <Radio.Item value="b" label="Option B" />
  <Radio.Item value="c" label="Option C (unavailable)" disabled />
</Radio>`,
        },
        {
          title: "Controlled",
          description: "Hold the selected value in state.",
          preview: <ControlledRadio />,
          code: `const [plan, setPlan] = React.useState("monthly");

<Radio value={plan} onValueChange={setPlan} aria-label="Billing">
  <Radio.Item value="monthly" label="Monthly" description="Billed every month." />
  <Radio.Item value="annual"  label="Annual"  description="Billed yearly: save 20%." />
</Radio>
<p className="text-sm text-muted-foreground">Selected: {plan}</p>`,
        },
        {
          title: "Horizontal layout",
          description: "Pass className to Radio to lay options out inline.",
          preview: (
            <Radio
              defaultValue="light"
              className="flex-row gap-6"
              aria-label="Theme"
            >
              <Radio.Item value="light" label="Light" />
              <Radio.Item value="dark" label="Dark" />
              <Radio.Item value="system" label="System" />
            </Radio>
          ),
          code: `<Radio defaultValue="light" className="flex-row gap-6" aria-label="Theme">
  <Radio.Item value="light"  label="Light" />
  <Radio.Item value="dark"   label="Dark" />
  <Radio.Item value="system" label="System" />
</Radio>`,
        },
        {
          title: "Sizes",
          description: "Set size on each Radio.Item.",
          preview: (
            <Radio
              defaultValue="default"
              className="flex items-center gap-6"
              aria-label="Density"
            >
              <Radio.Item value="sm" size="sm" label="Small" />
              <Radio.Item value="default" label="Default" />
              <Radio.Item value="lg" size="lg" label="Large" />
            </Radio>
          ),
          code: `<Radio defaultValue="default" className="flex items-center gap-6" aria-label="Density">
  <Radio.Item value="sm" size="sm" label="Small" />
  <Radio.Item value="default" label="Default" />
  <Radio.Item value="lg" size="lg" label="Large" />
</Radio>`,
        },
        {
          title: "Option cards",
          description:
            "Style each item as a card that highlights when selected.",
          preview: (
            <Radio
              defaultValue="standard"
              className="w-full max-w-sm"
              aria-label="Shipping method"
            >
              <Radio.Item
                value="standard"
                label="Standard"
                description="4 to 6 business days. Free."
                className={optionCard}
              />
              <Radio.Item
                value="express"
                label="Express"
                description="1 to 2 business days. $12.00."
                className={optionCard}
              />
              <Radio.Item
                value="pickup"
                label="Store pickup"
                description="Not offered for this order."
                isDisabled
                className={optionCard}
              />
            </Radio>
          ),
          code: `const optionCard =
  "rounded-lg border border-border p-3 data-[selected]:border-primary data-[selected]:bg-muted/40";

<Radio defaultValue="standard" aria-label="Shipping method">
  <Radio.Item
    value="standard"
    label="Standard"
    description="4 to 6 business days. Free."
    className={optionCard}
  />
  <Radio.Item
    value="express"
    label="Express"
    description="1 to 2 business days. $12.00."
    className={optionCard}
  />
  <Radio.Item
    value="pickup"
    label="Store pickup"
    description="Not offered for this order."
    isDisabled
    className={optionCard}
  />
</Radio>`,
          centered: false,
        },
      ]}
      props={[
        {
          name: "value",
          type: "string",
          description: "Controlled selected value.",
        },
        {
          name: "defaultValue",
          type: "string",
          description: "Initial selected value (uncontrolled).",
        },
        {
          name: "onValueChange",
          type: "(value: string) => void",
          description: "Called when the selection changes.",
        },
        {
          name: "Radio.Item › value",
          type: "string",
          required: true,
          description: "The value this item represents.",
        },
        {
          name: "Radio.Item › label",
          type: "string",
          description: "Label shown next to the circle.",
        },
        {
          name: "Radio.Item › description",
          type: "string",
          description: "Supporting text shown below the label.",
        },
        {
          name: "Radio.Item › disabled",
          type: "boolean",
          description: "Dims the row and removes pointer events.",
        },
      ]}
    />
  );
}

function ControlledRadio() {
  const [plan, setPlan] = React.useState("monthly");
  return (
    <div className="flex flex-col gap-4">
      <Radio value={plan} onValueChange={setPlan} aria-label="Billing">
        <Radio.Item
          value="monthly"
          label="Monthly"
          description="Billed every month."
        />
        <Radio.Item
          value="annual"
          label="Annual"
          description="Billed yearly, save 20%."
        />
      </Radio>
      <p className="text-sm text-muted-foreground">
        Selected: <span className="font-medium text-foreground">{plan}</span>
      </p>
    </div>
  );
}
