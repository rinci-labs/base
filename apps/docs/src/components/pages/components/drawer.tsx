import {
  Button,
  Checkbox,
  Drawer,
  Input,
  Label,
  Switch,
  Textarea,
} from "@rinci-labs/ui";
import { Copy, Share2, SlidersHorizontal, Star, Trash2 } from "lucide-react";
import { ComponentDoc } from "../../component-doc";

const RELEASES = [
  {
    version: "2.8.0",
    date: "2 December 2026",
    note: "Bulk export for invoices and a faster search index.",
  },
  {
    version: "2.7.2",
    date: "18 November 2026",
    note: "Fixed a time zone offset in scheduled reports.",
  },
  {
    version: "2.7.0",
    date: "4 November 2026",
    note: "Saved filters can now be shared with your team.",
  },
  {
    version: "2.6.1",
    date: "21 October 2026",
    note: "Keyboard shortcuts for the command menu and table navigation.",
  },
  {
    version: "2.6.0",
    date: "7 October 2026",
    note: "New audit log with per-member activity and CSV download.",
  },
  {
    version: "2.5.3",
    date: "23 September 2026",
    note: "Attachments up to 50 MB and inline previews for PDF files.",
  },
  {
    version: "2.5.0",
    date: "9 September 2026",
    note: "Two-factor sign-in with authenticator apps and backup codes.",
  },
  {
    version: "2.4.0",
    date: "26 August 2026",
    note: "Custom roles with fine-grained permissions for each project.",
  },
];

