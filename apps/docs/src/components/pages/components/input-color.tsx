import { Button, Input, Label } from "@rinci-labs/ui";
import { useState } from "react";
import { ComponentDoc } from "../../component-doc";
import { DemoStack } from "../../docs/demo";

const BRAND_SWATCHES = [
  "#d39d2a",
  "#e11d48",
  "#0ea5e9",
  "#10b981",
  "#8b5cf6",
  "#f97316",
];

function ControlledDemo() {
  const [color, setColor] = useState("#d39d2a");

  return (
    <DemoStack>
      <Input.Color
        value={color}
        onChange={setColor}
        swatches={BRAND_SWATCHES}
        aria-label="Brand colour"
      />
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="size-9 rounded-lg border border-border"
          style={{ background: color }}
        />
        <code className="font-mono text-xs text-muted-foreground">{color}</code>
      </div>
    </DemoStack>
  );
}

function AlphaDemo() {
  const [value, setValue] = useState("#10b981");

  return (
    <DemoStack width="md">
      <div className="flex flex-col gap-2">
        <Label>format="hex", widens to hexa when translucent</Label>
        <Input.Color format="hex" value={value} onChange={setValue} />
        <code className="font-mono text-xs text-muted-foreground">{value}</code>
      </div>
      <div className="flex flex-col gap-2">
        <Label>Opaque only</Label>
        <Input.Color
          format="hex"
          showAlpha={false}
          defaultValue="#10b981"
          aria-label="Opaque only"
        />
      </div>
    </DemoStack>
  );
}

const THEME_ROWS = [
  { label: "Primary", hint: "Buttons and links", value: "#d39d2a" },
  { label: "Accent", hint: "Highlights and badges", value: "#0ea5e9" },
  { label: "Danger", hint: "Errors and destructive actions", value: "#e11d48" },
];

function FormFieldDemo() {
  const [saved, setSaved] = useState<string | null>(null);

  return (
    <form
      className="flex w-full max-w-sm flex-col gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        setSaved(String(data.get("labelColor")));
      }}
    >
      <div className="flex flex-col gap-2">
        <Label>Label colour</Label>
        <Input.Color
          name="labelColor"
          defaultValue="#0ea5e9"
          showAlpha={false}
          aria-label="Label colour"
        />
      </div>
      <div className="flex items-center gap-3">
        <Button type="submit" size="sm">
          Save label
        </Button>
        {saved && (
          <code className="font-mono text-xs text-muted-foreground">
            {`labelColor=${saved}`}
          </code>
        )}
      </div>
    </form>
  );
}

