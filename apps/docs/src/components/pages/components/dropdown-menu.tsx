import { Button, DropdownMenu } from "@rinci-labs/ui";
import {
  Archive,
  ArrowUpDown,
  Bell,
  ChevronDown,
  Copy,
  CreditCard,
  Ellipsis,
  FileText,
  FolderPlus,
  Link2,
  LogOut,
  Pencil,
  Plus,
  Settings,
  Trash2,
  Upload,
  User,
  UserPlus,
  Users,
} from "lucide-react";
import { useState } from "react";
import { ComponentDoc } from "../../component-doc";

export function DropdownMenuPage() {
  return (
    <ComponentDoc
      name="Dropdown Menu"
      description="Floating menu with items, labels, groups, separators and keyboard shortcuts."
      examples={[
        {
          title: "Account menu",
          description: "A profile menu with keyboard shortcuts.",
          preview: (
            <DropdownMenu>
              <DropdownMenu.Trigger asChild>
                <Button variant="outline">
                  <User className="h-4 w-4" />
                  My account
                  <ChevronDown className="h-4 w-4 opacity-50" />
                </Button>
              </DropdownMenu.Trigger>
              <DropdownMenu.Content align="start" className="w-52">
                <DropdownMenu.Label>My Account</DropdownMenu.Label>
                <DropdownMenu.Separator />
                <DropdownMenu.Group>
                  <DropdownMenu.Item>
                    <User className="h-4 w-4" />
                    Profile
                    <DropdownMenu.Shortcut>⌘P</DropdownMenu.Shortcut>
                  </DropdownMenu.Item>
                  <DropdownMenu.Item>
                    <CreditCard className="h-4 w-4" />
                    Billing
                    <DropdownMenu.Shortcut>⌘B</DropdownMenu.Shortcut>
                  </DropdownMenu.Item>
                  <DropdownMenu.Item>
                    <Bell className="h-4 w-4" />
                    Notifications
                  </DropdownMenu.Item>
                  <DropdownMenu.Item>
                    <Settings className="h-4 w-4" />
                    Settings
                    <DropdownMenu.Shortcut>⌘,</DropdownMenu.Shortcut>
                  </DropdownMenu.Item>
                </DropdownMenu.Group>
                <DropdownMenu.Separator />
                <DropdownMenu.Item destructive>
                  <LogOut className="h-4 w-4" />
                  Sign out
                  <DropdownMenu.Shortcut>⌘Q</DropdownMenu.Shortcut>
                </DropdownMenu.Item>
              </DropdownMenu.Content>
            </DropdownMenu>
          ),
          code: `<DropdownMenu>
  <DropdownMenu.Trigger asChild>
    <Button variant="outline">
      <User className="h-4 w-4" />
      My account
      <ChevronDown className="h-4 w-4 opacity-50" />
    </Button>
  </DropdownMenu.Trigger>
  <DropdownMenu.Content align="start" className="w-52">
    <DropdownMenu.Label>My Account</DropdownMenu.Label>
    <DropdownMenu.Separator />
    <DropdownMenu.Group>
      <DropdownMenu.Item>
        <User className="h-4 w-4" />
        Profile
        <DropdownMenu.Shortcut>⌘P</DropdownMenu.Shortcut>
      </DropdownMenu.Item>
      <DropdownMenu.Item>
        <Settings className="h-4 w-4" />
        Settings
        <DropdownMenu.Shortcut>⌘,</DropdownMenu.Shortcut>
      </DropdownMenu.Item>
    </DropdownMenu.Group>
    <DropdownMenu.Separator />
    <DropdownMenu.Item destructive>
      <LogOut className="h-4 w-4" />
      Sign out
    </DropdownMenu.Item>
  </DropdownMenu.Content>
</DropdownMenu>`,
        },
        {
          title: "Team switcher",
          description: "Grouped items for switching workspaces.",
          preview: (
            <DropdownMenu>
              <DropdownMenu.Trigger asChild>
                <Button variant="outline" size="sm">
                  <Users className="h-4 w-4" />
                  Acme Corp
                  <ChevronDown className="h-4 w-4 opacity-50" />
                </Button>
              </DropdownMenu.Trigger>
              <DropdownMenu.Content className="w-48">
                <DropdownMenu.Label>Workspaces</DropdownMenu.Label>
                <DropdownMenu.Separator />
                {["Acme Corp", "Startup Inc", "Freelance"].map((team) => (
                  <DropdownMenu.Item key={team}>
                    <span className="flex h-5 w-5 items-center justify-center rounded bg-foreground/10 text-[10px] font-bold shrink-0">
                      {team[0]}
                    </span>
                    {team}
                  </DropdownMenu.Item>
                ))}
                <DropdownMenu.Separator />
                <DropdownMenu.Item>
                  <UserPlus className="h-4 w-4" />
                  Create workspace
                </DropdownMenu.Item>
              </DropdownMenu.Content>
            </DropdownMenu>
          ),
          code: `<DropdownMenu>
  <DropdownMenu.Trigger asChild>
    <Button variant="outline" size="sm">
      <Users className="h-4 w-4" />
      Acme Corp
      <ChevronDown className="h-4 w-4 opacity-50" />
    </Button>
  </DropdownMenu.Trigger>
  <DropdownMenu.Content className="w-48">
    <DropdownMenu.Label>Workspaces</DropdownMenu.Label>
    <DropdownMenu.Separator />
    <DropdownMenu.Item>Acme Corp</DropdownMenu.Item>
    <DropdownMenu.Item>Startup Inc</DropdownMenu.Item>
    <DropdownMenu.Separator />
    <DropdownMenu.Item>
      <UserPlus className="h-4 w-4" />
      Create workspace
    </DropdownMenu.Item>
  </DropdownMenu.Content>
</DropdownMenu>`,
        },
        {
          title: "Disabled item",
          description:
            "Disabled items show at 50% opacity and skip keyboard navigation.",
          preview: (
            <DropdownMenu>
              <DropdownMenu.Trigger asChild>
                <Button variant="outline" size="sm">
                  More options
                  <ChevronDown className="h-4 w-4 opacity-50" />
                </Button>
              </DropdownMenu.Trigger>
              <DropdownMenu.Content className="w-48">
                <DropdownMenu.Item>Edit</DropdownMenu.Item>
                <DropdownMenu.Item>Duplicate</DropdownMenu.Item>
                <DropdownMenu.Item disabled>
                  Export (unavailable)
                </DropdownMenu.Item>
                <DropdownMenu.Separator />
                <DropdownMenu.Item destructive>
                  <Trash2 className="h-4 w-4" />
                  Delete
                </DropdownMenu.Item>
              </DropdownMenu.Content>
            </DropdownMenu>
          ),
          code: `<DropdownMenu.Item>Edit</DropdownMenu.Item>
<DropdownMenu.Item>Duplicate</DropdownMenu.Item>
<DropdownMenu.Item disabled>Export (unavailable)</DropdownMenu.Item>
<DropdownMenu.Separator />
<DropdownMenu.Item destructive>
  <Trash2 className="h-4 w-4" />
  Delete
</DropdownMenu.Item>`,
        },
        {
          title: "Submenu",
          description: "Nested actions in a submenu.",
          preview: (
            <DropdownMenu>
              <DropdownMenu.Trigger asChild>
                <Button variant="outline" size="sm">
                  Actions
                  <ChevronDown className="h-4 w-4 opacity-50" />
                </Button>
              </DropdownMenu.Trigger>
              <DropdownMenu.Content className="w-48">
                <DropdownMenu.Item>Open</DropdownMenu.Item>
                <DropdownMenu.Item>Rename...</DropdownMenu.Item>
                <DropdownMenu.SubTrigger>
                  <DropdownMenu.Item>Share</DropdownMenu.Item>
                  <DropdownMenu.Content className="w-44">
                    <DropdownMenu.Item>Email</DropdownMenu.Item>
                    <DropdownMenu.Item>SMS</DropdownMenu.Item>
                    <DropdownMenu.Item>Instagram</DropdownMenu.Item>
                  </DropdownMenu.Content>
                </DropdownMenu.SubTrigger>
                <DropdownMenu.Separator />
                <DropdownMenu.Item destructive>
                  <Trash2 className="h-4 w-4" />
                  Delete
                </DropdownMenu.Item>
              </DropdownMenu.Content>
            </DropdownMenu>
          ),
          code: `<DropdownMenu>
  <DropdownMenu.Trigger asChild>
    <Button variant="outline" size="sm">Actions</Button>
  </DropdownMenu.Trigger>
  <DropdownMenu.Content className="w-48">
    <DropdownMenu.Item>Open</DropdownMenu.Item>
    <DropdownMenu.SubTrigger>
      <DropdownMenu.Item>Share</DropdownMenu.Item>
      <DropdownMenu.Content className="w-44">
        <DropdownMenu.Item>Email</DropdownMenu.Item>
        <DropdownMenu.Item>SMS</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.SubTrigger>
  </DropdownMenu.Content>
</DropdownMenu>`,
        },
        {
          title: "Row actions",
          description: "An icon trigger at the end of a list row.",
          preview: (
            <div className="flex w-full max-w-sm items-center gap-3 rounded-lg border border-border px-3 py-2.5">
              <FileText className="h-4 w-4 shrink-0 text-muted-foreground" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">
                  Q3 revenue report.pdf
                </p>
                <p className="text-xs text-muted-foreground">
                  Edited 2 hours ago
                </p>
              </div>
              <DropdownMenu>
                <DropdownMenu.Trigger asChild>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label="File actions"
                  >
                    <Ellipsis />
                  </Button>
                </DropdownMenu.Trigger>
                <DropdownMenu.Content align="end" className="w-44">
                  <DropdownMenu.Item>
                    <Pencil className="h-4 w-4" />
                    Rename
                  </DropdownMenu.Item>
                  <DropdownMenu.Item>
                    <Copy className="h-4 w-4" />
                    Duplicate
                  </DropdownMenu.Item>
                  <DropdownMenu.Item>
                    <Archive className="h-4 w-4" />
                    Archive
                  </DropdownMenu.Item>
                  <DropdownMenu.Separator />
                  <DropdownMenu.Item destructive>
                    <Trash2 className="h-4 w-4" />
                    Delete
                  </DropdownMenu.Item>
                </DropdownMenu.Content>
              </DropdownMenu>
            </div>
          ),
          code: `<div className="flex items-center gap-3 rounded-lg border border-border px-3 py-2.5">
  <FileText className="h-4 w-4 shrink-0 text-muted-foreground" />
  <div className="min-w-0 flex-1">
    <p className="truncate text-sm font-medium">Q3 revenue report.pdf</p>
    <p className="text-xs text-muted-foreground">Edited 2 hours ago</p>
  </div>
  <DropdownMenu>
    <DropdownMenu.Trigger asChild>
      <Button variant="ghost" size="icon-sm" aria-label="File actions">
        <Ellipsis />
      </Button>
    </DropdownMenu.Trigger>
    <DropdownMenu.Content align="end" className="w-44">
      <DropdownMenu.Item>
        <Pencil className="h-4 w-4" />
        Rename
      </DropdownMenu.Item>
      <DropdownMenu.Item>
        <Copy className="h-4 w-4" />
        Duplicate
      </DropdownMenu.Item>
      <DropdownMenu.Item>
        <Archive className="h-4 w-4" />
        Archive
      </DropdownMenu.Item>
      <DropdownMenu.Separator />
      <DropdownMenu.Item destructive>
        <Trash2 className="h-4 w-4" />
        Delete
      </DropdownMenu.Item>
    </DropdownMenu.Content>
  </DropdownMenu>
</div>`,
        },
        {
          title: "Titled groups",
          description: "Group takes a title for its section heading.",
          preview: (
            <DropdownMenu>
              <DropdownMenu.Trigger asChild>
                <Button size="sm">
                  <Plus className="h-4 w-4" />
                  New
                  <ChevronDown className="h-4 w-4 opacity-50" />
                </Button>
              </DropdownMenu.Trigger>
              <DropdownMenu.Content align="start" className="w-48">
                <DropdownMenu.Group title="Create">
                  <DropdownMenu.Item>
                    <FileText className="h-4 w-4" />
                    Document
                  </DropdownMenu.Item>
                  <DropdownMenu.Item>
                    <FolderPlus className="h-4 w-4" />
                    Folder
                  </DropdownMenu.Item>
                </DropdownMenu.Group>
                <DropdownMenu.Separator />
                <DropdownMenu.Group title="Import">
                  <DropdownMenu.Item>
                    <Upload className="h-4 w-4" />
                    Upload file
                  </DropdownMenu.Item>
                  <DropdownMenu.Item>
                    <Link2 className="h-4 w-4" />
                    From a link
                  </DropdownMenu.Item>
                </DropdownMenu.Group>
              </DropdownMenu.Content>
            </DropdownMenu>
          ),
          code: `<DropdownMenu>
  <DropdownMenu.Trigger asChild>
    <Button size="sm">
      <Plus className="h-4 w-4" />
      New
      <ChevronDown className="h-4 w-4 opacity-50" />
    </Button>
  </DropdownMenu.Trigger>
  <DropdownMenu.Content align="start" className="w-48">
    <DropdownMenu.Group title="Create">
      <DropdownMenu.Item>
        <FileText className="h-4 w-4" />
        Document
      </DropdownMenu.Item>
      <DropdownMenu.Item>
        <FolderPlus className="h-4 w-4" />
        Folder
      </DropdownMenu.Item>
    </DropdownMenu.Group>
    <DropdownMenu.Separator />
    <DropdownMenu.Group title="Import">
      <DropdownMenu.Item>
        <Upload className="h-4 w-4" />
        Upload file
      </DropdownMenu.Item>
      <DropdownMenu.Item>
        <Link2 className="h-4 w-4" />
        From a link
      </DropdownMenu.Item>
    </DropdownMenu.Group>
  </DropdownMenu.Content>
</DropdownMenu>`,
        },
        {
          title: "Single selection",
          description: "menuProps turns items into a checked choice.",
          preview: <SortMenu />,
          code: `const SORT_OPTIONS = [
  { id: "updated", label: "Last updated" },
  { id: "created", label: "Date created" },
  { id: "name", label: "Name" },
];

const [sort, setSort] = useState("updated");
const current = SORT_OPTIONS.find((option) => option.id === sort);

<DropdownMenu>
  <DropdownMenu.Trigger asChild>
    <Button variant="outline" size="sm">
      <ArrowUpDown className="h-4 w-4" />
      Sort: {current?.label}
      <ChevronDown className="h-4 w-4 opacity-50" />
    </Button>
  </DropdownMenu.Trigger>
  <DropdownMenu.Content
    align="start"
    className="w-48"
    menuProps={{
      selectionMode: "single",
      disallowEmptySelection: true,
      selectedKeys: [sort],
      onSelectionChange: (keys) => {
        if (keys === "all") return;
        const [next] = keys;
        if (next !== undefined) setSort(String(next));
      },
    }}
  >
    {SORT_OPTIONS.map((option) => (
      <DropdownMenu.Item key={option.id} id={option.id}>
        {option.label}
      </DropdownMenu.Item>
    ))}
  </DropdownMenu.Content>
</DropdownMenu>`,
        },
      ]}
      props={[
        {
          name: "DropdownMenu.Content align",
          type: '"start" | "center" | "end"',
          default: '"center"',
          description: "Horizontal alignment relative to the trigger.",
        },
        {
          name: "DropdownMenu.Content side",
          type: '"top" | "right" | "bottom" | "left"',
          default: '"bottom"',
          description: "Preferred side for the menu to open.",
        },
        {
          name: "DropdownMenu.Item destructive",
          type: "boolean",
          default: "false",
          description: "Renders the item in destructive (red) color.",
        },
        {
          name: "DropdownMenu.Item disabled",
          type: "boolean",
          default: "false",
          description:
            "Prevents selection. Shown at 50% opacity and skipped by keyboard navigation.",
        },
        {
          name: "DropdownMenu.Shortcut",
          type: "React.HTMLAttributes<HTMLSpanElement>",
          description: "Shortcut hint aligned to the right of the item.",
        },
      ]}
    />
  );
}

const SORT_OPTIONS = [
  { id: "updated", label: "Last updated" },
  { id: "created", label: "Date created" },
  { id: "name", label: "Name" },
];

function SortMenu() {
  const [sort, setSort] = useState("updated");
  const current = SORT_OPTIONS.find((option) => option.id === sort);

  return (
    <DropdownMenu>
      <DropdownMenu.Trigger asChild>
        <Button variant="outline" size="sm">
          <ArrowUpDown className="h-4 w-4" />
          Sort: {current?.label}
          <ChevronDown className="h-4 w-4 opacity-50" />
        </Button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content
        align="start"
        className="w-48"
        menuProps={{
          selectionMode: "single",
          disallowEmptySelection: true,
          selectedKeys: [sort],
          onSelectionChange: (keys) => {
            if (keys === "all") return;
            const [next] = keys;
            if (next !== undefined) setSort(String(next));
          },
        }}
      >
        {SORT_OPTIONS.map((option) => (
          <DropdownMenu.Item key={option.id} id={option.id}>
            {option.label}
          </DropdownMenu.Item>
        ))}
      </DropdownMenu.Content>
    </DropdownMenu>
  );
}
