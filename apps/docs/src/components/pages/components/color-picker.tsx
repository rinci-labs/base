import { Button, ColorPicker, Popover, parseColor } from "@rinci/ui";
import { useState } from "react";
import { ComponentDoc } from "../../component-doc";

const SWATCHES = [
  "#6fbf95",
  "#e11d48",
  "#0ea5e9",
  "#10b981",
  "#8b5cf6",
  "#f97316",
];

function ColorPickerDemo() {
  const [color, setColor] = useState(parseColor("hsl(43, 90%, 44%)"));

  return (
    <div className="w-full max-w-xs">
      <ColorPicker value={color} onChange={setColor}>
        <ColorPicker.Area
          colorSpace="hsb"
          xChannel="saturation"
          yChannel="brightness"
        />
        <ColorPicker.Slider channel="hue" colorSpace="hsb" label="Hue" />
        <ColorPicker.Slider channel="alpha" label="Alpha" />
        <div className="flex items-end gap-2">
          <ColorPicker.Swatch className="mb-px size-9" />
          <ColorPicker.Field label="Hex" className="flex-1" />
        </div>
      </ColorPicker>
    </div>
  );
}

function ColorPopoverDemo() {
  const [color, setColor] = useState(parseColor("#7c3aed"));

  return (
    <ColorPicker value={color} onChange={setColor} className="w-auto">
      <Popover>
        <Popover.Trigger asChild>
          <Button variant="outline" className="font-mono uppercase">
            <ColorPicker.Swatch className="size-4 rounded-sm" />
            {color.toString("hex")}
          </Button>
        </Popover.Trigger>
        <Popover.Content align="start" className="flex w-64 flex-col gap-3">
          <ColorPicker.Area
            colorSpace="hsb"
            xChannel="saturation"
            yChannel="brightness"
          />
          <ColorPicker.Slider channel="hue" colorSpace="hsb" />
          <ColorPicker.Field label="Hex" />
        </Popover.Content>
      </Popover>
    </ColorPicker>
  );
}

function TriggerDemo() {
  const [color, setColor] = useState("#7c3aed");

  return (
    <div className="flex w-full max-w-[14rem] flex-col gap-2">
      <ColorPicker.Trigger
        value={color}
        onChange={setColor}
        swatches={SWATCHES}
        aria-label="Brand colour"
      />
      <code className="font-mono text-xs text-muted-foreground">{color}</code>
    </div>
  );
}

function LabelColourDemo() {
  const [color, setColor] = useState(parseColor("#0ea5e9"));

  return (
    <div className="flex flex-col items-center gap-4">
      <span className="inline-flex items-center gap-2 rounded-md border border-border px-2.5 py-1 text-sm font-medium">
        <span
          className="size-2.5 rounded-full"
          style={{ backgroundColor: color.toString("css") }}
        />
        Design review
      </span>
      <ColorPicker value={color} onChange={setColor} className="w-auto">
        <ColorPicker.Swatches>
          {SWATCHES.map((value) => (
            <ColorPicker.SwatchItem key={value} color={value} />
          ))}
        </ColorPicker.Swatches>
      </ColorPicker>
    </div>
  );
}

