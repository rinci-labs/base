import { Badge, Button, Tree } from "@rinci-labs/ui";
import {
  Archive,
  BookOpen,
  Code,
  File,
  FileText,
  Folder,
  Inbox,
} from "lucide-react";
import * as React from "react";
import { ComponentDoc } from "../../component-doc";

export function TreePage() {
  return (
    <ComponentDoc
      name="Tree"
      description="Expandable hierarchy with full keyboard support."
      examples={[
        {
          title: "File tree",
          description: "Rows indent by depth. Arrow keys move and expand.",
          preview: (
            <Tree
              aria-label="Project files"
              className="max-w-sm"
              defaultExpandedKeys={["src", "components"]}
              selectionMode="single"
            >
              <Tree.Item id="src" textValue="src">
                <Tree.ItemContent>
                  <Folder className="size-4 shrink-0 text-muted-foreground" />
                  <span>src</span>
                </Tree.ItemContent>

                <Tree.Item id="components" textValue="components">
                  <Tree.ItemContent>
                    <Folder className="size-4 shrink-0 text-muted-foreground" />
                    <span>components</span>
                  </Tree.ItemContent>

                  <Tree.Item id="button" textValue="button.tsx">
                    <Tree.ItemContent>
                      <File className="size-4 shrink-0 text-muted-foreground" />
                      <span>button.tsx</span>
                    </Tree.ItemContent>
                  </Tree.Item>

                  <Tree.Item id="tree" textValue="tree.tsx">
                    <Tree.ItemContent>
                      <File className="size-4 shrink-0 text-muted-foreground" />
                      <span>tree.tsx</span>
                    </Tree.ItemContent>
                  </Tree.Item>
                </Tree.Item>

                <Tree.Item id="index" textValue="index.ts">
                  <Tree.ItemContent>
                    <File className="size-4 shrink-0 text-muted-foreground" />
                    <span>index.ts</span>
                  </Tree.ItemContent>
                </Tree.Item>
              </Tree.Item>

              <Tree.Item id="readme" textValue="README.md">
                <Tree.ItemContent>
                  <File className="size-4 shrink-0 text-muted-foreground" />
                  <span>README.md</span>
                </Tree.ItemContent>
              </Tree.Item>
            </Tree>
          ),
          code: `<Tree
  aria-label="Project files"
  defaultExpandedKeys={["src", "components"]}
  selectionMode="single"
>
  <Tree.Item id="src" textValue="src">
    <Tree.ItemContent>
      <Folder className="size-4" />
      <span>src</span>
    </Tree.ItemContent>

    <Tree.Item id="index" textValue="index.ts">
      <Tree.ItemContent>
        <File className="size-4" />
        <span>index.ts</span>
      </Tree.ItemContent>
    </Tree.Item>
  </Tree.Item>
</Tree>`,
        },
        {
          title: "Controlled expansion",
          description: "Buttons set expandedKeys to open or close every group.",
          preview: <DocsNavTree />,
          code: `const [expanded, setExpanded] = React.useState<Set<string | number>>(
  new Set(["guides"]),
);

<Button size="sm" variant="outline" onPress={() => setExpanded(new Set(["guides", "api"]))}>
  Expand all
</Button>
<Button size="sm" variant="outline" onPress={() => setExpanded(new Set())}>
  Collapse all
</Button>

<Tree
  aria-label="Documentation"
  expandedKeys={expanded}
  onExpandedChange={setExpanded}
>
  <Tree.Item id="guides" textValue="Guides">
    <Tree.ItemContent>
      <BookOpen className="size-4 shrink-0 text-muted-foreground" />
      <span>Guides</span>
    </Tree.ItemContent>
    <Tree.Item id="installation" textValue="Installation">
      <Tree.ItemContent><span>Installation</span></Tree.ItemContent>
    </Tree.Item>
    <Tree.Item id="theming" textValue="Theming">
      <Tree.ItemContent><span>Theming</span></Tree.ItemContent>
    </Tree.Item>
  </Tree.Item>
  <Tree.Item id="api" textValue="API reference">
    <Tree.ItemContent>
      <Code className="size-4 shrink-0 text-muted-foreground" />
      <span>API reference</span>
    </Tree.ItemContent>
    <Tree.Item id="components" textValue="Components">
      <Tree.ItemContent><span>Components</span></Tree.ItemContent>
    </Tree.Item>
    <Tree.Item id="hooks" textValue="Hooks">
      <Tree.ItemContent><span>Hooks</span></Tree.ItemContent>
    </Tree.Item>
  </Tree.Item>
</Tree>`,
        },
        {
          title: "Multiple selection",
          description:
            "Controlled selection with a highlight on selected rows.",
          preview: <SyncFolderTree />,
          code: `const [selected, setSelected] = React.useState<Set<string | number>>(
  new Set(["invoices"]),
);

<Tree
  aria-label="Folders to sync"
  selectionMode="multiple"
  defaultExpandedKeys={["documents"]}
  selectedKeys={selected}
  onSelectionChange={(keys) => {
    if (keys !== "all") setSelected(new Set(keys));
  }}
>
  <Tree.Item id="documents" textValue="Documents">
    <Tree.ItemContent className="group-data-[selected]/row:bg-accent">
      <Folder className="size-4 shrink-0 text-muted-foreground" />
      <span>Documents</span>
    </Tree.ItemContent>
    <Tree.Item id="invoices" textValue="Invoices">
      <Tree.ItemContent className="group-data-[selected]/row:bg-accent">
        <Folder className="size-4 shrink-0 text-muted-foreground" />
        <span>Invoices</span>
      </Tree.ItemContent>
    </Tree.Item>
    <Tree.Item id="contracts" textValue="Contracts">
      <Tree.ItemContent className="group-data-[selected]/row:bg-accent">
        <Folder className="size-4 shrink-0 text-muted-foreground" />
        <span>Contracts</span>
      </Tree.ItemContent>
    </Tree.Item>
  </Tree.Item>
  <Tree.Item id="photos" textValue="Photos">
    <Tree.ItemContent className="group-data-[selected]/row:bg-accent">
      <Folder className="size-4 shrink-0 text-muted-foreground" />
      <span>Photos</span>
    </Tree.ItemContent>
  </Tree.Item>
</Tree>

<p>{selected.size} of 4 folders will sync</p>`,
        },
        {
          title: "Trailing counts",
          description: "ml-auto pushes a Badge or count to the row end.",
          preview: (
            <Tree
              aria-label="Mailboxes"
              className="max-w-xs"
              defaultExpandedKeys={["inbox"]}
            >
              <Tree.Item id="inbox" textValue="Inbox">
                <Tree.ItemContent>
                  <Inbox className="size-4 shrink-0 text-muted-foreground" />
                  <span>Inbox</span>
                  <Badge variant="secondary" size="sm" className="ml-auto">
                    12
                  </Badge>
                </Tree.ItemContent>
                <Tree.Item id="receipts" textValue="Receipts">
                  <Tree.ItemContent>
                    <span>Receipts</span>
                    <span className="ml-auto text-xs text-muted-foreground">
                      4
                    </span>
                  </Tree.ItemContent>
                </Tree.Item>
                <Tree.Item id="travel" textValue="Travel">
                  <Tree.ItemContent>
                    <span>Travel</span>
                    <span className="ml-auto text-xs text-muted-foreground">
                      8
                    </span>
                  </Tree.ItemContent>
                </Tree.Item>
              </Tree.Item>
              <Tree.Item id="drafts" textValue="Drafts">
                <Tree.ItemContent>
                  <FileText className="size-4 shrink-0 text-muted-foreground" />
                  <span>Drafts</span>
                  <span className="ml-auto text-xs text-muted-foreground">
                    2
                  </span>
                </Tree.ItemContent>
              </Tree.Item>
              <Tree.Item id="archive" textValue="Archive">
                <Tree.ItemContent>
                  <Archive className="size-4 shrink-0 text-muted-foreground" />
                  <span>Archive</span>
                </Tree.ItemContent>
              </Tree.Item>
            </Tree>
          ),
          code: `<Tree aria-label="Mailboxes" defaultExpandedKeys={["inbox"]}>
  <Tree.Item id="inbox" textValue="Inbox">
    <Tree.ItemContent>
      <Inbox className="size-4 shrink-0 text-muted-foreground" />
      <span>Inbox</span>
      <Badge variant="secondary" size="sm" className="ml-auto">12</Badge>
    </Tree.ItemContent>
    <Tree.Item id="receipts" textValue="Receipts">
      <Tree.ItemContent>
        <span>Receipts</span>
        <span className="ml-auto text-xs text-muted-foreground">4</span>
      </Tree.ItemContent>
    </Tree.Item>
    <Tree.Item id="travel" textValue="Travel">
      <Tree.ItemContent>
        <span>Travel</span>
        <span className="ml-auto text-xs text-muted-foreground">8</span>
      </Tree.ItemContent>
    </Tree.Item>
  </Tree.Item>
  <Tree.Item id="drafts" textValue="Drafts">
    <Tree.ItemContent>
      <FileText className="size-4 shrink-0 text-muted-foreground" />
      <span>Drafts</span>
      <span className="ml-auto text-xs text-muted-foreground">2</span>
    </Tree.ItemContent>
  </Tree.Item>
  <Tree.Item id="archive" textValue="Archive">
    <Tree.ItemContent>
      <Archive className="size-4 shrink-0 text-muted-foreground" />
      <span>Archive</span>
    </Tree.ItemContent>
  </Tree.Item>
</Tree>`,
        },
      ]}
      props={[
        {
          name: "aria-label",
          type: "string",
          required: true,
          description: "Names the tree for assistive technology.",
        },
        {
          name: "selectionMode",
          type: '"none" | "single" | "multiple"',
          default: '"none"',
          description: "Row selection behaviour.",
        },
        {
          name: "expandedKeys / defaultExpandedKeys",
          type: "Iterable<Key>",
          description: "Controlled and uncontrolled expansion.",
        },
        {
          name: "onExpandedChange",
          type: "(keys: Set<Key>) => void",
          description: "Fired when rows expand or collapse.",
        },
        {
          name: "Tree.Item id",
          type: "Key",
          required: true,
          description: "Stable row id for expansion and selection.",
        },
        {
          name: "Tree.Item textValue",
          type: "string",
          description: "Text used for type-ahead and announcements.",
        },
        {
          name: "Tree.ItemContent",
          type: "React.ReactNode",
          description: "Renders the expand chevron and indents by depth.",
        },
      ]}
    />
  );
}

