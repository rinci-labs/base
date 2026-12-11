import { Badge, Button, Command } from "@rinci-labs/ui";
import {
  Calculator,
  Calendar,
  Check,
  CreditCard,
  Download,
  FileText,
  LayoutDashboard,
  Search,
  Settings,
  Smile,
  User,
} from "lucide-react";
import * as React from "react";
import { ComponentDoc } from "../../component-doc";

const STATUSES = ["Backlog", "In progress", "In review", "Done"];

export function CommandPage() {
  return (
    <ComponentDoc
      name="Command"
      description="Command palette with keyboard navigation, grouped results, and a dialog mode."
      examples={[
        {
          title: "Inline",
          description: "Command embedded in the page.",
          preview: (
            <Command className="w-full max-w-md rounded-2xl border shadow-md">
              <Command.Input placeholder="Search..." />
              <Command.List>
                <Command.Empty>No results found.</Command.Empty>
                <Command.Group heading="Navigation">
                  <Command.Item>
                    <LayoutDashboard />
                    Dashboard
                  </Command.Item>
                  <Command.Item>
                    <FileText />
                    Documents
                  </Command.Item>
                  <Command.Item>
                    <Calendar />
                    Calendar
                  </Command.Item>
                </Command.Group>
                <Command.Separator />
                <Command.Group heading="Settings">
                  <Command.Item>
                    <User />
                    Profile
                    <Command.Shortcut>⌘P</Command.Shortcut>
                  </Command.Item>
                  <Command.Item>
                    <CreditCard />
                    Billing
                    <Command.Shortcut>⌘B</Command.Shortcut>
                  </Command.Item>
                  <Command.Item>
                    <Settings />
                    Settings
                    <Command.Shortcut>⌘,</Command.Shortcut>
                  </Command.Item>
                </Command.Group>
              </Command.List>
            </Command>
          ),
          code: `<Command className="rounded-2xl border shadow-md">
  <Command.Input placeholder="Search..." />
  <Command.List>
    <Command.Empty>No results found.</Command.Empty>

    <Command.Group heading="Navigation">
      <Command.Item><LayoutDashboard />Dashboard</Command.Item>
      <Command.Item><FileText />Documents</Command.Item>
    </Command.Group>

    <Command.Separator />

    <Command.Group heading="Settings">
      <Command.Item>
        <Settings />Settings
        <Command.Shortcut>⌘,</Command.Shortcut>
      </Command.Item>
    </Command.Group>
  </Command.List>
</Command>`,
        },
        {
          title: "Dialog (⌘K)",
          description:
            "Command.Dialog opens as a palette. Press the button or ⌘K.",
          preview: <CommandPaletteDemo />,
          code: `const [open, setOpen] = React.useState(false);

// Open on ⌘K
React.useEffect(() => {
  const handler = (e: KeyboardEvent) => {
    if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      setOpen((o) => !o);
    }
  };
  document.addEventListener("keydown", handler);
  return () => document.removeEventListener("keydown", handler);
}, []);

<Button variant="outline" onClick={() => setOpen(true)}>
  <Search className="mr-2 h-4 w-4" />
  Search...
  <Command.Shortcut>⌘K</Command.Shortcut>
</Button>

<Command.Dialog open={open} onOpenChange={setOpen}>
  <Command.Input placeholder="Type a command or search..." />
  <Command.List>
    <Command.Empty>No results found.</Command.Empty>
    <Command.Group heading="Suggestions">
      <Command.Item onSelect={() => setOpen(false)}>
        <Calculator />Calculator
      </Command.Item>
    </Command.Group>
  </Command.List>
</Command.Dialog>`,
        },
        {
          title: "Disabled items",
          description: "disabled dims an item and blocks selection.",
          preview: (
            <Command className="w-full max-w-md rounded-2xl border shadow-md">
              <Command.Input placeholder="Search actions..." />
              <Command.List>
                <Command.Empty>No actions found.</Command.Empty>
                <Command.Group heading="Export">
                  <Command.Item>
                    <Download />
                    Export as CSV
                  </Command.Item>
                  <Command.Item disabled>
                    <FileText />
                    Export as PDF
                    <Badge variant="secondary" size="sm" className="ml-auto">
                      Pro
                    </Badge>
                  </Command.Item>
                  <Command.Item disabled>
                    <Calendar />
                    Schedule a weekly export
                    <Badge variant="secondary" size="sm" className="ml-auto">
                      Pro
                    </Badge>
                  </Command.Item>
                </Command.Group>
              </Command.List>
            </Command>
          ),
          code: `<Command className="rounded-2xl border shadow-md">
  <Command.Input placeholder="Search actions..." />
  <Command.List>
    <Command.Empty>No actions found.</Command.Empty>
    <Command.Group heading="Export">
      <Command.Item><Download />Export as CSV</Command.Item>
      <Command.Item disabled>
        <FileText />Export as PDF
        <Badge variant="secondary" size="sm" className="ml-auto">Pro</Badge>
      </Command.Item>
      <Command.Item disabled>
        <Calendar />Schedule a weekly export
        <Badge variant="secondary" size="sm" className="ml-auto">Pro</Badge>
      </Command.Item>
    </Command.Group>
  </Command.List>
</Command>`,
        },
        {
          title: "Controlled search",
          description: "The query is echoed in the empty message.",
          preview: <CommandSearchDemo />,
          code: `const [query, setQuery] = React.useState("zoe");

<Command className="rounded-2xl border shadow-md">
  <Command.Input
    value={query}
    onValueChange={setQuery}
    placeholder="Search people..."
  />
  <Command.List>
    <Command.Empty>
      No one matches{" "}
      <span className="font-medium text-foreground">{query}</span>
    </Command.Empty>
    <Command.Group heading="People">
      <Command.Item><User />Daniel Reyes</Command.Item>
      <Command.Item><User />Priya Nair</Command.Item>
      <Command.Item><User />Tom Becker</Command.Item>
    </Command.Group>
  </Command.List>
</Command>`,
        },
        {
          title: "Status picker",
          description: "onSelect stores the choice and a check marks it.",
          preview: <StatusPickerDemo />,
          code: `const statuses = ["Backlog", "In progress", "In review", "Done"];
const [status, setStatus] = React.useState("In progress");

<Command className="rounded-2xl border shadow-md">
  <Command.Input placeholder="Set status..." />
  <Command.List>
    <Command.Empty>No status found.</Command.Empty>
    <Command.Group heading="Status">
      {statuses.map((name) => (
        <Command.Item key={name} onSelect={() => setStatus(name)}>
          {name}
          {name === status && <Check className="ml-auto" />}
        </Command.Item>
      ))}
    </Command.Group>
  </Command.List>
</Command>`,
        },
      ]}
      props={[
        {
          name: "Command.Input › placeholder",
          type: "string",
          description: "Text shown when the input is empty.",
        },
        {
          name: "Command.Group › heading",
          type: "string",
          description: "Label above the group's items.",
        },
        {
          name: "Command.Item › onSelect",
          type: "() => void",
          description: "Called when the item is selected by click or Enter.",
        },
        {
          name: "Command.Item › disabled",
          type: "boolean",
          description: "Prevents selection and dims the item.",
        },
        {
          name: "Command.Shortcut",
          type: "ReactNode",
          description:
            "Right-aligned key hint. Visual only, so bind the shortcut yourself.",
        },
        {
          name: "Command.Dialog › open",
          type: "boolean",
          description: "Controlled open state.",
        },
        {
          name: "Command.Dialog › onOpenChange",
          type: "(open: boolean) => void",
          description: "Called when the dialog opens or closes.",
        },
      ]}
    />
  );
}

