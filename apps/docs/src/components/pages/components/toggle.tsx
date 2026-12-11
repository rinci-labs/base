import { Toggle, ToggleGroup } from "@rinci-labs/ui";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Italic,
  Underline,
} from "lucide-react";
import * as React from "react";
import { ComponentDoc } from "../../component-doc";
import { DemoRow } from "../../docs/demo";

export function TogglePage() {
  return (
    <ComponentDoc
      name="Toggle"
      description="Two-state button, with ToggleGroup for single or multiple selection."
      examples={[
        {
          title: "Variants",
          description: "Selected state is filled or tinted.",
          preview: (
            <DemoRow>
              <Toggle defaultSelected aria-label="Bold">
                <Bold />
              </Toggle>
              <Toggle variant="outline" defaultSelected>
                Outline
              </Toggle>
              <Toggle variant="solid" defaultSelected>
                Solid
              </Toggle>
            </DemoRow>
          ),
          code: `<Toggle defaultSelected aria-label="Bold"><Bold /></Toggle>
<Toggle variant="outline" defaultSelected>Outline</Toggle>
<Toggle variant="solid" defaultSelected>Solid</Toggle>`,
        },
        {
          title: "Segmented group",
          description:
            "Single selection in a shared shell, for view switchers.",
          preview: (
            <ToggleGroup
              variant="segmented"
              selectionMode="single"
              defaultSelectedKeys={["center"]}
              disallowEmptySelection
            >
              <ToggleGroup.Item
                id="left"
                size="icon-sm"
                aria-label="Align left"
              >
                <AlignLeft />
              </ToggleGroup.Item>
              <ToggleGroup.Item
                id="center"
                size="icon-sm"
                aria-label="Align center"
              >
                <AlignCenter />
              </ToggleGroup.Item>
              <ToggleGroup.Item
                id="right"
                size="icon-sm"
                aria-label="Align right"
              >
                <AlignRight />
              </ToggleGroup.Item>
            </ToggleGroup>
          ),
          code: `<ToggleGroup
  variant="segmented"
  selectionMode="single"
  defaultSelectedKeys={["center"]}
  disallowEmptySelection
>
  <ToggleGroup.Item id="left" size="icon-sm" aria-label="Align left">
    <AlignLeft />
  </ToggleGroup.Item>
</ToggleGroup>`,
        },
        {
          title: "Soft group",
          description: "Borderless bg-muted shell with a raised selected item.",
          preview: <BillingPeriodToggle />,
          code: `const [period, setPeriod] = React.useState("monthly");

<ToggleGroup
  variant="soft"
  selectionMode="single"
  selectedKeys={[period]}
  onSelectionChange={(keys) => {
    const [next] = keys;
    if (next !== undefined) setPeriod(String(next));
  }}
  disallowEmptySelection
  aria-label="Billing period"
>
  <ToggleGroup.Item id="monthly" size="sm">Monthly</ToggleGroup.Item>
  <ToggleGroup.Item id="yearly" size="sm">Yearly · save 20%</ToggleGroup.Item>
</ToggleGroup>

<p>{period === "yearly" ? "$230 billed yearly" : "$24 billed monthly"}</p>`,
        },
        {
          title: "Multiple selection",
          description: "Several items can be on at once.",
          preview: (
            <ToggleGroup
              variant="outline"
              selectionMode="multiple"
              defaultSelectedKeys={["bold"]}
            >
              <ToggleGroup.Item id="bold" size="icon" aria-label="Bold">
                <Bold />
              </ToggleGroup.Item>
              <ToggleGroup.Item id="italic" size="icon" aria-label="Italic">
                <Italic />
              </ToggleGroup.Item>
              <ToggleGroup.Item
                id="underline"
                size="icon"
                aria-label="Underline"
              >
                <Underline />
              </ToggleGroup.Item>
            </ToggleGroup>
          ),
          code: `<ToggleGroup
  variant="outline"
  selectionMode="multiple"
  defaultSelectedKeys={["bold"]}
>
  <ToggleGroup.Item id="bold" size="icon" aria-label="Bold">
    <Bold />
  </ToggleGroup.Item>
</ToggleGroup>`,
        },
      ]}
      props={[
        {
          name: "variant",
          type: '"default" | "outline" | "solid" | "soft"',
          default: '"default"',
          description:
            "Toggle style. In a group it defaults to the group variant.",
        },
        {
          name: "size",
          type: '"sm" | "default" | "lg" | "icon" | "icon-sm" | "icon-lg"',
          default: '"default"',
          description: "Control dimensions.",
        },
        {
          name: "isSelected / defaultSelected",
          type: "boolean",
          description: "Controlled and uncontrolled selection.",
        },
        {
          name: "onChange",
          type: "(isSelected: boolean) => void",
          description: "Fired when the toggle flips.",
        },
        {
          name: "ToggleGroup variant",
          type: '"default" | "outline" | "segmented" | "soft"',
          default: '"default"',
          description:
            "Group layout. Segmented has one bordered shell, soft a borderless muted one.",
        },
        {
          name: "ToggleGroup selectionMode",
          type: '"single" | "multiple"',
          default: '"single"',
          description: "How many items can be selected.",
        },
      ]}
    />
  );
}

function BillingPeriodToggle() {
  const [period, setPeriod] = React.useState("monthly");
  return (
    <div className="flex flex-col items-center gap-3">
      <ToggleGroup
        variant="soft"
        selectionMode="single"
        selectedKeys={[period]}
        onSelectionChange={(keys) => {
          const [next] = keys;
          if (next !== undefined) setPeriod(String(next));
        }}
        disallowEmptySelection
        aria-label="Billing period"
      >
        <ToggleGroup.Item id="monthly" size="sm">
          Monthly
        </ToggleGroup.Item>
        <ToggleGroup.Item id="yearly" size="sm">
          Yearly · save 20%
        </ToggleGroup.Item>
      </ToggleGroup>
      <p className="text-sm text-muted-foreground">
        Team plan ·{" "}
        <span className="font-medium text-foreground">
          {period === "yearly" ? "$230 billed yearly" : "$24 billed monthly"}
        </span>
      </p>
    </div>
  );
}
