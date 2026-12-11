import { Button, Meter } from "@rinci-labs/ui";
import { useState } from "react";
import { ComponentDoc } from "../../component-doc";
import { DemoStack } from "../../docs/demo";

const PROJECT_STORAGE = [
  { name: "Marketing site", used: 82 },
  { name: "Mobile app", used: 46 },
  { name: "Design system", used: 17 },
];

function QuotaDemo() {
  const [used, setUsed] = useState(62);
  const variant =
    used >= 90 ? "destructive" : used >= 75 ? "warning" : "default";

  return (
    <DemoStack>
      <Meter
        label="Storage"
        value={used}
        variant={variant}
        valueLabel={`${used} GB of 100 GB`}
      />
      <div className="flex gap-2">
        <Button
          size="sm"
          variant="outline"
          onPress={() => setUsed((value) => Math.min(value + 8, 100))}
        >
          Upload 8 GB
        </Button>
        <Button
          size="sm"
          variant="ghost"
          onPress={() => setUsed((value) => Math.max(value - 8, 0))}
        >
          Delete 8 GB
        </Button>
      </div>
    </DemoStack>
  );
}

export function MeterPage() {
  return (
    <ComponentDoc
      name="Meter"
      description="Shows a measured value in a known range, such as disk usage."
      examples={[
        {
          title: "Default",
          preview: (
            <Meter
              className="max-w-sm"
              label="Storage used"
              value={64}
              formatOptions={{ style: "percent" }}
            />
          ),
          code: `<Meter label="Storage used" value={64} formatOptions={{ style: "percent" }} />`,
        },
        {
          title: "Thresholds",
          description:
            "Change the variant as the value crosses your warning levels.",
          preview: (
            <DemoStack className="gap-5">
              <Meter label="Healthy" value={32} variant="success" />
              <Meter label="Filling up" value={78} variant="warning" />
              <Meter label="Critical" value={96} variant="destructive" />
            </DemoStack>
          ),
          code: `<Meter label="Healthy" value={32} variant="success" />
<Meter label="Filling up" value={78} variant="warning" />
<Meter label="Critical" value={96} variant="destructive" />`,
          centered: false,
        },
        {
          title: "Custom range",
          description: "Any numeric range works, not just 0 to 100.",
          preview: (
            <Meter
              className="max-w-sm"
              label="Seats"
              value={18}
              minValue={0}
              maxValue={25}
              size="lg"
              formatOptions={{ style: "decimal" }}
            />
          ),
          code: `<Meter label="Seats" value={18} minValue={0} maxValue={25} size="lg" />`,
        },
        {
          title: "Value label",
          description: "valueLabel replaces the formatted value text.",
          preview: (
            <Meter
              className="max-w-sm"
              label="API requests"
              value={38200}
              maxValue={50000}
              valueLabel="38,200 of 50,000"
            />
          ),
          code: `<Meter
  label="API requests"
  value={38200}
  maxValue={50000}
  valueLabel="38,200 of 50,000"
/>`,
        },
        {
          title: "Compact rows",
          description: "Hide the header and name the meter with aria-label.",
          preview: (
            <ul className="w-full max-w-sm divide-y divide-border rounded-lg border border-border">
              {PROJECT_STORAGE.map((project) => (
                <li
                  key={project.name}
                  className="flex items-center gap-4 px-4 py-3"
                >
                  <span className="w-28 shrink-0 truncate text-sm font-medium">
                    {project.name}
                  </span>
                  <Meter
                    size="sm"
                    showValue={false}
                    value={project.used}
                    aria-label={`${project.name} storage`}
                  />
                  <span className="w-9 shrink-0 text-right text-xs tabular-nums text-muted-foreground">
                    {project.used}%
                  </span>
                </li>
              ))}
            </ul>
          ),
          code: `const PROJECT_STORAGE = [
  { name: "Marketing site", used: 82 },
  { name: "Mobile app", used: 46 },
  { name: "Design system", used: 17 },
];

<ul className="divide-y divide-border rounded-lg border border-border">
  {PROJECT_STORAGE.map((project) => (
    <li key={project.name} className="flex items-center gap-4 px-4 py-3">
      <span className="w-28 shrink-0 truncate text-sm font-medium">
        {project.name}
      </span>
      <Meter
        size="sm"
        showValue={false}
        value={project.used}
        aria-label={\`\${project.name} storage\`}
      />
      <span className="w-9 shrink-0 text-right text-xs tabular-nums text-muted-foreground">
        {project.used}%
      </span>
    </li>
  ))}
</ul>`,
          centered: false,
        },
        {
          title: "Live value",
          description: "Derive the variant from state as usage changes.",
          preview: <QuotaDemo />,
          code: `const [used, setUsed] = useState(62);
const variant =
  used >= 90 ? "destructive" : used >= 75 ? "warning" : "default";

<Meter
  label="Storage"
  value={used}
  variant={variant}
  valueLabel={\`\${used} GB of 100 GB\`}
/>
<div className="flex gap-2">
  <Button
    size="sm"
    variant="outline"
    onPress={() => setUsed((value) => Math.min(value + 8, 100))}
  >
    Upload 8 GB
  </Button>
  <Button
    size="sm"
    variant="ghost"
    onPress={() => setUsed((value) => Math.max(value - 8, 0))}
  >
    Delete 8 GB
  </Button>
</div>`,
          centered: false,
        },
      ]}
      props={[
        {
          name: "value",
          type: "number",
          required: true,
          description: "Current measurement.",
        },
        {
          name: "minValue / maxValue",
          type: "number",
          default: "0 / 100",
          description: "Range bounds.",
        },
        {
          name: "formatOptions",
          type: "Intl.NumberFormatOptions",
          description: "How the value text is formatted.",
        },
        {
          name: "label",
          type: "React.ReactNode",
          description: "Visible label above the bar.",
        },
        {
          name: "showValue",
          type: "boolean",
          default: "true",
          description: "Render the formatted value opposite the label.",
        },
        {
          name: "variant",
          type: '"default" | "success" | "warning" | "destructive"',
          default: '"default"',
          description: "Fill colour.",
        },
        {
          name: "size",
          type: '"sm" | "default" | "lg"',
          default: '"default"',
          description: "Bar thickness.",
        },
      ]}
    />
  );
}
