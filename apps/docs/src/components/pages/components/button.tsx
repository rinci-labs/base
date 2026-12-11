import { Button } from "@rinci-labs/ui";
import {
  Check,
  Download,
  ExternalLink,
  Mail,
  Plus,
  Trash2,
} from "lucide-react";
import * as React from "react";
import { ComponentDoc } from "../../component-doc";

export function ButtonPage() {
  return (
    <ComponentDoc
      name="Button"
      description="Triggers an action, with variants, sizes, icons, and a loading state."
      examples={[
        {
          title: "Variants",
          description: "Eight visual styles, set with variant.",
          preview: (
            <div className="flex flex-wrap items-center gap-2">
              <Button>Default</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link">Link</Button>
              <Button variant="destructive">Destructive</Button>
              <Button variant="success">Success</Button>
              <Button variant="warning">Warning</Button>
            </div>
          ),
          code: `<Button>Default</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>
<Button variant="destructive">Destructive</Button>
<Button variant="success">Success</Button>
<Button variant="warning">Warning</Button>`,
        },
        {
          title: "Sizes",
          description: "Three text sizes and three icon sizes.",
          preview: (
            <div className="flex flex-wrap items-end gap-2">
              <Button size="sm">Small</Button>
              <Button>Default</Button>
              <Button size="lg">Large</Button>
              <Button size="icon" aria-label="Add">
                <Plus />
              </Button>
              <Button size="icon-sm" aria-label="Add">
                <Plus />
              </Button>
              <Button size="icon-lg" aria-label="Add">
                <Plus />
              </Button>
            </div>
          ),
          code: `<Button size="sm">Small</Button>
<Button>Default</Button>
<Button size="lg">Large</Button>
<Button size="icon" aria-label="Add"><Plus /></Button>
<Button size="icon-sm" aria-label="Add"><Plus /></Button>
<Button size="icon-lg" aria-label="Add"><Plus /></Button>`,
        },
        {
          title: "With icons",
          description:
            "leftIcon and rightIcon slots. Icons are sized to match the button.",
          preview: (
            <div className="flex flex-wrap gap-2">
              <Button leftIcon={<Download />}>Download</Button>
              <Button variant="outline" rightIcon={<Mail />}>
                Contact
              </Button>
              <Button variant="outline" rightIcon={<ExternalLink />}>
                Open docs
              </Button>
              <Button variant="destructive" leftIcon={<Trash2 />}>
                Delete
              </Button>
            </div>
          ),
          code: `<Button leftIcon={<Download />}>Download</Button>
<Button variant="outline" rightIcon={<Mail />}>Contact</Button>
<Button variant="outline" rightIcon={<ExternalLink />}>Open docs</Button>
<Button variant="destructive" leftIcon={<Trash2 />}>Delete</Button>`,
        },
        {
          title: "Loading",
          description:
            "Shows a spinner, sets aria-busy, and blocks interaction.",
          preview: (
            <div className="flex flex-wrap gap-2">
              <Button loading>Saving…</Button>
              <Button loading variant="outline">
                Uploading…
              </Button>
              <Button loading variant="secondary">
                Processing
              </Button>
            </div>
          ),
          code: `<Button loading>Saving…</Button>
<Button loading variant="outline">Uploading…</Button>
<Button loading variant="secondary">Processing</Button>`,
        },
        {
          title: "Disabled",
          description: "Non-interactive, rendered at 40% opacity.",
          preview: (
            <div className="flex flex-wrap gap-2">
              <Button disabled>Disabled</Button>
              <Button disabled variant="outline">
                Disabled
              </Button>
              <Button disabled variant="secondary">
                Disabled
              </Button>
              <Button disabled variant="destructive">
                Disabled
              </Button>
            </div>
          ),
          code: `<Button disabled>Disabled</Button>
<Button disabled variant="outline">Disabled</Button>
<Button disabled variant="secondary">Disabled</Button>`,
        },
        {
          title: "As link",
          description: "With href the button renders as an anchor.",
          preview: (
            <div className="flex flex-wrap items-center gap-2">
              <Button href="#props" variant="outline">
                API reference
              </Button>
              <Button
                href="https://example.com/changelog"
                target="_blank"
                rel="noreferrer"
                variant="link"
                rightIcon={<ExternalLink />}
              >
                Changelog
              </Button>
            </div>
          ),
          code: `<Button href="#props" variant="outline">API reference</Button>
<Button
  href="https://example.com/changelog"
  target="_blank"
  rel="noreferrer"
  variant="link"
  rightIcon={<ExternalLink />}
>
  Changelog
</Button>`,
        },
        {
          title: "Async action",
          description: "Set loading while a request runs, then confirm.",
          preview: <AsyncSaveButton />,
          code: `const [status, setStatus] = React.useState<"idle" | "saving" | "saved">("idle");

function save() {
  setStatus("saving");
  setTimeout(() => setStatus("saved"), 1200);
}

<Button
  loading={status === "saving"}
  leftIcon={status === "saved" && <Check />}
  onClick={save}
>
  {status === "saving"
    ? "Saving…"
    : status === "saved"
      ? "Saved"
      : "Save changes"}
</Button>`,
        },
      ]}
      props={[
        {
          name: "variant",
          type: '"default" | "secondary" | "outline" | "ghost" | "link" | "destructive" | "success" | "warning"',
          default: '"default"',
          description: "Visual style.",
        },
        {
          name: "size",
          type: '"sm" | "default" | "lg" | "icon" | "icon-sm" | "icon-lg"',
          default: '"default"',
          description: "Button size.",
        },
        {
          name: "loading",
          type: "boolean",
          default: "false",
          description:
            "Shows a spinner, sets aria-busy, and prevents interaction.",
        },
        {
          name: "leftIcon",
          type: "ReactNode",
          description: "Icon before the label.",
        },
        {
          name: "rightIcon",
          type: "ReactNode",
          description: "Icon after the label.",
        },
        {
          name: "asChild",
          type: "boolean",
          default: "false",
          description:
            "Merges props onto the child element, such as a router link.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "Prevents interaction and renders at 40% opacity.",
        },
      ]}
    />
  );
}

function AsyncSaveButton() {
  const [status, setStatus] = React.useState<"idle" | "saving" | "saved">(
    "idle",
  );

  function save() {
    setStatus("saving");
    setTimeout(() => setStatus("saved"), 1200);
  }

  return (
    <Button
      loading={status === "saving"}
      leftIcon={status === "saved" && <Check />}
      onClick={save}
    >
      {status === "saving"
        ? "Saving…"
        : status === "saved"
          ? "Saved"
          : "Save changes"}
    </Button>
  );
}
