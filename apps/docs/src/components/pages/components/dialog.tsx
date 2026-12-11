import { Button, Dialog, Input, Label, Select } from "@rinci-labs/ui";
import { Check, Copy, Link2, Plus } from "lucide-react";
import * as React from "react";
import { ComponentDoc } from "../../component-doc";

export function DialogPage() {
  return (
    <ComponentDoc
      name="Dialog"
      description="Modal overlay with focus trapping, scroll lock and Escape to close."
      examples={[
        {
          title: "Basic",
          description: "Trigger, header, body and footer actions.",
          preview: (
            <Dialog>
              <Dialog.Trigger asChild>
                <Button variant="outline">Edit profile</Button>
              </Dialog.Trigger>
              <Dialog.Content>
                <Dialog.Header>
                  <Dialog.Title>Edit profile</Dialog.Title>
                  <Dialog.Description>
                    Make changes to your profile. Click save when done.
                  </Dialog.Description>
                </Dialog.Header>
                <div className="space-y-4 py-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="dlg-name">Display name</Label>
                    <Input id="dlg-name" defaultValue="Alice Johnson" />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="dlg-email">Email</Label>
                    <Input
                      id="dlg-email"
                      type="email"
                      defaultValue="alice@example.com"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Role</Label>
                    <Select defaultValue="admin">
                      <Select.Trigger className="w-full">
                        <Select.Value />
                      </Select.Trigger>
                      <Select.Content>
                        <Select.Item value="admin">Admin</Select.Item>
                        <Select.Item value="member">Member</Select.Item>
                        <Select.Item value="viewer">Viewer</Select.Item>
                      </Select.Content>
                    </Select>
                  </div>
                </div>
                <Dialog.Footer>
                  <Dialog.Close asChild>
                    <Button variant="outline">Cancel</Button>
                  </Dialog.Close>
                  <Button>Save changes</Button>
                </Dialog.Footer>
              </Dialog.Content>
            </Dialog>
          ),
          code: `<Dialog>
  <Dialog.Trigger asChild>
    <Button variant="outline">Edit profile</Button>
  </Dialog.Trigger>
  <Dialog.Content>
    <Dialog.Header>
      <Dialog.Title>Edit profile</Dialog.Title>
      <Dialog.Description>
        Make changes to your profile. Click save when done.
      </Dialog.Description>
    </Dialog.Header>
    <div className="space-y-4 py-2">
      <div className="space-y-1.5">
        <Label htmlFor="name">Display name</Label>
        <Input id="name" defaultValue="Alice Johnson" />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" defaultValue="alice@example.com" />
      </div>
    </div>
    <Dialog.Footer>
      <Dialog.Close asChild>
        <Button variant="outline">Cancel</Button>
      </Dialog.Close>
      <Button>Save changes</Button>
    </Dialog.Footer>
  </Dialog.Content>
</Dialog>`,
        },
        {
          title: "Destructive action",
          description:
            "Confirm an irreversible action with a destructive button.",
          preview: (
            <Dialog>
              <Dialog.Trigger asChild>
                <Button variant="destructive">Delete account</Button>
              </Dialog.Trigger>
              <Dialog.Content>
                <Dialog.Header>
                  <Dialog.Title>Delete account</Dialog.Title>
                  <Dialog.Description>
                    This action cannot be undone. All your data, including
                    projects, settings, and history, will be permanently
                    deleted.
                  </Dialog.Description>
                </Dialog.Header>
                <Dialog.Footer>
                  <Dialog.Close asChild>
                    <Button variant="outline">Cancel</Button>
                  </Dialog.Close>
                  <Button variant="destructive">Delete account</Button>
                </Dialog.Footer>
              </Dialog.Content>
            </Dialog>
          ),
          code: `<Dialog>
  <Dialog.Trigger asChild>
    <Button variant="destructive">Delete account</Button>
  </Dialog.Trigger>
  <Dialog.Content>
    <Dialog.Header>
      <Dialog.Title>Delete account</Dialog.Title>
      <Dialog.Description>
        This action cannot be undone. All your data will be permanently deleted.
      </Dialog.Description>
    </Dialog.Header>
    <Dialog.Footer>
      <Dialog.Close asChild>
        <Button variant="outline">Cancel</Button>
      </Dialog.Close>
      <Button variant="destructive">Delete account</Button>
    </Dialog.Footer>
  </Dialog.Content>
</Dialog>`,
        },
        {
          title: "Controlled",
          description: "Drive open state with open and onOpenChange.",
          preview: <ControlledDialog />,
          code: `const [open, setOpen] = React.useState(false);

<Button onClick={() => setOpen(true)}>Open dialog</Button>

<Dialog open={open} onOpenChange={setOpen}>
  <Dialog.Content>
    <Dialog.Header>
      <Dialog.Title>Controlled dialog</Dialog.Title>
      <Dialog.Description>
        This dialog is controlled via external state.
      </Dialog.Description>
    </Dialog.Header>
    <Dialog.Footer>
      <Button variant="outline" onClick={() => setOpen(false)}>
        Close
      </Button>
    </Dialog.Footer>
  </Dialog.Content>
</Dialog>`,
        },
        {
          title: "Hidden close",
          description: "hideClose removes the corner button.",
          preview: (
            <Dialog>
              <Dialog.Trigger asChild>
                <Button variant="outline">Close editor</Button>
              </Dialog.Trigger>
              <Dialog.Content hideClose className="max-w-sm">
                <Dialog.Header>
                  <Dialog.Title>Save changes?</Dialog.Title>
                  <Dialog.Description>
                    Your edits to the Q3 pricing page have not been saved.
                  </Dialog.Description>
                </Dialog.Header>
                <Dialog.Footer>
                  <Dialog.Close asChild>
                    <Button variant="outline">Discard</Button>
                  </Dialog.Close>
                  <Dialog.Close asChild>
                    <Button>Save changes</Button>
                  </Dialog.Close>
                </Dialog.Footer>
              </Dialog.Content>
            </Dialog>
          ),
          code: `<Dialog>
  <Dialog.Trigger asChild>
    <Button variant="outline">Close editor</Button>
  </Dialog.Trigger>
  <Dialog.Content hideClose className="max-w-sm">
    <Dialog.Header>
      <Dialog.Title>Save changes?</Dialog.Title>
      <Dialog.Description>
        Your edits to the Q3 pricing page have not been saved.
      </Dialog.Description>
    </Dialog.Header>
    <Dialog.Footer>
      <Dialog.Close asChild>
        <Button variant="outline">Discard</Button>
      </Dialog.Close>
      <Dialog.Close asChild>
        <Button>Save changes</Button>
      </Dialog.Close>
    </Dialog.Footer>
  </Dialog.Content>
</Dialog>`,
        },
        {
          title: "Share link",
          description: "A read-only field with a copy button.",
          preview: <ShareLinkDialog />,
          code: `const link = "https://app.acme.co/share/q3-roadmap";
const [copied, setCopied] = React.useState(false);

const copy = () => {
  navigator.clipboard?.writeText(link).catch(() => undefined);
  setCopied(true);
};

<Dialog onOpenChange={() => setCopied(false)}>
  <Dialog.Trigger asChild>
    <Button variant="outline" leftIcon={<Link2 />}>Share</Button>
  </Dialog.Trigger>
  <Dialog.Content>
    <Dialog.Header>
      <Dialog.Title>Share roadmap</Dialog.Title>
      <Dialog.Description>
        Anyone with this link can view the Q3 roadmap.
      </Dialog.Description>
    </Dialog.Header>
    <div className="flex gap-2">
      <Input readOnly value={link} aria-label="Share link" />
      <Button
        variant="outline"
        leftIcon={copied ? <Check /> : <Copy />}
        onPress={copy}
      >
        {copied ? "Copied" : "Copy"}
      </Button>
    </div>
    <Dialog.Footer>
      <Dialog.Close asChild>
        <Button>Done</Button>
      </Dialog.Close>
    </Dialog.Footer>
  </Dialog.Content>
</Dialog>`,
        },
        {
          title: "Form submit",
          description: "Close the dialog from the submit handler.",
          preview: <CreateProjectDialog />,
          code: `const [open, setOpen] = React.useState(false);
const [project, setProject] = React.useState<string | null>(null);

<Dialog open={open} onOpenChange={setOpen}>
  <Dialog.Trigger asChild>
    <Button leftIcon={<Plus />}>New project</Button>
  </Dialog.Trigger>
  <Dialog.Content>
    <form
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        setProject(String(data.get("name")));
        setOpen(false);
      }}
    >
      <Dialog.Header>
        <Dialog.Title>New project</Dialog.Title>
        <Dialog.Description>
          Projects group tasks, files and members.
        </Dialog.Description>
      </Dialog.Header>
      <div className="space-y-1.5">
        <Label htmlFor="project">Project name</Label>
        <Input id="project" name="name" required placeholder="Website redesign" />
      </div>
      <Dialog.Footer>
        <Dialog.Close asChild>
          <Button variant="outline">Cancel</Button>
        </Dialog.Close>
        <Button type="submit">Create project</Button>
      </Dialog.Footer>
    </form>
  </Dialog.Content>
</Dialog>

<p className="text-xs text-muted-foreground">
  {project ? \`Created \${project}\` : "No project created yet"}
</p>`,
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
          description: "Called when the dialog opens or closes.",
        },
        {
          name: "Dialog.Trigger",
          type: "DialogTriggerProps",
          description:
            "Opens the dialog. Use asChild to forward props to a Button.",
        },
        {
          name: "Dialog.Content",
          type: "DialogContentProps",
          description: "The dialog panel. Includes a close button by default.",
        },
        {
          name: "Dialog.Close",
          type: "DialogCloseProps",
          description:
            "Closes the dialog on click. Use asChild to wrap a Button.",
        },
      ]}
    />
  );
}

