import { Label, Select } from "@rinci-labs/ui";
import * as React from "react";
import { ComponentDoc } from "../../component-doc";

const FRAMEWORKS = [
  { value: "react", label: "React" },
  { value: "vue", label: "Vue" },
  { value: "svelte", label: "Svelte" },
  { value: "solid", label: "Solid" },
  { value: "angular", label: "Angular" },
  { value: "next", label: "Next.js" },
  { value: "nuxt", label: "Nuxt" },
  { value: "remix", label: "Remix" },
];

const TIMEZONES = [
  { value: "utc", label: "UTC" },
  { value: "est", label: "Eastern (EST)" },
  { value: "cst", label: "Central (CST)" },
  { value: "mst", label: "Mountain (MST)" },
  { value: "pst", label: "Pacific (PST)" },
  { value: "gmt", label: "GMT" },
  { value: "cet", label: "Central European (CET)" },
  { value: "eet", label: "Eastern European (EET)" },
  { value: "ist", label: "India (IST)" },
  { value: "jst", label: "Japan (JST)" },
  { value: "kst", label: "Korea (KST)" },
  { value: "aest", label: "Australia Eastern (AEST)" },
  { value: "nzst", label: "New Zealand (NZST)" },
  { value: "hst", label: "Hawaii (HST)" },
  { value: "akst", label: "Alaska (AKST)" },
];

const TEAMMATES = [
  { value: "amara", label: "Amara Okafor" },
  { value: "jonas", label: "Jonas Lindqvist" },
  { value: "priya", label: "Priya Raman" },
  { value: "mateo", label: "Mateo Alvarez (on leave)", disabled: true },
];

