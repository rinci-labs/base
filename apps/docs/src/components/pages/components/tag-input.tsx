import { Button, Label, TagInput } from "@rinci-labs/ui";
import * as React from "react";
import { ComponentDoc } from "../../component-doc";

export function TagInputPage() {
  return (
    <ComponentDoc
      name="TagInput"
      description="Text input that turns entries into tags."
      examples={[
        {
          title: "Uncontrolled",
          description: "Enter or comma adds a tag. Backspace removes the last.",
          preview: <TagInput placeholder="Add technologies…" />,
          code: `<TagInput placeholder="Add technologies…" />`,
        },
        {
          title: "Initial tags",
          description: "Pass a controlled value array.",
          preview: <ControlledTags />,
          code: `const [tags, setTags] = React.useState(["React", "TypeScript"]);

<TagInput value={tags} onChange={setTags} />
<p className="text-sm text-muted-foreground">Tags: {tags.join(", ")}</p>`,
        },
        {
          title: "Max limit",
          description: "max={3} stops at 3 tags and hides the input.",
          preview: (
            <TagInput
              placeholder="Add up to 3 skills…"
              max={3}
              value={["React", "TypeScript"]}
            />
          ),
          code: `<TagInput max={3} placeholder="Add up to 3 skills…" />`,
        },
        {
          title: "Transform",
          description: "Change or reject a tag before it is added.",
          preview: (
            <TagInput
              placeholder="Add tags (auto-uppercased)…"
              transform={(t) => t.toUpperCase()}
            />
          ),
          code: `<TagInput
  transform={(tag) => tag.toUpperCase()}
  placeholder="Add tags…"
/>`,
        },
        {
          title: "With label",
          description: "Pair with Label by id.",
          preview: (
            <div className="flex w-full flex-col gap-1.5">
              <Label htmlFor="tags">Skills</Label>
              <TagInput id="tags" placeholder="Add a skill and press Enter…" />
            </div>
          ),
          code: `<div className="flex flex-col gap-1.5">
  <Label htmlFor="tags">Skills</Label>
  <TagInput id="tags" placeholder="Add a skill and press Enter…" />
</div>`,
        },
        {
          title: "Error state",
          description: "Applies a destructive border.",
          preview: (
            <div className="flex w-full flex-col gap-1.5">
              <TagInput placeholder="Add tags…" error />
              <p className="text-xs text-destructive">
                At least one tag is required.
              </p>
            </div>
          ),
          code: `<TagInput error />`,
        },
        {
          title: "Disabled",
          description: "Tags stay visible but cannot be added or removed.",
          preview: <TagInput disabled value={["billing", "priority"]} />,
          code: `<TagInput disabled value={["billing", "priority"]} />`,
        },
        {
          title: "Email invites",
          description: "transform returns null to reject text without an @.",
          preview: <InviteTags />,
          code: `const [emails, setEmails] = React.useState(["maya@example.com"]);

<Label htmlFor="invites">Invite teammates</Label>
<TagInput
  id="invites"
  value={emails}
  onChange={setEmails}
  max={5}
  transform={(tag) => (tag.includes("@") ? tag.toLowerCase() : null)}
  placeholder="name@example.com"
/>
<p className="text-xs text-muted-foreground">{emails.length} of 5 seats used</p>
<Button size="sm" disabled={emails.length === 0}>
  Send invites
</Button>`,
        },
      ]}
      props={[
        {
          name: "value",
          type: "string[]",
          description: "Controlled list of tags.",
        },
        {
          name: "onChange",
          type: "(tags: string[]) => void",
          description: "Called when the tag list changes.",
        },
        {
          name: "placeholder",
          type: "string",
          description: "Shown when there are no tags.",
        },
        {
          name: "max",
          type: "number",
          description: "Maximum number of tags. Input hides at the limit.",
        },
        {
          name: "transform",
          type: "(tag: string) => string | null",
          description: "Runs before a tag is added. Return null to reject.",
        },
        {
          name: "disabled",
          type: "boolean",
          description: "Disables editing.",
        },
        {
          name: "error",
          type: "boolean",
          description: "Applies destructive border and focus ring.",
        },
      ]}
    />
  );
}

function ControlledTags() {
  const [tags, setTags] = React.useState(["React", "TypeScript"]);
  return (
    <div className="flex w-full flex-col gap-2">
      <TagInput value={tags} onChange={setTags} placeholder="Add technology…" />
      <p className="text-xs text-muted-foreground">
        Tags:{" "}
        <span className="font-medium text-foreground">
          {tags.join(", ") || "none"}
        </span>
      </p>
    </div>
  );
}

function InviteTags() {
  const [emails, setEmails] = React.useState(["maya@example.com"]);
  return (
    <div className="flex w-full flex-col gap-1.5">
      <Label htmlFor="tags-invites">Invite teammates</Label>
      <TagInput
        id="tags-invites"
        value={emails}
        onChange={setEmails}
        max={5}
        transform={(tag) => (tag.includes("@") ? tag.toLowerCase() : null)}
        placeholder="name@example.com"
      />
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground">
          {emails.length} of 5 seats used
        </p>
        <Button size="sm" disabled={emails.length === 0}>
          Send invites
        </Button>
      </div>
    </div>
  );
}
