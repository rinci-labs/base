import { Resizable } from "@rinci-labs/ui";
import { FileText, Folder } from "lucide-react";
import * as React from "react";
import { ComponentDoc } from "../../component-doc";

function PanelBody({ label }: { label: string }) {
  return (
    <div className="flex h-full items-center justify-center p-6 text-sm font-medium text-muted-foreground">
      {label}
    </div>
  );
}

const folders = ["Contracts", "Invoices", "Receipts", "Tax returns"];
const files = [
  { name: "Lease agreement 2026.pdf", size: "1.2 MB" },
  { name: "Supplier terms.docx", size: "84 KB" },
  { name: "NDA, Harbor Studio.pdf", size: "310 KB" },
  { name: "Insurance policy.pdf", size: "2.4 MB" },
];

export function ResizablePage() {
  return (
    <ComponentDoc
      name="Resizable"
      description="Panels split by handles you drag or move with arrow keys."
      examples={[
        {
          title: "Two panels",
          description: "Drag the divider, or focus it and press arrow keys.",
          preview: (
            <Resizable className="h-48 w-full" defaultSizes={[35, 65]}>
              <Resizable.Panel minSize={20}>
                <PanelBody label="Sidebar" />
              </Resizable.Panel>
              <Resizable.Handle withGrip />
              <Resizable.Panel minSize={30}>
                <PanelBody label="Content" />
              </Resizable.Panel>
            </Resizable>
          ),
          code: `<Resizable className="h-48" defaultSizes={[35, 65]}>
  <Resizable.Panel minSize={20}>Sidebar</Resizable.Panel>
  <Resizable.Handle withGrip />
  <Resizable.Panel minSize={30}>Content</Resizable.Panel>
</Resizable>`,
          centered: false,
        },
        {
          title: "Three panels",
          description: "Each handle resizes the two panels beside it.",
          preview: (
            <Resizable className="h-48 w-full">
              <Resizable.Panel>
                <PanelBody label="One" />
              </Resizable.Panel>
              <Resizable.Handle />
              <Resizable.Panel>
                <PanelBody label="Two" />
              </Resizable.Panel>
              <Resizable.Handle />
              <Resizable.Panel>
                <PanelBody label="Three" />
              </Resizable.Panel>
            </Resizable>
          ),
          code: `<Resizable className="h-48">
  <Resizable.Panel>One</Resizable.Panel>
  <Resizable.Handle />
  <Resizable.Panel>Two</Resizable.Panel>
  <Resizable.Handle />
  <Resizable.Panel>Three</Resizable.Panel>
</Resizable>`,
          centered: false,
        },
        {
          title: "Vertical",
          preview: (
            <Resizable
              className="h-56 w-full"
              direction="vertical"
              defaultSizes={[60, 40]}
            >
              <Resizable.Panel minSize={20}>
                <PanelBody label="Editor" />
              </Resizable.Panel>
              <Resizable.Handle withGrip />
              <Resizable.Panel minSize={20}>
                <PanelBody label="Terminal" />
              </Resizable.Panel>
            </Resizable>
          ),
          code: `<Resizable direction="vertical" defaultSizes={[60, 40]}>
  <Resizable.Panel minSize={20}>Editor</Resizable.Panel>
  <Resizable.Handle withGrip />
  <Resizable.Panel minSize={20}>Terminal</Resizable.Panel>
</Resizable>`,
          centered: false,
        },
        {
          title: "File browser",
          description: "A folder list beside the files it contains.",
          preview: (
            <Resizable className="h-56 w-full" defaultSizes={[30, 70]}>
              <Resizable.Panel minSize={20} className="p-2">
                <ul className="space-y-0.5 text-sm">
                  {folders.map((folder) => (
                    <li
                      key={folder}
                      className="flex items-center gap-2 rounded-md px-2 py-1.5 text-muted-foreground"
                    >
                      <Folder className="size-4 shrink-0" />
                      <span className="truncate">{folder}</span>
                    </li>
                  ))}
                </ul>
              </Resizable.Panel>
              <Resizable.Handle withGrip />
              <Resizable.Panel minSize={40} className="p-2">
                <ul className="divide-y divide-border text-sm">
                  {files.map((file) => (
                    <li
                      key={file.name}
                      className="flex items-center gap-2 px-2 py-2"
                    >
                      <FileText className="size-4 shrink-0 text-muted-foreground" />
                      <span className="min-w-0 flex-1 truncate">
                        {file.name}
                      </span>
                      <span className="shrink-0 text-xs text-muted-foreground">
                        {file.size}
                      </span>
                    </li>
                  ))}
                </ul>
              </Resizable.Panel>
            </Resizable>
          ),
          code: `const folders = ["Contracts", "Invoices", "Receipts", "Tax returns"];
const files = [
  { name: "Lease agreement 2026.pdf", size: "1.2 MB" },
  { name: "Supplier terms.docx", size: "84 KB" },
  { name: "NDA, Harbor Studio.pdf", size: "310 KB" },
  { name: "Insurance policy.pdf", size: "2.4 MB" },
];

<Resizable className="h-56" defaultSizes={[30, 70]}>
  <Resizable.Panel minSize={20} className="p-2">
    <ul className="space-y-0.5 text-sm">
      {folders.map((folder) => (
        <li
          key={folder}
          className="flex items-center gap-2 rounded-md px-2 py-1.5 text-muted-foreground"
        >
          <Folder className="size-4 shrink-0" />
          <span className="truncate">{folder}</span>
        </li>
      ))}
    </ul>
  </Resizable.Panel>
  <Resizable.Handle withGrip />
  <Resizable.Panel minSize={40} className="p-2">
    <ul className="divide-y divide-border text-sm">
      {files.map((file) => (
        <li key={file.name} className="flex items-center gap-2 px-2 py-2">
          <FileText className="size-4 shrink-0 text-muted-foreground" />
          <span className="min-w-0 flex-1 truncate">{file.name}</span>
          <span className="shrink-0 text-xs text-muted-foreground">
            {file.size}
          </span>
        </li>
      ))}
    </ul>
  </Resizable.Panel>
</Resizable>`,
          centered: false,
        },
        {
          title: "Nested panels",
          description: "Put a vertical group inside a horizontal panel.",
          preview: (
            <Resizable className="h-64 w-full" defaultSizes={[25, 75]}>
              <Resizable.Panel minSize={15}>
                <PanelBody label="Explorer" />
              </Resizable.Panel>
              <Resizable.Handle />
              <Resizable.Panel minSize={40}>
                <Resizable
                  direction="vertical"
                  defaultSizes={[65, 35]}
                  className="h-full rounded-none border-0"
                >
                  <Resizable.Panel minSize={20}>
                    <PanelBody label="Editor" />
                  </Resizable.Panel>
                  <Resizable.Handle />
                  <Resizable.Panel minSize={20}>
                    <PanelBody label="Terminal" />
                  </Resizable.Panel>
                </Resizable>
              </Resizable.Panel>
            </Resizable>
          ),
          code: `<Resizable className="h-64" defaultSizes={[25, 75]}>
  <Resizable.Panel minSize={15}>Explorer</Resizable.Panel>
  <Resizable.Handle />
  <Resizable.Panel minSize={40}>
    <Resizable
      direction="vertical"
      defaultSizes={[65, 35]}
      className="h-full rounded-none border-0"
    >
      <Resizable.Panel minSize={20}>Editor</Resizable.Panel>
      <Resizable.Handle />
      <Resizable.Panel minSize={20}>Terminal</Resizable.Panel>
    </Resizable>
  </Resizable.Panel>
</Resizable>`,
          centered: false,
        },
        {
          title: "Size readout",
          description: "Read sizes with onSizesChange. Arrow keys move 10%.",
          preview: <SizeReadout />,
          code: `const [sizes, setSizes] = React.useState([40, 60]);

<Resizable className="h-40" defaultSizes={[40, 60]} onSizesChange={setSizes}>
  <Resizable.Panel minSize={25}>
    Preview {Math.round(sizes[0] ?? 0)}%
  </Resizable.Panel>
  <Resizable.Handle withGrip keyboardStep={10} />
  <Resizable.Panel minSize={25}>
    Code {Math.round(sizes[1] ?? 0)}%
  </Resizable.Panel>
</Resizable>`,
          centered: false,
        },
      ]}
      props={[
        {
          name: "direction",
          type: '"horizontal" | "vertical"',
          default: '"horizontal"',
          description: "Split axis.",
        },
        {
          name: "defaultSizes",
          type: "number[]",
          description:
            "Starting percentages, one per panel. Defaults to an even split.",
        },
        {
          name: "onSizesChange",
          type: "(sizes: number[]) => void",
          description: "Fired with the new percentages during a resize.",
        },
        {
          name: "Resizable.Panel minSize",
          type: "number",
          default: "10",
          description: "Minimum size as a percentage of the container.",
        },
        {
          name: "Resizable.Handle withGrip",
          type: "boolean",
          default: "false",
          description: "Show the grip affordance on the divider.",
        },
        {
          name: "Resizable.Handle keyboardStep",
          type: "number",
          default: "4",
          description: "Percent moved per arrow-key press.",
        },
      ]}
    />
  );
}

function SizeReadout() {
  const [sizes, setSizes] = React.useState([40, 60]);

  return (
    <Resizable
      className="h-40 w-full"
      defaultSizes={[40, 60]}
      onSizesChange={setSizes}
    >
      <Resizable.Panel minSize={25}>
        <PanelBody label={`Preview ${Math.round(sizes[0] ?? 0)}%`} />
      </Resizable.Panel>
      <Resizable.Handle withGrip keyboardStep={10} />
      <Resizable.Panel minSize={25}>
        <PanelBody label={`Code ${Math.round(sizes[1] ?? 0)}%`} />
      </Resizable.Panel>
    </Resizable>
  );
}