function DocsNavTree() {
  const [expanded, setExpanded] = React.useState<Set<string | number>>(
    new Set(["guides"]),
  );
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <div className="flex gap-2">
        <Button
          size="sm"
          variant="outline"
          onPress={() => setExpanded(new Set(["guides", "api"]))}
        >
          Expand all
        </Button>
        <Button
          size="sm"
          variant="outline"
          onPress={() => setExpanded(new Set())}
        >
          Collapse all
        </Button>
      </div>
      <Tree
        aria-label="Documentation"
        expandedKeys={expanded}
        onExpandedChange={setExpanded}
      >
        <Tree.Item id="guides" textValue="Guides">
          <Tree.ItemContent>
            <BookOpen className="size-4 shrink-0 text-muted-foreground" />
            <span>Guides</span>
          </Tree.ItemContent>
          <Tree.Item id="installation" textValue="Installation">
            <Tree.ItemContent>
              <span>Installation</span>
            </Tree.ItemContent>
          </Tree.Item>
          <Tree.Item id="theming" textValue="Theming">
            <Tree.ItemContent>
              <span>Theming</span>
            </Tree.ItemContent>
          </Tree.Item>
        </Tree.Item>
        <Tree.Item id="api" textValue="API reference">
          <Tree.ItemContent>
            <Code className="size-4 shrink-0 text-muted-foreground" />
            <span>API reference</span>
          </Tree.ItemContent>
          <Tree.Item id="components" textValue="Components">
            <Tree.ItemContent>
              <span>Components</span>
            </Tree.ItemContent>
          </Tree.Item>
          <Tree.Item id="hooks" textValue="Hooks">
            <Tree.ItemContent>
              <span>Hooks</span>
            </Tree.ItemContent>
          </Tree.Item>
        </Tree.Item>
      </Tree>
    </div>
  );
}