function CommandPaletteDemo() {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);

  return (
    <>
      <Button variant="outline" className="gap-2" onClick={() => setOpen(true)}>
        <Search className="h-4 w-4" />
        <span className="text-muted-foreground">Search...</span>
        <Command.Shortcut className="ml-4">⌘K</Command.Shortcut>
      </Button>

      <Command.Dialog open={open} onOpenChange={setOpen}>
        <Command.Input placeholder="Type a command or search..." />
        <Command.List>
          <Command.Empty>No results found.</Command.Empty>
          <Command.Group heading="Suggestions">
            <Command.Item onSelect={() => setOpen(false)}>
              <Calculator />
              Calculator
            </Command.Item>
            <Command.Item onSelect={() => setOpen(false)}>
              <Calendar />
              Calendar
            </Command.Item>
            <Command.Item onSelect={() => setOpen(false)}>
              <Smile />
              Search emoji
            </Command.Item>
          </Command.Group>
          <Command.Separator />
          <Command.Group heading="Settings">
            <Command.Item onSelect={() => setOpen(false)}>
              <User />
              Profile
              <Command.Shortcut>⌘P</Command.Shortcut>
            </Command.Item>
            <Command.Item onSelect={() => setOpen(false)}>
              <Settings />
              Settings
              <Command.Shortcut>⌘,</Command.Shortcut>
            </Command.Item>
          </Command.Group>
        </Command.List>
      </Command.Dialog>
    </>
  );
}

function CommandSearchDemo() {
  const [query, setQuery] = React.useState("zoe");
  return (
    <Command className="w-full max-w-md rounded-2xl border shadow-md">
      <Command.Input
        value={query}
        onValueChange={setQuery}
        placeholder="Search people..."
      />
      <Command.List>
        <Command.Empty>
          No one matches{" "}
          <span className="font-medium text-foreground">{query}</span>
        </Command.Empty>
        <Command.Group heading="People">
          <Command.Item>
            <User />
            Daniel Reyes
          </Command.Item>
          <Command.Item>
            <User />
            Priya Nair
          </Command.Item>
          <Command.Item>
            <User />
            Tom Becker
          </Command.Item>
        </Command.Group>
      </Command.List>
    </Command>
  );
}

function StatusPickerDemo() {
  const [status, setStatus] = React.useState("In progress");
  return (
    <Command className="w-full max-w-xs rounded-2xl border shadow-md">
      <Command.Input placeholder="Set status..." />
      <Command.List>
        <Command.Empty>No status found.</Command.Empty>
        <Command.Group heading="Status">
          {STATUSES.map((name) => (
            <Command.Item key={name} onSelect={() => setStatus(name)}>
              {name}
              {name === status && <Check className="ml-auto" />}
            </Command.Item>
          ))}
        </Command.Group>
      </Command.List>
    </Command>
  );
}
