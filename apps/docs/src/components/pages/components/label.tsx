import { Checkbox, Input, Label, Textarea } from "@rinci-labs/ui";
import { ComponentDoc } from "../../component-doc";

export function LabelPage() {
  return (
    <ComponentDoc
      name="Label"
      description="Accessible form label that focuses its control when clicked."
      examples={[
        {
          title: "With input",
          description: "Match htmlFor to the input id.",
          preview: (
            <div className="w-full max-w-xs space-y-1.5">
              <Label htmlFor="lbl-name">Full name</Label>
              <Input id="lbl-name" placeholder="Alice Johnson" />
            </div>
          ),
          code: `<Label htmlFor="name">Full name</Label>
<Input id="name" placeholder="Alice Johnson" />`,
          centered: false,
        },
        {
          title: "Required",
          description: "The required prop appends an asterisk (*).",
          preview: (
            <div className="w-full max-w-xs space-y-3">
              <div className="space-y-1.5">
                <Label htmlFor="lbl-email" required>
                  Email address
                </Label>
                <Input
                  id="lbl-email"
                  type="email"
                  placeholder="john@example.com"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="lbl-pass" required>
                  Password
                </Label>
                <Input id="lbl-pass" type="password" placeholder="••••••••" />
              </div>
            </div>
          ),
          code: `<Label htmlFor="email" required>Email address</Label>
<Input id="email" type="email" placeholder="john@example.com" />

<Label htmlFor="password" required>Password</Label>
<Input id="password" type="password" placeholder="••••••••" />`,
          centered: false,
        },
        {
          title: "With checkbox",
          description:
            "Works with any focusable control, including checkboxes.",
          preview: (
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center gap-2.5">
                <Checkbox id="lbl-cb1" defaultChecked />
                <Label htmlFor="lbl-cb1">Subscribe to newsletter</Label>
              </div>
              <div className="flex items-center gap-2.5">
                <Checkbox id="lbl-cb2" />
                <Label htmlFor="lbl-cb2">Accept marketing emails</Label>
              </div>
            </div>
          ),
          code: `<div className="flex items-center gap-2.5">
  <Checkbox id="newsletter" defaultChecked />
  <Label htmlFor="newsletter">Subscribe to newsletter</Label>
</div>`,
        },
        {
          title: "Disabled",
          description: "Dim the label when its control is disabled.",
          preview: (
            <div className="w-full max-w-xs space-y-1.5 opacity-50">
              <Label htmlFor="lbl-dis" className="cursor-not-allowed">
                Read-only field
              </Label>
              <Input id="lbl-dis" disabled defaultValue="Cannot be changed" />
            </div>
          ),
          code: `<div className="opacity-50">
  <Label htmlFor="field" className="cursor-not-allowed">Read-only field</Label>
  <Input id="field" disabled defaultValue="Cannot be changed" />
</div>`,
          centered: false,
        },
        {
          title: "Optional hint",
          description: "Add muted text inside the label for optional fields.",
          preview: (
            <div className="w-full max-w-xs space-y-1.5">
              <Label htmlFor="lbl-notes">
                Delivery notes{" "}
                <span className="font-normal text-muted-foreground">
                  (optional)
                </span>
              </Label>
              <Textarea
                id="lbl-notes"
                rows={3}
                placeholder="Leave at the front desk"
              />
            </div>
          ),
          code: `<Label htmlFor="notes">
  Delivery notes{" "}
  <span className="font-normal text-muted-foreground">(optional)</span>
</Label>
<Textarea id="notes" rows={3} placeholder="Leave at the front desk" />`,
          centered: false,
        },
        {
          title: "Helper text",
          description: "Link the hint to the input with aria-describedby.",
          preview: (
            <div className="w-full max-w-xs space-y-1.5">
              <Label htmlFor="lbl-slug">Workspace URL</Label>
              <Input
                id="lbl-slug"
                defaultValue="acme-design"
                aria-describedby="lbl-slug-hint"
              />
              <p id="lbl-slug-hint" className="text-xs text-muted-foreground">
                Lowercase letters, numbers and hyphens only.
              </p>
            </div>
          ),
          code: `<Label htmlFor="slug">Workspace URL</Label>
<Input id="slug" defaultValue="acme-design" aria-describedby="slug-hint" />
<p id="slug-hint" className="text-xs text-muted-foreground">
  Lowercase letters, numbers and hyphens only.
</p>`,
          centered: false,
        },
        {
          title: "Inline layout",
          description: "Labels in a fixed column beside their inputs.",
          preview: (
            <div className="grid w-full max-w-sm grid-cols-[6rem_1fr] items-center gap-x-4 gap-y-3">
              <Label htmlFor="lbl-first">First name</Label>
              <Input id="lbl-first" defaultValue="Maya" />
              <Label htmlFor="lbl-last">Last name</Label>
              <Input id="lbl-last" defaultValue="Okafor" />
              <Label htmlFor="lbl-title">Job title</Label>
              <Input id="lbl-title" defaultValue="Staff engineer" />
            </div>
          ),
          code: `<div className="grid grid-cols-[6rem_1fr] items-center gap-x-4 gap-y-3">
  <Label htmlFor="first">First name</Label>
  <Input id="first" defaultValue="Maya" />
  <Label htmlFor="last">Last name</Label>
  <Input id="last" defaultValue="Okafor" />
  <Label htmlFor="title">Job title</Label>
  <Input id="title" defaultValue="Staff engineer" />
</div>`,
          centered: false,
        },
      ]}
      props={[
        {
          name: "htmlFor",
          type: "string",
          description:
            "Id of the associated control. Clicking the label focuses it.",
        },
        {
          name: "required",
          type: "boolean",
          default: "false",
          description: "Appends an asterisk (*) to mark a required field.",
        },
      ]}
    />
  );
}