export function SelectPage() {
  return (
    <ComponentDoc
      name="Select"
      description="Dropdown for picking one option, with an optional search input."
      examples={[
        {
          title: "Default",
          description: "Controlled select with grouped options.",
          preview: <ControlledSelect />,
          code: `const [value, setValue] = React.useState("");

<Select value={value} onValueChange={setValue}>
  <Select.Trigger className="w-full">
    <Select.Value placeholder="Pick a framework…" />
  </Select.Trigger>
  <Select.Content>
    <Select.Group>
      <Select.Label>JavaScript</Select.Label>
      <Select.Item value="react">React</Select.Item>
      <Select.Item value="vue">Vue</Select.Item>
      <Select.Item value="svelte">Svelte</Select.Item>
    </Select.Group>
    <Select.Separator />
    <Select.Group>
      <Select.Label>Meta-frameworks</Select.Label>
      <Select.Item value="next">Next.js</Select.Item>
      <Select.Item value="remix">Remix</Select.Item>
    </Select.Group>
  </Select.Content>
</Select>`,
          centered: false,
        },
        {
          title: "Scrollable list",
          description: "Long lists scroll with faded edges.",
          preview: <ScrollableSelect />,
          code: `<Select value={value} onValueChange={setValue}>
  <Select.Trigger className="w-full">
    <Select.Value placeholder="Select timezone…" />
  </Select.Trigger>
  <Select.Content>
    {timezones.map((tz) => (
      <Select.Item key={tz.value} value={tz.value}>
        {tz.label}
      </Select.Item>
    ))}
  </Select.Content>
</Select>`,
          centered: false,
        },
        {
          title: "Searchable",
          description:
            "Select.Searchable filters options as you type. It replaces Combobox.",
          preview: <SearchableSelect />,
          code: `const [value, setValue] = React.useState("");

<Select.Searchable
  options={frameworks}
  value={value}
  onChange={setValue}
  placeholder="Pick a framework…"
  searchPlaceholder="Search frameworks…"
/>`,
          centered: false,
        },
        {
          title: "Error state",
          description: "Set error on Select.Trigger or Select.Searchable.",
          preview: (
            <div className="w-full max-w-xs space-y-3">
              <div className="space-y-1.5">
                <Label required>Framework (dropdown)</Label>
                <Select>
                  <Select.Trigger className="w-full" error>
                    <Select.Value placeholder="Select a framework…" />
                  </Select.Trigger>
                  <Select.Content>
                    <Select.Item value="react">React</Select.Item>
                  </Select.Content>
                </Select>
                <p className="text-xs text-destructive">
                  Please select a framework.
                </p>
              </div>
              <div className="space-y-1.5">
                <Label required>Framework (searchable)</Label>
                <Select.Searchable
                  options={FRAMEWORKS}
                  placeholder="Select a framework…"
                  error
                  className="w-full"
                />
                <p className="text-xs text-destructive">
                  Please select a framework.
                </p>
              </div>
            </div>
          ),
          code: `{/* Dropdown */}
<Select>
  <Select.Trigger className="w-full" error>
    <Select.Value placeholder="Select…" />
  </Select.Trigger>
  <Select.Content>…</Select.Content>
</Select>

{/* Searchable */}
<Select.Searchable options={options} error placeholder="Select…" />`,
          centered: false,
        },
        {
          title: "Disabled",
          description: "Disable the entire control or individual items.",
          preview: (
            <div className="w-full max-w-xs space-y-3">
              <div className="space-y-1.5">
                <Label>Plan</Label>
                <Select defaultValue="pro">
                  <Select.Trigger className="w-full">
                    <Select.Value />
                  </Select.Trigger>
                  <Select.Content>
                    <Select.Item value="free">Free</Select.Item>
                    <Select.Item value="pro">Pro</Select.Item>
                    <Select.Item value="enterprise" disabled>
                      Enterprise, contact sales
                    </Select.Item>
                  </Select.Content>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Region (disabled)</Label>
                <Select disabled>
                  <Select.Trigger className="w-full">
                    <Select.Value placeholder="Select region…" />
                  </Select.Trigger>
                  <Select.Content>
                    <Select.Item value="us">US East</Select.Item>
                  </Select.Content>
                </Select>
              </div>
            </div>
          ),
          code: `{/* Disabled item */}
<Select.Item value="enterprise" disabled>Enterprise</Select.Item>

{/* Disabled select */}
<Select disabled>…</Select>`,
          centered: false,
        },
        {
          title: "Settings row",
          description: "Uncontrolled select beside a label and hint.",
          preview: (
            <div className="flex w-full max-w-md items-center justify-between gap-4 rounded-lg border border-border p-4">
              <div className="space-y-0.5">
                <p className="text-sm font-medium">Language</p>
                <p className="text-xs text-muted-foreground">
                  Used for menus and email notifications.
                </p>
              </div>
              <Select defaultValue="en">
                <Select.Trigger className="w-40 shrink-0" aria-label="Language">
                  <Select.Value />
                </Select.Trigger>
                <Select.Content>
                  <Select.Item value="en">English</Select.Item>
                  <Select.Item value="id">Indonesian</Select.Item>
                  <Select.Item value="ja">Japanese</Select.Item>
                  <Select.Item value="pt">Portuguese</Select.Item>
                </Select.Content>
              </Select>
            </div>
          ),
          code: `<div className="flex items-center justify-between gap-4 rounded-lg border border-border p-4">
  <div className="space-y-0.5">
    <p className="text-sm font-medium">Language</p>
    <p className="text-xs text-muted-foreground">
      Used for menus and email notifications.
    </p>
  </div>
  <Select defaultValue="en">
    <Select.Trigger className="w-40 shrink-0" aria-label="Language">
      <Select.Value />
    </Select.Trigger>
    <Select.Content>
      <Select.Item value="en">English</Select.Item>
      <Select.Item value="id">Indonesian</Select.Item>
      <Select.Item value="ja">Japanese</Select.Item>
      <Select.Item value="pt">Portuguese</Select.Item>
    </Select.Content>
  </Select>
</div>`,
          centered: false,
        },
        {
          title: "Empty message",
          description: "Custom no-match text and an option that is disabled.",
          preview: <AssigneeSelect />,
          code: `const TEAMMATES = [
  { value: "amara", label: "Amara Okafor" },
  { value: "jonas", label: "Jonas Lindqvist" },
  { value: "priya", label: "Priya Raman" },
  { value: "mateo", label: "Mateo Alvarez (on leave)", disabled: true },
];

const [assignee, setAssignee] = React.useState("amara");

<Label>Assignee</Label>
<Select.Searchable
  options={TEAMMATES}
  value={assignee}
  onChange={setAssignee}
  placeholder="Unassigned"
  searchPlaceholder="Search teammates…"
  empty="No teammate matches that name."
  className="w-full"
/>`,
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
          name: "onValueChange",
          type: "(value: string) => void",
          description: "Called when the selection changes.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "Disables the whole control.",
        },
        {
          name: "Select.Trigger error",
          type: "boolean",
          default: "false",
          description:
            "Applies destructive ring and aria-invalid on the trigger.",
        },
        {
          name: "Select.Searchable options",
          type: "{ value: string; label: string; disabled?: boolean }[]",
          required: true,
          description: "Options list for the searchable variant.",
        },
        {
          name: "Select.Searchable onChange",
          type: "(value: string) => void",
          description:
            "Called on select. Re-selecting the current value clears it.",
        },
        {
          name: "Select.Searchable searchPlaceholder",
          type: "string",
          default: '"Search…"',
          description: "Placeholder text for the search input.",
        },
        {
          name: "Select.Searchable error",
          type: "boolean",
          default: "false",
          description: "Applies destructive border and focus ring.",
        },
      ]}
    />
  );
}