function ControlledDialog() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Open dialog
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <Dialog.Content>
          <Dialog.Header>
            <Dialog.Title>Controlled dialog</Dialog.Title>
            <Dialog.Description>
              This dialog is driven by external state via open and onOpenChange.
            </Dialog.Description>
          </Dialog.Header>
          <Dialog.Footer>
            <Button onClick={() => setOpen(false)}>Close</Button>
          </Dialog.Footer>
        </Dialog.Content>
      </Dialog>
    </>
  );
}

const SHARE_LINK = "https://app.acme.co/share/q3-roadmap";

function ShareLinkDialog() {
  const [copied, setCopied] = React.useState(false);

  const copy = () => {
    navigator.clipboard?.writeText(SHARE_LINK).catch(() => undefined);
    setCopied(true);
  };

  return (
    <Dialog onOpenChange={() => setCopied(false)}>
      <Dialog.Trigger asChild>
        <Button variant="outline" leftIcon={<Link2 />}>
          Share
        </Button>
      </Dialog.Trigger>
      <Dialog.Content>
        <Dialog.Header>
          <Dialog.Title>Share roadmap</Dialog.Title>
          <Dialog.Description>
            Anyone with this link can view the Q3 roadmap.
          </Dialog.Description>
        </Dialog.Header>
        <div className="flex gap-2">
          <Input readOnly value={SHARE_LINK} aria-label="Share link" />
          <Button
            variant="outline"
            leftIcon={copied ? <Check /> : <Copy />}
            onPress={copy}
          >
            {copied ? "Copied" : "Copy"}
          </Button>
        </div>
        <Dialog.Footer>
          <Dialog.Close asChild>
            <Button>Done</Button>
          </Dialog.Close>
        </Dialog.Footer>
      </Dialog.Content>
    </Dialog>
  );
}

