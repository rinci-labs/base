import { Button, Menubar } from "@rinci/ui";
import { Copy, Pencil, Redo2, Trash2, Undo2 } from "lucide-react";
import { ComponentDoc } from "../../component-doc";

export function MenubarPage() {
  return (
    <ComponentDoc
      name="Menubar"
      description="Application-style menu row. Each menu is a DropdownMenu."
      examples={[
        {
          title: "Default",
          description:
            "Left and right arrows move between menus. Enter or Space opens one.",
          preview: (
            <Menubar>
              <Menubar.Menu label="File">
                <Menubar.Item>
                  New file
                  <Menubar.Shortcut>⌘N</Menubar.Shortcut>
                </Menubar.Item>
                <Menubar.Item>
                  Open…
                  <Menubar.Shortcut>⌘O</Menubar.Shortcut>
                </Menubar.Item>
                <Menubar.Separator />
                <Menubar.Item>
                  Save
                  <Menubar.Shortcut>⌘S</Menubar.Shortcut>
                </Menubar.Item>
              </Menubar.Menu>

              <Menubar.Menu label="Edit">
                <Menubar.Item>
                  Undo
                  <Menubar.Shortcut>⌘Z</Menubar.Shortcut>
                </Menubar.Item>
                <Menubar.Item>
                  Redo
                  <Menubar.Shortcut>⇧⌘Z</Menubar.Shortcut>
                </Menubar.Item>
                <Menubar.Separator />
                <Menubar.Label>Clipboard</Menubar.Label>
                <Menubar.Item>Cut</Menubar.Item>
                <Menubar.Item>Copy</Menubar.Item>
                <Menubar.Item>Paste</Menubar.Item>
              </Menubar.Menu>

              <Menubar.Menu label="View">
                <Menubar.CheckboxItem>Show sidebar</Menubar.CheckboxItem>
                <Menubar.CheckboxItem>Show minimap</Menubar.CheckboxItem>
                <Menubar.Separator />
                <Menubar.Item>Zoom in</Menubar.Item>
                <Menubar.Item>Zoom out</Menubar.Item>
              </Menubar.Menu>
            </Menubar>
          ),
          code: `<Menubar>
  <Menubar.Menu label="File">
    <Menubar.Item>
      New file
      <Menubar.Shortcut>⌘N</Menubar.Shortcut>
    </Menubar.Item>
    <Menubar.Separator />
    <Menubar.Item>Save</Menubar.Item>
  </Menubar.Menu>

  <Menubar.Menu label="View">
    <Menubar.CheckboxItem>Show sidebar</Menubar.CheckboxItem>
  </Menubar.Menu>
</Menubar>`,
        },
        {
          title: "Plain",
          description: "No container border, for use inside a header.",
          preview: (
            <Menubar variant="plain">
              <Menubar.Menu label="Project">
                <Menubar.Item>Settings</Menubar.Item>
                <Menubar.Item>Members</Menubar.Item>
              </Menubar.Menu>
              <Menubar.Menu label="Help">
                <Menubar.Item>Documentation</Menubar.Item>
                <Menubar.Item>Keyboard shortcuts</Menubar.Item>
              </Menubar.Menu>
            </Menubar>
          ),
          code: `<Menubar variant="plain">…</Menubar>`,
        },
        {
          title: "Submenu",
          description: "Nest a second level with SubTrigger and SubContent.",
          preview: (
            <Menubar>
              <Menubar.Menu label="File">
                <Menubar.Item>
                  New document
                  <Menubar.Shortcut>⌘N</Menubar.Shortcut>
                </Menubar.Item>
                <Menubar.SubTrigger>
                  <Menubar.Item>Export as</Menubar.Item>
                  <Menubar.SubContent className="w-40">
                    <Menubar.Item>PDF</Menubar.Item>
                    <Menubar.Item>Markdown</Menubar.Item>
                    <Menubar.Item>HTML</Menubar.Item>
                  </Menubar.SubContent>
                </Menubar.SubTrigger>
                <Menubar.Separator />
                <Menubar.Item>
                  Print…
                  <Menubar.Shortcut>⌘P</Menubar.Shortcut>
                </Menubar.Item>
              </Menubar.Menu>

              <Menubar.Menu label="Insert">
                <Menubar.Item>Image</Menubar.Item>
                <Menubar.Item>Table</Menubar.Item>
                <Menubar.Item>Code block</Menubar.Item>
              </Menubar.Menu>
            </Menubar>
          ),
          code: `<Menubar>
  <Menubar.Menu label="File">
    <Menubar.Item>
      New document
      <Menubar.Shortcut>⌘N</Menubar.Shortcut>
    </Menubar.Item>
    <Menubar.SubTrigger>
      <Menubar.Item>Export as</Menubar.Item>
      <Menubar.SubContent className="w-40">
        <Menubar.Item>PDF</Menubar.Item>
        <Menubar.Item>Markdown</Menubar.Item>
        <Menubar.Item>HTML</Menubar.Item>
      </Menubar.SubContent>
    </Menubar.SubTrigger>
    <Menubar.Separator />
    <Menubar.Item>
      Print…
      <Menubar.Shortcut>⌘P</Menubar.Shortcut>
    </Menubar.Item>
  </Menubar.Menu>

  <Menubar.Menu label="Insert">
    <Menubar.Item>Image</Menubar.Item>
    <Menubar.Item>Table</Menubar.Item>
    <Menubar.Item>Code block</Menubar.Item>
  </Menubar.Menu>
</Menubar>`,
        },
        {
          title: "Item states",
          description: "Icons, disabled items and a destructive action.",
          preview: (
            <Menubar>
              <Menubar.Menu label="Edit">
                <Menubar.Item>
                  <Undo2 className="h-4 w-4" />
                  Undo
                  <Menubar.Shortcut>⌘Z</Menubar.Shortcut>
                </Menubar.Item>
                <Menubar.Item disabled>
                  <Redo2 className="h-4 w-4" />
                  Redo
                  <Menubar.Shortcut>⇧⌘Z</Menubar.Shortcut>
                </Menubar.Item>
              </Menubar.Menu>

              <Menubar.Menu label="Document">
                <Menubar.Item>
                  <Pencil className="h-4 w-4" />
                  Rename
                </Menubar.Item>
                <Menubar.Item>
                  <Copy className="h-4 w-4" />
                  Duplicate
                </Menubar.Item>
                <Menubar.Separator />
                <Menubar.Item destructive>
                  <Trash2 className="h-4 w-4" />
                  Move to trash
                </Menubar.Item>
              </Menubar.Menu>
            </Menubar>
          ),
          code: `<Menubar>
  <Menubar.Menu label="Edit">
    <Menubar.Item>
      <Undo2 className="h-4 w-4" />
      Undo
      <Menubar.Shortcut>⌘Z</Menubar.Shortcut>
    </Menubar.Item>
    <Menubar.Item disabled>
      <Redo2 className="h-4 w-4" />
      Redo
      <Menubar.Shortcut>⇧⌘Z</Menubar.Shortcut>
    </Menubar.Item>
  </Menubar.Menu>

  <Menubar.Menu label="Document">
    <Menubar.Item>
      <Pencil className="h-4 w-4" />
      Rename
    </Menubar.Item>
    <Menubar.Item>
      <Copy className="h-4 w-4" />
      Duplicate
    </Menubar.Item>
    <Menubar.Separator />
    <Menubar.Item destructive>
      <Trash2 className="h-4 w-4" />
      Move to trash
    </Menubar.Item>
  </Menubar.Menu>
</Menubar>`,
        },
        {
          title: "App header",
          description:
            "The plain variant between a product name and an action.",
          preview: (
            <header className="flex w-full max-w-xl flex-wrap items-center gap-x-3 gap-y-2 rounded-lg border border-border bg-card px-3 py-2">
              <span className="text-sm font-semibold">Acme Billing</span>
              <Menubar variant="plain">
                <Menubar.Menu label="Invoices">
                  <Menubar.Item>All invoices</Menubar.Item>
                  <Menubar.Item>Drafts</Menubar.Item>
                  <Menubar.Item>Recurring</Menubar.Item>
                </Menubar.Menu>
                <Menubar.Menu label="Customers">
                  <Menubar.Item>Directory</Menubar.Item>
                  <Menubar.Item>Import from CSV</Menubar.Item>
                </Menubar.Menu>
                <Menubar.Menu label="Reports">
                  <Menubar.Item>Revenue</Menubar.Item>
                  <Menubar.Item>Tax summary</Menubar.Item>
                </Menubar.Menu>
              </Menubar>
              <Button size="sm" className="ml-auto">
                New invoice
              </Button>
            </header>
          ),
          code: `<header className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-lg border border-border bg-card px-3 py-2">
  <span className="text-sm font-semibold">Acme Billing</span>
  <Menubar variant="plain">
    <Menubar.Menu label="Invoices">
      <Menubar.Item>All invoices</Menubar.Item>
      <Menubar.Item>Drafts</Menubar.Item>
      <Menubar.Item>Recurring</Menubar.Item>
    </Menubar.Menu>
    <Menubar.Menu label="Customers">
      <Menubar.Item>Directory</Menubar.Item>
      <Menubar.Item>Import from CSV</Menubar.Item>
    </Menubar.Menu>
    <Menubar.Menu label="Reports">
      <Menubar.Item>Revenue</Menubar.Item>
      <Menubar.Item>Tax summary</Menubar.Item>
    </Menubar.Menu>
  </Menubar>
  <Button size="sm" className="ml-auto">New invoice</Button>
</header>`,
        },
      ]}
      props={[
        {
          name: "variant",
          type: '"plain" | "bordered"',
          default: '"bordered"',
          description: "Container chrome.",
        },
        {
          name: "Menubar.Menu label",
          type: "React.ReactNode",
          required: true,
          description: "Top-level trigger label.",
        },
        {
          name: "Menubar.Menu disabled",
          type: "boolean",
          default: "false",
          description: "Disable a single menu.",
        },
        {
          name: "Menubar.Item / CheckboxItem / RadioItem",
          type: "React.ReactNode",
          description: "Re-exported DropdownMenu items, unchanged.",
        },
        {
          name: "Menubar.Label / Separator / Shortcut",
          type: "React.ReactNode",
          description: "Section label, divider and shortcut hint.",
        },
        {
          name: "Menubar.Sub / SubTrigger / SubContent",
          type: "React.ReactNode",
          description: "Nested submenus.",
        },
      ]}
    />
  );
}
