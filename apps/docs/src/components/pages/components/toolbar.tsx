import { Button, ToggleGroup, Toolbar, Tooltip } from "@rinci-labs/ui";
import { cn } from "@rinci-labs/utils";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Archive,
  Bold,
  Download,
  FolderInput,
  Italic,
  Redo2,
  Trash2,
  Underline,
  Undo2,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import * as React from "react";
import { ComponentDoc } from "../../component-doc";

export function ToolbarPage() {
  return (
    <ComponentDoc
      name="Toolbar"
      description="Container for grouped controls with arrow-key navigation."
      examples={[
        {
          title: "Default",
          description:
            "Arrow keys move between controls. Tab enters and leaves.",
          preview: (
            <Toolbar variant="bordered" aria-label="Text formatting">
              <ToggleGroup selectionMode="multiple" aria-label="Style">
                <ToggleGroup.Item id="bold" size="icon-sm" aria-label="Bold">
                  <Bold />
                </ToggleGroup.Item>
                <ToggleGroup.Item
                  id="italic"
                  size="icon-sm"
                  aria-label="Italic"
                >
                  <Italic />
                </ToggleGroup.Item>
                <ToggleGroup.Item
                  id="underline"
                  size="icon-sm"
                  aria-label="Underline"
                >
                  <Underline />
                </ToggleGroup.Item>
              </ToggleGroup>

              <Toolbar.Separator />

              <ToggleGroup
                selectionMode="single"
                defaultSelectedKeys={["left"]}
                disallowEmptySelection
                aria-label="Alignment"
              >
                <ToggleGroup.Item
                  id="left"
                  size="icon-sm"
                  aria-label="Align left"
                >
                  <AlignLeft />
                </ToggleGroup.Item>
                <ToggleGroup.Item
                  id="center"
                  size="icon-sm"
                  aria-label="Align center"
                >
                  <AlignCenter />
                </ToggleGroup.Item>
                <ToggleGroup.Item
                  id="right"
                  size="icon-sm"
                  aria-label="Align right"
                >
                  <AlignRight />
                </ToggleGroup.Item>
              </ToggleGroup>
            </Toolbar>
          ),
          code: `<Toolbar variant="bordered" aria-label="Text formatting">
  <ToggleGroup selectionMode="multiple" aria-label="Style">
    <ToggleGroup.Item id="bold" size="icon-sm" aria-label="Bold"><Bold /></ToggleGroup.Item>
  </ToggleGroup>
  <Toolbar.Separator />
  <ToggleGroup selectionMode="single" defaultSelectedKeys={["left"]} aria-label="Alignment">
    <ToggleGroup.Item id="left" size="icon-sm" aria-label="Align left"><AlignLeft /></ToggleGroup.Item>
  </ToggleGroup>
</Toolbar>`,
        },
        {
          title: "Floating",
          description: "A pill toolbar, for hovering over content.",
          preview: (
            <Toolbar variant="floating" aria-label="History">
              <Toolbar.Group aria-label="History actions">
                <Button variant="ghost" size="icon-sm" aria-label="Undo">
                  <Undo2 />
                </Button>
                <Button variant="ghost" size="icon-sm" aria-label="Redo">
                  <Redo2 />
                </Button>
              </Toolbar.Group>
            </Toolbar>
          ),
          code: `<Toolbar variant="floating" aria-label="History">
  <Toolbar.Group aria-label="History actions">
    <Button variant="ghost" size="icon-sm" aria-label="Undo"><Undo2 /></Button>
    <Button variant="ghost" size="icon-sm" aria-label="Redo"><Redo2 /></Button>
  </Toolbar.Group>
</Toolbar>`,
        },
        {
          title: "Vertical",
          preview: (
            <Toolbar
              variant="bordered"
              orientation="vertical"
              aria-label="Vertical tools"
            >
              <ToggleGroup
                orientation="vertical"
                selectionMode="multiple"
                aria-label="Style"
              >
                <ToggleGroup.Item id="bold" size="icon-sm" aria-label="Bold">
                  <Bold />
                </ToggleGroup.Item>
                <ToggleGroup.Item
                  id="italic"
                  size="icon-sm"
                  aria-label="Italic"
                >
                  <Italic />
                </ToggleGroup.Item>
              </ToggleGroup>
            </Toolbar>
          ),
          code: `<Toolbar orientation="vertical" variant="bordered">…</Toolbar>`,
        },
        {
          title: "Bulk actions",
          description:
            "Text, a separator and labelled buttons for a selection.",
          preview: (
            <Toolbar variant="bordered" aria-label="Bulk actions">
              <span className="px-2 text-sm text-muted-foreground">
                3 selected
              </span>
              <Toolbar.Separator />
              <Toolbar.Group aria-label="Selection actions">
                <Button variant="ghost" size="sm">
                  <Archive />
                  Archive
                </Button>
                <Button variant="ghost" size="sm">
                  <FolderInput />
                  Move
                </Button>
                <Button variant="ghost" size="sm" className="text-destructive">
                  <Trash2 />
                  Delete
                </Button>
              </Toolbar.Group>
            </Toolbar>
          ),
          code: `<Toolbar variant="bordered" aria-label="Bulk actions">
  <span className="px-2 text-sm text-muted-foreground">3 selected</span>
  <Toolbar.Separator />
  <Toolbar.Group aria-label="Selection actions">
    <Button variant="ghost" size="sm"><Archive />Archive</Button>
    <Button variant="ghost" size="sm"><FolderInput />Move</Button>
    <Button variant="ghost" size="sm" className="text-destructive"><Trash2 />Delete</Button>
  </Toolbar.Group>
</Toolbar>`,
        },
        {
          title: "With tooltips",
          description: "Wrap each icon button in a Tooltip.",
          preview: (
            <Toolbar variant="floating" aria-label="Image tools">
              <Tooltip>
                <Tooltip.Trigger asChild>
                  <Button variant="ghost" size="icon-sm" aria-label="Zoom out">
                    <ZoomOut />
                  </Button>
                </Tooltip.Trigger>
                <Tooltip.Content>Zoom out</Tooltip.Content>
              </Tooltip>
              <Tooltip>
                <Tooltip.Trigger asChild>
                  <Button variant="ghost" size="icon-sm" aria-label="Zoom in">
                    <ZoomIn />
                  </Button>
                </Tooltip.Trigger>
                <Tooltip.Content>Zoom in</Tooltip.Content>
              </Tooltip>
              <Toolbar.Separator />
              <Tooltip>
                <Tooltip.Trigger asChild>
                  <Button variant="ghost" size="icon-sm" aria-label="Download">
                    <Download />
                  </Button>
                </Tooltip.Trigger>
                <Tooltip.Content>Download original</Tooltip.Content>
              </Tooltip>
            </Toolbar>
          ),
          code: `<Toolbar variant="floating" aria-label="Image tools">
  <Tooltip>
    <Tooltip.Trigger asChild>
      <Button variant="ghost" size="icon-sm" aria-label="Zoom out"><ZoomOut /></Button>
    </Tooltip.Trigger>
    <Tooltip.Content>Zoom out</Tooltip.Content>
  </Tooltip>
  <Tooltip>
    <Tooltip.Trigger asChild>
      <Button variant="ghost" size="icon-sm" aria-label="Zoom in"><ZoomIn /></Button>
    </Tooltip.Trigger>
    <Tooltip.Content>Zoom in</Tooltip.Content>
  </Tooltip>
  <Toolbar.Separator />
  <Tooltip>
    <Tooltip.Trigger asChild>
      <Button variant="ghost" size="icon-sm" aria-label="Download"><Download /></Button>
    </Tooltip.Trigger>
    <Tooltip.Content>Download original</Tooltip.Content>
  </Tooltip>
</Toolbar>`,
        },
        {
          title: "Live formatting",
          description: "The plain variant with a controlled group.",
          preview: <FormattingToolbar />,
          code: `const [marks, setMarks] = React.useState<string[]>(["bold"]);

<Toolbar aria-label="Text style">
  <ToggleGroup
    selectionMode="multiple"
    selectedKeys={marks}
    onSelectionChange={(keys) => setMarks([...keys].map(String))}
    aria-label="Style"
  >
    <ToggleGroup.Item id="bold" size="icon-sm" aria-label="Bold"><Bold /></ToggleGroup.Item>
    <ToggleGroup.Item id="italic" size="icon-sm" aria-label="Italic"><Italic /></ToggleGroup.Item>
    <ToggleGroup.Item id="underline" size="icon-sm" aria-label="Underline"><Underline /></ToggleGroup.Item>
  </ToggleGroup>
</Toolbar>

<p
  className={cn(
    "rounded-md border border-border p-3 text-sm",
    marks.includes("bold") && "font-semibold",
    marks.includes("italic") && "italic",
    marks.includes("underline") && "underline",
  )}
>
  Quarterly review moved to Thursday at 10 AM.
</p>`,
          centered: false,
        },
      ]}
      props={[
        {
          name: "variant",
          type: '"plain" | "bordered" | "floating"',
          default: '"plain"',
          description: "Container style.",
        },
        {
          name: "orientation",
          type: '"horizontal" | "vertical"',
          default: '"horizontal"',
          description: "Layout direction and which arrow keys move focus.",
        },
        {
          name: "Toolbar.Group",
          type: "React.ReactNode",
          description: 'Groups related controls under one role="group".',
        },
        {
          name: "Toolbar.Separator",
          type: "orientation",
          default: '"vertical"',
          description: "Visual divider between groups.",
        },
      ]}
    />
  );
}

function FormattingToolbar() {
  const [marks, setMarks] = React.useState<string[]>(["bold"]);
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Toolbar aria-label="Text style">
        <ToggleGroup
          selectionMode="multiple"
          selectedKeys={marks}
          onSelectionChange={(keys) => setMarks([...keys].map(String))}
          aria-label="Style"
        >
          <ToggleGroup.Item id="bold" size="icon-sm" aria-label="Bold">
            <Bold />
          </ToggleGroup.Item>
          <ToggleGroup.Item id="italic" size="icon-sm" aria-label="Italic">
            <Italic />
          </ToggleGroup.Item>
          <ToggleGroup.Item
            id="underline"
            size="icon-sm"
            aria-label="Underline"
          >
            <Underline />
          </ToggleGroup.Item>
        </ToggleGroup>
      </Toolbar>
      <p
        className={cn(
          "rounded-md border border-border p-3 text-sm",
          marks.includes("bold") && "font-semibold",
          marks.includes("italic") && "italic",
          marks.includes("underline") && "underline",
        )}
      >
        Quarterly review moved to Thursday at 10 AM.
      </p>
    </div>
  );
}