function ControlledSelect() {
  const [value, setValue] = React.useState("");
  return (
    <div className="w-full max-w-xs space-y-1.5">
      <Label>Framework</Label>
      <Select value={value} onValueChange={setValue}>
        <Select.Trigger className="w-full">
          <Select.Value placeholder="Pick a framework…" />
        </Select.Trigger>
        <Select.Content>
          <Select.Group>
            <Select.Label>JavaScript</Select.Label>
            <Select.Item value="react">React</Select.Item>
            <Select.Item value="vue">Vue</Select.Item>
            <Select.Item value="svelte">Svelte</Select.Item>
          </Select.Group>
          <Select.Separator />
          <Select.Group>
            <Select.Label>Meta-frameworks</Select.Label>
            <Select.Item value="next">Next.js</Select.Item>
            <Select.Item value="remix">Remix</Select.Item>
          </Select.Group>
        </Select.Content>
      </Select>
      {value && (
        <p className="text-xs text-muted-foreground">
          Selected: {FRAMEWORKS.find((f) => f.value === value)?.label ?? value}
        </p>
      )}
    </div>
  );
}

function ScrollableSelect() {
  const [value, setValue] = React.useState("");
  const selected = TIMEZONES.find((tz) => tz.value === value);
  return (
    <div className="w-full max-w-xs space-y-1.5">
      <Label>Timezone</Label>
      <Select value={value} onValueChange={setValue}>
        <Select.Trigger className="w-full">
          <Select.Value placeholder="Select timezone…" />
        </Select.Trigger>
        <Select.Content>
          {TIMEZONES.map((tz) => (
            <Select.Item key={tz.value} value={tz.value}>
              {tz.label}
            </Select.Item>
          ))}
        </Select.Content>
      </Select>
      {selected && (
        <p className="text-xs text-muted-foreground">
          Selected: {selected.label}
        </p>
      )}
    </div>
  );
}

function SearchableSelect() {
  const [value, setValue] = React.useState("");
  return (
    <div className="w-full max-w-xs space-y-1.5">
      <Label>Framework</Label>
      <Select.Searchable
        options={FRAMEWORKS}
        value={value}
        onChange={setValue}
        placeholder="Pick a framework…"
        searchPlaceholder="Search frameworks…"
        className="w-full"
      />
      {value && (
        <p className="text-xs text-muted-foreground">
          Selected: {FRAMEWORKS.find((f) => f.value === value)?.label ?? value}
        </p>
      )}
    </div>
  );
}

function AssigneeSelect() {
  const [assignee, setAssignee] = React.useState("amara");
  return (
    <div className="w-full max-w-xs space-y-1.5">
      <Label>Assignee</Label>
      <Select.Searchable
        options={TEAMMATES}
        value={assignee}
        onChange={setAssignee}
        placeholder="Unassigned"
        searchPlaceholder="Search teammates…"
        empty="No teammate matches that name."
        className="w-full"
      />
    </div>
  );
}
