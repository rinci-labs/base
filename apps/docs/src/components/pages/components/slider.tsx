import { Slider } from "@rinci-labs/ui";
import { Volume2, VolumeX } from "lucide-react";
import * as React from "react";
import { ComponentDoc } from "../../component-doc";
import { DemoStack } from "../../docs/demo";

export function SliderPage() {
  return (
    <ComponentDoc
      name="Slider"
      description="Single-value and range slider with Intl-formatted values."
      examples={[
        {
          title: "Default",
          description: "A single thumb with a visible value.",
          preview: (
            <Slider
              className="max-w-sm"
              label="Volume"
              defaultValue={60}
              showValue
            />
          ),
          code: `<Slider label="Volume" defaultValue={60} showValue />`,
        },
        {
          title: "Range",
          description: "Pass an array of two values for a range.",
          preview: (
            <Slider
              className="max-w-sm"
              label="Price"
              defaultValue={[120, 480]}
              minValue={0}
              maxValue={1000}
              step={10}
              formatOptions={{ style: "currency", currency: "USD" }}
              showValue
            />
          ),
          code: `<Slider
  label="Price"
  defaultValue={[120, 480]}
  minValue={0}
  maxValue={1000}
  step={10}
  formatOptions={{ style: "currency", currency: "USD" }}
  showValue
/>`,
        },
        {
          title: "Sizes",
          description: "Three track and thumb sizes.",
          preview: (
            <DemoStack className="gap-6">
              <Slider size="sm" label="Small" defaultValue={30} showValue />
              <Slider label="Default" defaultValue={50} showValue />
              <Slider size="lg" label="Large" defaultValue={70} showValue />
            </DemoStack>
          ),
          code: `<Slider size="sm" label="Small" defaultValue={30} showValue />
<Slider label="Default" defaultValue={50} showValue />
<Slider size="lg" label="Large" defaultValue={70} showValue />`,
          centered: false,
        },
        {
          title: "Disabled",
          preview: (
            <Slider
              className="max-w-sm"
              label="Locked"
              defaultValue={45}
              isDisabled
              showValue
            />
          ),
          code: `<Slider label="Locked" defaultValue={45} isDisabled showValue />`,
        },
        {
          title: "Helper text",
          description: "A description under the track, with unit formatting.",
          preview: (
            <Slider
              className="max-w-sm"
              label="Search radius"
              description="Listings farther away are hidden from results."
              defaultValue={15}
              minValue={5}
              maxValue={50}
              step={5}
              formatOptions={{ style: "unit", unit: "kilometer" }}
              showValue
            />
          ),
          code: `<Slider
  label="Search radius"
  description="Listings farther away are hidden from results."
  defaultValue={15}
  minValue={5}
  maxValue={50}
  step={5}
  formatOptions={{ style: "unit", unit: "kilometer" }}
  showValue
/>`,
        },
        {
          title: "With icons",
          description: "An unlabelled slider between two icons.",
          preview: (
            <div className="flex w-full max-w-xs items-center gap-3 text-muted-foreground">
              <VolumeX className="size-4 shrink-0" />
              <Slider aria-label="Volume" defaultValue={40} />
              <Volume2 className="size-4 shrink-0" />
            </div>
          ),
          code: `<div className="flex items-center gap-3 text-muted-foreground">
  <VolumeX className="size-4 shrink-0" />
  <Slider aria-label="Volume" defaultValue={40} />
  <Volume2 className="size-4 shrink-0" />
</div>`,
        },
        {
          title: "Controlled",
          description:
            "onChange tracks the drag, onChangeEnd saves on release.",
          preview: <QualitySlider />,
          code: `const [quality, setQuality] = React.useState(80);
const [saved, setSaved] = React.useState(80);

<Slider
  label="Export quality"
  value={quality}
  onChange={(value) => setQuality(Array.isArray(value) ? (value[0] ?? 0) : value)}
  onChangeEnd={(value) => setSaved(Array.isArray(value) ? (value[0] ?? 0) : value)}
  minValue={10}
  step={5}
  showValue
/>
<p className="text-sm text-muted-foreground">
  {quality === saved ? \`Saved at \${saved}%\` : "Release to save"}
</p>`,
        },
      ]}
      props={[
        {
          name: "value / defaultValue",
          type: "number | number[]",
          description: "One number for a single thumb, two for a range.",
        },
        {
          name: "onChange",
          type: "(value: number | number[]) => void",
          description: "Fired continuously while dragging.",
        },
        {
          name: "onChangeEnd",
          type: "(value: number | number[]) => void",
          description: "Fired once the interaction settles.",
        },
        {
          name: "minValue / maxValue / step",
          type: "number",
          default: "0 / 100 / 1",
          description: "Bounds and granularity.",
        },
        {
          name: "formatOptions",
          type: "Intl.NumberFormatOptions",
          description: "How the value label is formatted.",
        },
        {
          name: "label",
          type: "React.ReactNode",
          description: "Visible field label.",
        },
        {
          name: "showValue",
          type: "boolean",
          default: "false",
          description: "Render the formatted value opposite the label.",
        },
        {
          name: "size",
          type: '"sm" | "default" | "lg"',
          default: '"default"',
          description: "Track and thumb scale.",
        },
        {
          name: "isDisabled",
          type: "boolean",
          default: "false",
          description: "Disable interaction.",
        },
      ]}
    />
  );
}

function QualitySlider() {
  const [quality, setQuality] = React.useState(80);
  const [saved, setSaved] = React.useState(80);

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Slider
        label="Export quality"
        value={quality}
        onChange={(value) =>
          setQuality(Array.isArray(value) ? (value[0] ?? 0) : value)
        }
        onChangeEnd={(value) =>
          setSaved(Array.isArray(value) ? (value[0] ?? 0) : value)
        }
        minValue={10}
        step={5}
        showValue
      />
      <p className="text-sm text-muted-foreground">
        {quality === saved ? `Saved at ${saved}%` : "Release to save"}
      </p>
    </div>
  );
}