const SELECTED_ROW = "group-data-[selected]/row:bg-accent";

function SyncFolderTree() {
  const [selected, setSelected] = React.useState<Set<string | number>>(
    new Set(["invoices"]),
  );
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <Tree
        aria-label="Folders to sync"
        selectionMode="multiple"
        defaultExpandedKeys={["documents"]}
        selectedKeys={selected}
        onSelectionChange={(keys) => {
          if (keys !== "all") setSelected(new Set(keys));
        }}
      >
        <Tree.Item id="documents" textValue="Documents">
          <Tree.ItemContent className={SELECTED_ROW}>
            <Folder className="size-4 shrink-0 text-muted-foreground" />
            <span>Documents</span>
          </Tree.ItemContent>
          <Tree.Item id="invoices" textValue="Invoices">
            <Tree.ItemContent className={SELECTED_ROW}>
              <Folder className="size-4 shrink-0 text-muted-foreground" />
              <span>Invoices</span>
            </Tree.ItemContent>
          </Tree.Item>
          <Tree.Item id="contracts" textValue="Contracts">
            <Tree.ItemContent className={SELECTED_ROW}>
              <Folder className="size-4 shrink-0 text-muted-foreground" />
              <span>Contracts</span>
            </Tree.ItemContent>
          </Tree.Item>
        </Tree.Item>
        <Tree.Item id="photos" textValue="Photos">
          <Tree.ItemContent className={SELECTED_ROW}>
            <Folder className="size-4 shrink-0 text-muted-foreground" />
            <span>Photos</span>
          </Tree.ItemContent>
        </Tree.Item>
      </Tree>
      <p className="text-xs text-muted-foreground">
        {selected.size} of 4 folders will sync
      </p>
    </div>
  );
}
