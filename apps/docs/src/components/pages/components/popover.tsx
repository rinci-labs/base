import { Button, Input, Label, Popover } from "@rinci-labs/ui";
import { Info } from "lucide-react";
import * as React from "react";
import { ComponentDoc } from "../../component-doc";

export function PopoverPage() {
  return (
    <ComponentDoc
      name="Popover"
      description="Floating panel anchored to a trigger element."
      examples={[
        {
          title: "Basic popover",
          description: "Click the trigger to open the panel.",
          preview: (
            <Popover>
              <Popover.Trigger asChild>
                <Button variant="outline">Open popover</Button>
              </Popover.Trigger>
              <Popover.Content className="w-80">
                <div className="space-y-2">
                  <h4 className="text-sm font-semibold">Dimensions</h4>
                  <p className="text-sm text-muted-foreground">
                    Set the dimensions for the layer.
                  </p>
                </div>
              </Popover.Content>
            </Popover>
          ),
          code: `<Popover>
  <Popover.Trigger asChild>
    <Button variant="outline">Open popover</Button>
  </Popover.Trigger>
  <Popover.Content className="w-80">
    <div className="space-y-2">
      <h4 className="text-sm font-semibold">Dimensions</h4>
      <p className="text-sm text-muted-foreground">
        Set the dimensions for the layer.
      </p>
    </div>
  </Popover.Content>
</Popover>`,
        },
        {
          title: "With form",
          description: "Holds any content, including form fields.",
          preview: (
            <Popover>
              <Popover.Trigger asChild>
                <Button variant="outline">Edit profile</Button>
              </Popover.Trigger>
              <Popover.Content className="w-80">
                <div className="space-y-4">
                  <div className="space-y-1">
                    <h4 className="text-sm font-semibold">Profile</h4>
                    <p className="text-xs text-muted-foreground">
                      Update your display name.
                    </p>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="pop-name">Name</Label>
                    <Input id="pop-name" defaultValue="Alice Johnson" />
                  </div>
                  <div className="flex justify-end">
                    <Button size="sm">Save</Button>
                  </div>
                </div>
              </Popover.Content>
            </Popover>
          ),
          code: `<Popover>
  <Popover.Trigger asChild>
    <Button variant="outline">Edit profile</Button>
  </Popover.Trigger>
  <Popover.Content className="w-80">
    <div className="space-y-4">
      <div className="space-y-1">
        <h4 className="text-sm font-semibold">Profile</h4>
        <p className="text-xs text-muted-foreground">
          Update your display name.
        </p>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="name">Name</Label>
        <Input id="name" defaultValue="Alice Johnson" />
      </div>
      <div className="flex justify-end">
        <Button size="sm">Save</Button>
      </div>
    </div>
  </Popover.Content>
</Popover>`,
        },
        {
          title: "Alignment",
          description: "The align prop sets alignment relative to the trigger.",
          preview: (
            <div className="flex items-center gap-3">
              {(["start", "center", "end"] as const).map((align) => (
                <Popover key={align}>
                  <Popover.Trigger asChild>
                    <Button variant="outline" size="sm">
                      {align}
                    </Button>
                  </Popover.Trigger>
                  <Popover.Content align={align} className="w-40">
                    <p className="text-xs text-muted-foreground">
                      Aligned to {align}
                    </p>
                  </Popover.Content>
                </Popover>
              ))}
            </div>
          ),
          code: `<Popover>
  <Popover.Trigger asChild>
    <Button variant="outline">start</Button>
  </Popover.Trigger>
  <Popover.Content align="start">
    <p className="text-xs text-muted-foreground">Aligned to start</p>
  </Popover.Content>
</Popover>`,
        },
        {
          title: "With arrow",
          description: "showArrow points the panel at its trigger.",
          preview: (
            <Popover>
              <Popover.Trigger asChild>
                <Button variant="ghost" size="icon" aria-label="About API keys">
                  <Info />
                </Button>
              </Popover.Trigger>
              <Popover.Content side="right" showArrow className="w-64">
                <p className="text-sm text-muted-foreground">
                  A key is shown once. Store it in your secret manager.
                </p>
              </Popover.Content>
            </Popover>
          ),
          code: `<Popover>
  <Popover.Trigger asChild>
    <Button variant="ghost" size="icon" aria-label="About API keys">
      <Info />
    </Button>
  </Popover.Trigger>
  <Popover.Content side="right" showArrow className="w-64">
    <p className="text-sm text-muted-foreground">
      A key is shown once. Store it in your secret manager.
    </p>
  </Popover.Content>
</Popover>`,
        },
        {
          title: "Confirm action",
          description: "Popover.Close dismisses the panel from inside.",
          preview: (
            <Popover>
              <Popover.Trigger asChild>
                <Button variant="outline">Delete branch</Button>
              </Popover.Trigger>
              <Popover.Content side="top" className="w-72">
                <div className="space-y-3">
                  <div className="space-y-1">
                    <h4 className="text-sm font-semibold">
                      Delete feature/checkout?
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      Unmerged commits on this branch will be lost.
                    </p>
                  </div>
                  <div className="flex justify-end gap-2">
                    <Popover.Close asChild>
                      <Button variant="ghost" size="sm">
                        Cancel
                      </Button>
                    </Popover.Close>
                    <Popover.Close asChild>
                      <Button variant="destructive" size="sm">
                        Delete
                      </Button>
                    </Popover.Close>
                  </div>
                </div>
              </Popover.Content>
            </Popover>
          ),
          code: `<Popover>
  <Popover.Trigger asChild>
    <Button variant="outline">Delete branch</Button>
  </Popover.Trigger>
  <Popover.Content side="top" className="w-72">
    <div className="space-y-3">
      <div className="space-y-1">
        <h4 className="text-sm font-semibold">Delete feature/checkout?</h4>
        <p className="text-xs text-muted-foreground">
          Unmerged commits on this branch will be lost.
        </p>
      </div>
      <div className="flex justify-end gap-2">
        <Popover.Close asChild>
          <Button variant="ghost" size="sm">Cancel</Button>
        </Popover.Close>
        <Popover.Close asChild>
          <Button variant="destructive" size="sm">Delete</Button>
        </Popover.Close>
      </div>
    </div>
  </Popover.Content>
</Popover>`,
        },
        {
          title: "Controlled",
          description: "Close the panel from code after a save.",
          preview: <RenamePopover />,
          code: `const [open, setOpen] = React.useState(false);
const [name, setName] = React.useState("Q3 roadmap");
const [draft, setDraft] = React.useState(name);

<span className="text-sm font-medium">{name}</span>
<Popover open={open} onOpenChange={setOpen}>
  <Popover.Trigger asChild>
    <Button variant="outline" size="sm">Rename</Button>
  </Popover.Trigger>
  <Popover.Content align="start" className="w-72">
    <form
      className="space-y-3"
      onSubmit={(event) => {
        event.preventDefault();
        setName(draft.trim() || name);
        setOpen(false);
      }}
    >
      <div className="space-y-1.5">
        <Label htmlFor="board-name">Board name</Label>
        <Input
          id="board-name"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
        />
      </div>
      <div className="flex justify-end">
        <Button type="submit" size="sm">Save</Button>
      </div>
    </form>
  </Popover.Content>
</Popover>`,
        },
      ]}
      props={[
        {
          name: "open",
          type: "boolean",
          description: "Controlled open state.",
        },
        {
          name: "onOpenChange",
          type: "(open: boolean) => void",
          description: "Called when the popover opens or closes.",
        },
        {
          name: "defaultOpen",
          type: "boolean",
          description: "Initial open state when uncontrolled.",
        },
        {
          name: "Popover.Trigger",
          type: "PopoverTriggerProps",
          description:
            "Opens the popover. Use asChild to forward props to your element.",
        },
        {
          name: "Popover.Content",
          type: "PopoverContentProps",
          description: "The floating panel.",
        },
        {
          name: "align",
          type: '"start" | "center" | "end"',
          default: '"center"',
          description: "Alignment relative to the trigger.",
        },
        {
          name: "sideOffset",
          type: "number",
          default: "8",
          description: "Distance in pixels from the trigger.",
        },
        {
          name: "side",
          type: '"top" | "right" | "bottom" | "left"',
          default: '"bottom"',
          description: "Preferred side of the trigger.",
        },
      ]}
    />
  );
}

function RenamePopover() {
  const [open, setOpen] = React.useState(false);
  const [name, setName] = React.useState("Q3 roadmap");
  const [draft, setDraft] = React.useState(name);

  return (
    <div className="flex items-center gap-3">
      <span className="text-sm font-medium">{name}</span>
      <Popover open={open} onOpenChange={setOpen}>
        <Popover.Trigger asChild>
          <Button variant="outline" size="sm">
            Rename
          </Button>
        </Popover.Trigger>
        <Popover.Content align="start" className="w-72">
          <form
            className="space-y-3"
            onSubmit={(event) => {
              event.preventDefault();
              setName(draft.trim() || name);
              setOpen(false);
            }}
          >
            <div className="space-y-1.5">
              <Label htmlFor="pop-board-name">Board name</Label>
              <Input
                id="pop-board-name"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
              />
            </div>
            <div className="flex justify-end">
              <Button type="submit" size="sm">
                Save
              </Button>
            </div>
          </form>
        </Popover.Content>
      </Popover>
    </div>
  );
}