function CreateProjectDialog() {
  const [open, setOpen] = React.useState(false);
  const [project, setProject] = React.useState<string | null>(null);

  return (
    <div className="flex flex-col items-center gap-3">
      <Dialog open={open} onOpenChange={setOpen}>
        <Dialog.Trigger asChild>
          <Button leftIcon={<Plus />}>New project</Button>
        </Dialog.Trigger>
        <Dialog.Content>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              const data = new FormData(event.currentTarget);
              setProject(String(data.get("name")));
              setOpen(false);
            }}
          >
            <Dialog.Header>
              <Dialog.Title>New project</Dialog.Title>
              <Dialog.Description>
                Projects group tasks, files and members.
              </Dialog.Description>
            </Dialog.Header>
            <div className="space-y-1.5">
              <Label htmlFor="dlg-project">Project name</Label>
              <Input
                id="dlg-project"
                name="name"
                required
                placeholder="Website redesign"
              />
            </div>
            <Dialog.Footer>
              <Dialog.Close asChild>
                <Button variant="outline">Cancel</Button>
              </Dialog.Close>
              <Button type="submit">Create project</Button>
            </Dialog.Footer>
          </form>
        </Dialog.Content>
      </Dialog>
      <p className="text-xs text-muted-foreground">
        {project ? `Created ${project}` : "No project created yet"}
      </p>
    </div>
  );
}