export function InputColorPage() {
  return (
    <ComponentDoc
      name="Color Input"
      description="Colour field with a swatch that opens a picker popover."
      examples={[
        {
          title: "Default",
          description: "Click the swatch for the picker, or type in the field.",
          preview: (
            <Input.Color
              defaultValue="#3b82f6"
              aria-label="Colour"
              className="max-w-[14rem]"
            />
          ),
          code: `<Input.Color defaultValue="#3b82f6" aria-label="Colour" />`,
        },
        {
          title: "Controlled with presets",
          description:
            "Pass swatches to offer preset colours above the picker.",
          preview: <ControlledDemo />,
          code: `const [color, setColor] = useState("#d39d2a");

<Input.Color
  value={color}
  onChange={setColor}
  swatches={["#d39d2a", "#e11d48", "#0ea5e9", "#10b981"]}
  aria-label="Brand colour"
/>`,
          centered: false,
        },
        {
          title: "Formats",
          description:
            "format sets both the field text and the onChange value.",
          preview: (
            <DemoStack width="md">
              <div className="flex flex-col gap-2">
                <Label>hex</Label>
                <Input.Color defaultValue="#3b82f6" aria-label="Hex" />
              </div>
              <div className="flex flex-col gap-2">
                <Label>hexa</Label>
                <Input.Color
                  format="hexa"
                  defaultValue="#3b82f6cc"
                  aria-label="Hex with alpha"
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label>rgb</Label>
                <Input.Color
                  format="rgb"
                  defaultValue="rgb(16, 185, 129)"
                  aria-label="RGB"
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label>hsl</Label>
                <Input.Color
                  format="hsl"
                  defaultValue="hsl(43, 90%, 44%)"
                  aria-label="HSL"
                />
              </div>
            </DemoStack>
          ),
          code: `<Input.Color format="hex" defaultValue="#3b82f6" />
<Input.Color format="hexa" defaultValue="#3b82f6cc" />
<Input.Color format="rgb" defaultValue="rgb(16, 185, 129)" />
<Input.Color format="hsl" defaultValue="hsl(43, 90%, 44%)" />`,
          centered: false,
        },
        {
          title: "Alpha",
          description:
            "Below 100% opacity, hex is emitted as hexa. showAlpha={false} removes the slider.",
          preview: <AlphaDemo />,
          code: `// hex widens to hexa as soon as alpha drops below 1
<Input.Color format="hex" value={value} onChange={setValue} />

// opaque only, no alpha slider, alpha never emitted
<Input.Color format="hex" showAlpha={false} defaultValue="#10b981" />`,
          centered: false,
        },
        {
          title: "Sizes and states",
          preview: (
            <DemoStack width="md">
              <Input.Color
                size="sm"
                defaultValue="#8b5cf6"
                aria-label="Small"
              />
              <Input.Color defaultValue="#8b5cf6" aria-label="Default" />
              <Input.Color
                size="lg"
                defaultValue="#8b5cf6"
                aria-label="Large"
              />
              <Input.Color error defaultValue="#8b5cf6" aria-label="Invalid" />
              <Input.Color
                disabled
                defaultValue="#8b5cf6"
                aria-label="Disabled"
              />
            </DemoStack>
          ),
          code: `<Input.Color size="sm" defaultValue="#8b5cf6" />
<Input.Color defaultValue="#8b5cf6" />
<Input.Color size="lg" defaultValue="#8b5cf6" />
<Input.Color error defaultValue="#8b5cf6" />
<Input.Color disabled defaultValue="#8b5cf6" />`,
          centered: false,
        },
        {
          title: "Form field",
          description: "name adds a hidden input that submits with the form.",
          preview: <FormFieldDemo />,
          code: `const [saved, setSaved] = useState<string | null>(null);

<form
  onSubmit={(event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setSaved(String(data.get("labelColor")));
  }}
>
  <Label>Label colour</Label>
  <Input.Color
    name="labelColor"
    defaultValue="#0ea5e9"
    showAlpha={false}
    aria-label="Label colour"
  />
  <Button type="submit" size="sm">Save label</Button>
  {saved && (
    <code className="font-mono text-xs text-muted-foreground">
      {\`labelColor=\${saved}\`}
    </code>
  )}
</form>`,
          centered: false,
        },
        {
          title: "Settings rows",
          description: "Small fields at the end of theme setting rows.",
          preview: (
            <div className="w-full max-w-md divide-y divide-border rounded-lg border border-border">
              {THEME_ROWS.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-4 px-4 py-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium">{row.label}</p>
                    <p className="text-xs text-muted-foreground">{row.hint}</p>
                  </div>
                  <Input.Color
                    size="sm"
                    showAlpha={false}
                    defaultValue={row.value}
                    aria-label={`${row.label} colour`}
                    className="w-36 shrink-0"
                  />
                </div>
              ))}
            </div>
          ),
          code: `const THEME_ROWS = [
  { label: "Primary", hint: "Buttons and links", value: "#d39d2a" },
  { label: "Accent", hint: "Highlights and badges", value: "#0ea5e9" },
  { label: "Danger", hint: "Errors and destructive actions", value: "#e11d48" },
];

<div className="divide-y divide-border rounded-lg border border-border">
  {THEME_ROWS.map((row) => (
    <div
      key={row.label}
      className="flex items-center justify-between gap-4 px-4 py-3"
    >
      <div className="min-w-0">
        <p className="text-sm font-medium">{row.label}</p>
        <p className="text-xs text-muted-foreground">{row.hint}</p>
      </div>
      <Input.Color
        size="sm"
        showAlpha={false}
        defaultValue={row.value}
        aria-label={\`\${row.label} colour\`}
        className="w-36 shrink-0"
      />
    </div>
  ))}
</div>`,
          centered: false,
        },
      ]}
      props={[
        {
          name: "value",
          type: "string",
          description: "Controlled value in any CSS colour notation.",
        },
        {
          name: "defaultValue",
          type: "string",
          default: '"#000000"',
          description: "Uncontrolled initial value.",
        },
        {
          name: "onChange",
          type: "(value: string) => void",
          description: "Emits the colour serialised in format.",
        },
        {
          name: "format",
          type: '"hex" | "hexa" | "rgb" | "rgba" | "hsl" | "hsla" | "css"',
          default: '"hex"',
          description: "Notation for the text field and onChange.",
        },
        {
          name: "showAlpha",
          type: "boolean",
          default: "true",
          description:
            "Shows the alpha slider. Translucent values are emitted with their alpha channel.",
        },
        {
          name: "swatches",
          type: "string[]",
          description: "Preset colours offered above the picker.",
        },
        {
          name: "size",
          type: '"sm" | "default" | "lg"',
          default: '"default"',
          description: "Field height, swatch size and text scale.",
        },
        {
          name: "error",
          type: "boolean",
          default: "false",
          description:
            "Marks the field invalid. Also set while the text does not parse.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "Disable the field and its trigger.",
        },
        {
          name: "name",
          type: "string",
          description:
            "Renders a hidden input so the value submits with a form.",
        },
      ]}
    />
  );
}