export function ColorPickerPage() {
  return (
    <ComponentDoc
      name="Color Picker"
      description="Colour picker with an area, sliders, hex field, and swatches, all optional, plus a field variant that opens the picker in a popover."
      examples={[
        {
          title: "Field with popover",
          description:
            "ColorPicker.Trigger is a string-valued colour field: type or paste any CSS colour, or open the picker from its swatch.",
          preview: <TriggerDemo />,
          code: `import { ColorPicker } from "@rinci/ui";

const [color, setColor] = useState("#7c3aed");

<ColorPicker.Trigger
  value={color}
  onChange={setColor}
  swatches={["#6fbf95", "#e11d48", "#0ea5e9", "#10b981"]}
  aria-label="Brand colour"
/>`,
        },
        {
          title: "Full picker",
          description:
            "Area, hue and alpha sliders, preview swatch and hex entry.",
          preview: <ColorPickerDemo />,
          code: `import { ColorPicker, parseColor } from "@rinci/ui";

const [color, setColor] = useState(parseColor("hsl(43, 90%, 44%)"));

<ColorPicker value={color} onChange={setColor}>
  <ColorPicker.Area colorSpace="hsb" xChannel="saturation" yChannel="brightness" />
  <ColorPicker.Slider channel="hue" colorSpace="hsb" label="Hue" />
  <ColorPicker.Slider channel="alpha" label="Alpha" />
  <div className="flex items-end gap-2">
    <ColorPicker.Swatch className="size-9" />
    <ColorPicker.Field label="Hex" className="flex-1" />
  </div>
</ColorPicker>`,
        },
        {
          title: "Swatches only",
          description: "A preset palette of fixed choices.",
          preview: (
            <ColorPicker defaultValue={SWATCHES[0] ?? "#6fbf95"}>
              <ColorPicker.Swatches>
                {SWATCHES.map((value) => (
                  <ColorPicker.SwatchItem key={value} color={value} />
                ))}
              </ColorPicker.Swatches>
            </ColorPicker>
          ),
          code: `<ColorPicker defaultValue="#6fbf95">
  <ColorPicker.Swatches>
    <ColorPicker.SwatchItem color="#6fbf95" />
    <ColorPicker.SwatchItem color="#e11d48" />
  </ColorPicker.Swatches>
</ColorPicker>`,
        },
        {
          title: "Hex input",
          description: "A swatch and a field, small enough for a form row.",
          preview: (
            <ColorPicker defaultValue="#0f766e" className="max-w-52">
              <div className="flex items-end gap-2">
                <ColorPicker.Swatch className="mb-px size-9" />
                <ColorPicker.Field label="Brand colour" className="flex-1" />
              </div>
            </ColorPicker>
          ),
          code: `<ColorPicker defaultValue="#0f766e" className="max-w-52">
  <div className="flex items-end gap-2">
    <ColorPicker.Swatch className="mb-px size-9" />
    <ColorPicker.Field label="Brand colour" className="flex-1" />
  </div>
</ColorPicker>`,
        },
        {
          title: "Custom popover",
          description:
            "Compose your own trigger when the field variant does not fit.",
          preview: <ColorPopoverDemo />,
          code: `const [color, setColor] = useState(parseColor("#7c3aed"));

<ColorPicker value={color} onChange={setColor} className="w-auto">
  <Popover>
    <Popover.Trigger asChild>
      <Button variant="outline" className="font-mono uppercase">
        <ColorPicker.Swatch className="size-4 rounded-sm" />
        {color.toString("hex")}
      </Button>
    </Popover.Trigger>
    <Popover.Content align="start" className="flex w-64 flex-col gap-3">
      <ColorPicker.Area colorSpace="hsb" xChannel="saturation" yChannel="brightness" />
      <ColorPicker.Slider channel="hue" colorSpace="hsb" />
      <ColorPicker.Field label="Hex" />
    </Popover.Content>
  </Popover>
</ColorPicker>`,
        },
        {
          title: "Label colour",
          description: "Controlled swatches that tint a label preview.",
          preview: <LabelColourDemo />,
          code: `const [color, setColor] = useState(parseColor("#0ea5e9"));

<span className="inline-flex items-center gap-2 rounded-md border border-border px-2.5 py-1 text-sm font-medium">
  <span
    className="size-2.5 rounded-full"
    style={{ backgroundColor: color.toString("css") }}
  />
  Design review
</span>

<ColorPicker value={color} onChange={setColor} className="w-auto">
  <ColorPicker.Swatches>
    {swatches.map((value) => (
      <ColorPicker.SwatchItem key={value} color={value} />
    ))}
  </ColorPicker.Swatches>
</ColorPicker>`,
        },
      ]}
      props={[
        {
          name: "value / defaultValue",
          type: "Color | string",
          description:
            "Current colour. Use the exported parseColor to build one.",
        },
        {
          name: "onChange",
          type: "(color: Color) => void",
          description: "Fired when any channel changes.",
        },
        {
          name: "ColorPicker.Area",
          type: "colorSpace, xChannel, yChannel",
          description: "Two-dimensional surface for two channels.",
        },
        {
          name: "ColorPicker.Slider",
          type: "channel, colorSpace, label",
          description:
            "Single-channel slider. Alpha renders over a checkerboard.",
        },
        {
          name: "ColorPicker.Field",
          type: "label, size",
          description: "Text entry for the colour value.",
        },
        {
          name: "ColorPicker.Swatch",
          type: "color?",
          description:
            "Read-only chip. Without a color it previews the current value.",
        },
        {
          name: "ColorPicker.Swatches / SwatchItem",
          type: "color",
          description: "Selectable preset palette.",
        },
        {
          name: "ColorPicker.Trigger",
          type: "value, defaultValue, onChange(string), format, showAlpha, swatches, size, error, disabled, name, form",
          description:
            "Standalone colour field with a picker popover. Takes and emits strings; see Color Input for every prop.",
        },
        {
          name: "parseColor",
          type: "(value: string) => Color",
          description:
            "Re-exported from React Aria, for building colour values.",
        },
      ]}
    />
  );
}