export function DrawerPage() {
  return (
    <ComponentDoc
      name="Drawer"
      description="Bottom sheet with drag-to-dismiss, snap points and scrollable content."
      examples={[
        {
          title: "Action sheet",
          description: "A list of actions in a bottom sheet.",
          preview: (
            <Drawer>
              <Drawer.Trigger asChild>
                <Button variant="outline">Open actions</Button>
              </Drawer.Trigger>
              <Drawer.Content>
                <Drawer.Header>
                  <Drawer.Title>Actions</Drawer.Title>
                  <Drawer.Description>
                    Choose an action to perform on this item.
                  </Drawer.Description>
                </Drawer.Header>
                <div className="space-y-1 py-2">
                  {[
                    { icon: Star, label: "Add to favourites" },
                    { icon: Share2, label: "Share" },
                    { icon: Copy, label: "Copy link" },
                  ].map(({ icon: Icon, label }) => (
                    <button
                      key={label}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm hover:bg-accent transition-colors text-left"
                    >
                      <Icon className="h-4 w-4 text-muted-foreground shrink-0" />
                      {label}
                    </button>
                  ))}
                  <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-destructive hover:bg-destructive/5 transition-colors text-left">
                    <Trash2 className="h-4 w-4 shrink-0" />
                    Delete
                  </button>
                </div>
                <Drawer.Footer>
                  <Drawer.Close asChild>
                    <Button variant="outline" className="w-full">
                      Cancel
                    </Button>
                  </Drawer.Close>
                </Drawer.Footer>
              </Drawer.Content>
            </Drawer>
          ),
          code: `<Drawer>
  <Drawer.Trigger asChild>
    <Button variant="outline">Open actions</Button>
  </Drawer.Trigger>
  <Drawer.Content>
    <Drawer.Header>
      <Drawer.Title>Actions</Drawer.Title>
      <Drawer.Description>Choose an action to perform.</Drawer.Description>
    </Drawer.Header>
    <div className="space-y-1 py-2">
      <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm hover:bg-accent">
        <Star className="h-4 w-4 text-muted-foreground" />
        Add to favourites
      </button>
      <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-destructive hover:bg-destructive/5">
        <Trash2 className="h-4 w-4" />
        Delete
      </button>
    </div>
    <Drawer.Footer>
      <Drawer.Close asChild>
        <Button variant="outline" className="w-full">Cancel</Button>
      </Drawer.Close>
    </Drawer.Footer>
  </Drawer.Content>
</Drawer>`,
        },
        {
          title: "Form drawer",
          description: "For inline edits and quick-add forms.",
          preview: (
            <Drawer>
              <Drawer.Trigger asChild>
                <Button>Quick add</Button>
              </Drawer.Trigger>
              <Drawer.Content>
                <Drawer.Header>
                  <Drawer.Title>Add item</Drawer.Title>
                  <Drawer.Description>
                    Fill in the details and save.
                  </Drawer.Description>
                </Drawer.Header>
                <div className="space-y-3 py-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="drw-name">Name</Label>
                    <Input id="drw-name" placeholder="Item name" />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="drw-desc">Description</Label>
                    <Textarea
                      id="drw-desc"
                      placeholder="Optional description…"
                      rows={3}
                    />
                  </div>
                </div>
                <Drawer.Footer>
                  <Button className="w-full">Add item</Button>
                  <Drawer.Close asChild>
                    <Button variant="outline" className="w-full">
                      Cancel
                    </Button>
                  </Drawer.Close>
                </Drawer.Footer>
              </Drawer.Content>
            </Drawer>
          ),
          code: `<Drawer>
  <Drawer.Trigger asChild>
    <Button>Quick add</Button>
  </Drawer.Trigger>
  <Drawer.Content>
    <Drawer.Header>
      <Drawer.Title>Add item</Drawer.Title>
      <Drawer.Description>Fill in the details and save.</Drawer.Description>
    </Drawer.Header>
    <div className="space-y-3 py-2">
      <div className="space-y-1.5">
        <Label htmlFor="name">Name</Label>
        <Input id="name" placeholder="Item name" />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="desc">Description</Label>
        <Textarea id="desc" placeholder="Optional description…" rows={3} />
      </div>
    </div>
    <Drawer.Footer>
      <Button className="w-full">Add item</Button>
      <Drawer.Close asChild>
        <Button variant="outline" className="w-full">Cancel</Button>
      </Drawer.Close>
    </Drawer.Footer>
  </Drawer.Content>
</Drawer>`,
        },
        {
          title: "Side panel",
          description: 'side="right" for filters and detail views.',
          preview: (
            <Drawer>
              <Drawer.Trigger asChild>
                <Button variant="outline" leftIcon={<SlidersHorizontal />}>
                  Filters
                </Button>
              </Drawer.Trigger>
              <Drawer.Content side="right">
                <Drawer.Header>
                  <Drawer.Title>Filter orders</Drawer.Title>
                  <Drawer.Description>
                    Narrow the list by payment status.
                  </Drawer.Description>
                </Drawer.Header>
                <Drawer.Body className="space-y-5">
                  <div className="flex flex-col gap-2.5">
                    <p className="text-sm font-medium text-foreground">
                      Status
                    </p>
                    <Checkbox defaultChecked>Paid</Checkbox>
                    <Checkbox defaultChecked>Pending</Checkbox>
                    <Checkbox>Refunded</Checkbox>
                  </div>
                  <Switch defaultChecked>Hide test orders</Switch>
                </Drawer.Body>
                <Drawer.Footer>
                  <Drawer.Close asChild>
                    <Button className="w-full">Show 42 orders</Button>
                  </Drawer.Close>
                  <Button variant="outline" className="w-full">
                    Reset filters
                  </Button>
                </Drawer.Footer>
              </Drawer.Content>
            </Drawer>
          ),
          code: `<Drawer>
  <Drawer.Trigger asChild>
    <Button variant="outline" leftIcon={<SlidersHorizontal />}>Filters</Button>
  </Drawer.Trigger>
  <Drawer.Content side="right">
    <Drawer.Header>
      <Drawer.Title>Filter orders</Drawer.Title>
      <Drawer.Description>Narrow the list by payment status.</Drawer.Description>
    </Drawer.Header>
    <Drawer.Body className="space-y-5">
      <div className="flex flex-col gap-2.5">
        <p className="text-sm font-medium text-foreground">Status</p>
        <Checkbox defaultChecked>Paid</Checkbox>
        <Checkbox defaultChecked>Pending</Checkbox>
        <Checkbox>Refunded</Checkbox>
      </div>
      <Switch defaultChecked>Hide test orders</Switch>
    </Drawer.Body>
    <Drawer.Footer>
      <Drawer.Close asChild>
        <Button className="w-full">Show 42 orders</Button>
      </Drawer.Close>
      <Button variant="outline" className="w-full">Reset filters</Button>
    </Drawer.Footer>
  </Drawer.Content>
</Drawer>`,
        },
        {
          title: "Scrollable body",
          description: "Drawer.Body scrolls while header and footer stay put.",
          preview: (
            <Drawer>
              <Drawer.Trigger asChild>
                <Button variant="outline">Release notes</Button>
              </Drawer.Trigger>
              <Drawer.Content>
                <Drawer.Header>
                  <Drawer.Title>Release notes</Drawer.Title>
                  <Drawer.Description>
                    Recent releases, newest first.
                  </Drawer.Description>
                </Drawer.Header>
                <Drawer.Body className="max-h-64 space-y-4">
                  {RELEASES.map((release) => (
                    <div key={release.version} className="space-y-1">
                      <p className="flex items-baseline gap-2 font-medium text-foreground">
                        {release.version}
                        <span className="text-xs font-normal text-muted-foreground">
                          {release.date}
                        </span>
                      </p>
                      <p>{release.note}</p>
                    </div>
                  ))}
                </Drawer.Body>
                <Drawer.Footer>
                  <Drawer.Close asChild>
                    <Button variant="outline" className="w-full">
                      Close
                    </Button>
                  </Drawer.Close>
                </Drawer.Footer>
              </Drawer.Content>
            </Drawer>
          ),
          code: `<Drawer>
  <Drawer.Trigger asChild>
    <Button variant="outline">Release notes</Button>
  </Drawer.Trigger>
  <Drawer.Content>
    <Drawer.Header>
      <Drawer.Title>Release notes</Drawer.Title>
      <Drawer.Description>Recent releases, newest first.</Drawer.Description>
    </Drawer.Header>
    <Drawer.Body className="max-h-64 space-y-4">
      {releases.map((release) => (
        <div key={release.version} className="space-y-1">
          <p className="flex items-baseline gap-2 font-medium text-foreground">
            {release.version}
            <span className="text-xs font-normal text-muted-foreground">
              {release.date}
            </span>
          </p>
          <p>{release.note}</p>
        </div>
      ))}
    </Drawer.Body>
    <Drawer.Footer>
      <Drawer.Close asChild>
        <Button variant="outline" className="w-full">Close</Button>
      </Drawer.Close>
    </Drawer.Footer>
  </Drawer.Content>
</Drawer>`,
        },
        {
          title: "Blocking sheet",
          description: "Ignores backdrop taps, drags and Escape.",
          preview: (
            <Drawer>
              <Drawer.Trigger asChild>
                <Button variant="outline">Review terms</Button>
              </Drawer.Trigger>
              <Drawer.Content
                isDismissable={false}
                isKeyboardDismissDisabled
                showHandle={false}
              >
                <Drawer.Header>
                  <Drawer.Title>Updated terms of service</Drawer.Title>
                  <Drawer.Description>
                    Accept the terms of 1 December 2026 to keep using your
                    workspace.
                  </Drawer.Description>
                </Drawer.Header>
                <Drawer.Footer>
                  <Drawer.Close asChild>
                    <Button className="w-full">Accept and continue</Button>
                  </Drawer.Close>
                  <Drawer.Close asChild>
                    <Button variant="outline" className="w-full">
                      Sign out
                    </Button>
                  </Drawer.Close>
                </Drawer.Footer>
              </Drawer.Content>
            </Drawer>
          ),
          code: `<Drawer>
  <Drawer.Trigger asChild>
    <Button variant="outline">Review terms</Button>
  </Drawer.Trigger>
  <Drawer.Content
    isDismissable={false}
    isKeyboardDismissDisabled
    showHandle={false}
  >
    <Drawer.Header>
      <Drawer.Title>Updated terms of service</Drawer.Title>
      <Drawer.Description>
        Accept the terms of 1 December 2026 to keep using your workspace.
      </Drawer.Description>
    </Drawer.Header>
    <Drawer.Footer>
      <Drawer.Close asChild>
        <Button className="w-full">Accept and continue</Button>
      </Drawer.Close>
      <Drawer.Close asChild>
        <Button variant="outline" className="w-full">Sign out</Button>
      </Drawer.Close>
    </Drawer.Footer>
  </Drawer.Content>
</Drawer>`,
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
          description: "Called when the drawer opens or closes.",
        },
        {
          name: "Drawer.Trigger",
          type: "Vaul DrawerTriggerProps",
          description: "The element that opens the drawer.",
        },
        {
          name: "Drawer.Content",
          type: "Vaul DrawerContentProps",
          description: "The sheet panel. Adds a drag handle at the top.",
        },
        {
          name: "Drawer.Header",
          type: "React.HTMLAttributes<HTMLDivElement>",
          description: "Contains Drawer.Title and Drawer.Description.",
        },
        {
          name: "Drawer.Footer",
          type: "React.HTMLAttributes<HTMLDivElement>",
          description: "Stacked action area at the bottom of the sheet.",
        },
        {
          name: "Drawer.Close",
          type: "Vaul DrawerCloseProps",
          description:
            "Closes the drawer on click. Use asChild to wrap a Button.",
        },
      ]}
    />
  );
}
