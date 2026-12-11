import { Avatar, Badge, ScrollArea } from "@rinci-labs/ui";
import { ComponentDoc } from "../../component-doc";

const releases = [
  {
    version: "2.4.0",
    date: "Dec 2, 2026",
    note: "Adds saved filters to the orders table.",
  },
  {
    version: "2.3.2",
    date: "Nov 18, 2026",
    note: "Fixes CSV exports dropping the last row.",
  },
  {
    version: "2.3.1",
    date: "Nov 6, 2026",
    note: "Speeds up search on large workspaces.",
  },
  {
    version: "2.3.0",
    date: "Oct 21, 2026",
    note: "Introduces two-step approval for refunds.",
  },
  {
    version: "2.2.4",
    date: "Oct 3, 2026",
    note: "Restores keyboard focus after closing dialogs.",
  },
  {
    version: "2.2.3",
    date: "Sep 19, 2026",
    note: "Corrects tax rounding on split invoices.",
  },
];

const topics = [
  "All topics",
  "Billing",
  "Onboarding",
  "Integrations",
  "Security",
  "Reporting",
  "Mobile app",
  "Accessibility",
];

const members = [
  { name: "Amara Okafor", initials: "AO", role: "Owner" },
  { name: "Jonas Lindqvist", initials: "JL", role: "Admin" },
  { name: "Priya Raman", initials: "PR", role: "Editor" },
  { name: "Mateo Alvarez", initials: "MA", role: "Editor" },
  { name: "Hana Sato", initials: "HS", role: "Viewer" },
  { name: "Leila Haddad", initials: "LH", role: "Viewer" },
  { name: "Tomasz Nowak", initials: "TN", role: "Viewer" },
  { name: "Grace Mensah", initials: "GM", role: "Viewer" },
];

export function ScrollAreaPage() {
  return (
    <ComponentDoc
      name="ScrollArea"
      description="Scrollable container with a thin themed scrollbar that appears on hover."
      examples={[
        {
          title: "Vertical scroll",
          description: "Fixed-height container with overflow content.",
          preview: <VerticalDemo />,
          code: `import { ScrollArea } from "@rinci-labs/ui";

<ScrollArea className="group h-48 w-64 rounded-md">
  <ScrollArea.Viewport>
    <ScrollArea.Content className="p-3">
      {Array.from({ length: 20 }, (_, i) => (
        <p key={i} className="py-1 text-sm text-muted-foreground">
          Item {i + 1}
        </p>
      ))}
    </ScrollArea.Content>
  </ScrollArea.Viewport>
  <ScrollArea.Scrollbar orientation="vertical">
    <ScrollArea.Thumb />
  </ScrollArea.Scrollbar>
</ScrollArea>`,
        },
        {
          title: "Horizontal scroll",
          description: "Wide content that scrolls horizontally.",
          preview: <HorizontalDemo />,
          code: `import { ScrollArea } from "@rinci-labs/ui";

<ScrollArea className="group w-64 rounded-md">
  <ScrollArea.Viewport>
    <ScrollArea.Content className="flex gap-3 p-3" style={{ width: "max-content" }}>
      {Array.from({ length: 12 }, (_, i) => (
        <div
          key={i}
          className="flex h-20 w-20 flex-shrink-0 items-center justify-center
                     rounded-md bg-muted text-sm font-medium text-muted-foreground"
        >
          {i + 1}
        </div>
      ))}
    </ScrollArea.Content>
  </ScrollArea.Viewport>
  <ScrollArea.Scrollbar orientation="horizontal">
    <ScrollArea.Thumb />
  </ScrollArea.Scrollbar>
</ScrollArea>`,
        },
        {
          title: "Both axes",
          preview: <BothAxesDemo />,
          code: `import { ScrollArea } from "@rinci-labs/ui";

<ScrollArea className="group h-48 w-64 rounded-md">
  <ScrollArea.Viewport>
    <ScrollArea.Content
      className="p-3"
      style={{ width: "480px" }}
    >
      {Array.from({ length: 20 }, (_, i) => (
        <p key={i} className="py-1 text-sm text-muted-foreground whitespace-nowrap">
          Row {i + 1}, with extra content that forces horizontal overflow
        </p>
      ))}
    </ScrollArea.Content>
  </ScrollArea.Viewport>
  <ScrollArea.Scrollbar orientation="vertical">
    <ScrollArea.Thumb />
  </ScrollArea.Scrollbar>
  <ScrollArea.Scrollbar orientation="horizontal">
    <ScrollArea.Thumb />
  </ScrollArea.Scrollbar>
  <ScrollArea.Corner />
</ScrollArea>`,
        },
        {
          title: "Release notes",
          description: "A changelog feed in a fixed-height panel.",
          preview: (
            <ScrollArea className="group h-56 w-72 rounded-md">
              <ScrollArea.Viewport>
                <ScrollArea.Content className="divide-y divide-border">
                  {releases.map((release) => (
                    <div key={release.version} className="space-y-1 p-3">
                      <div className="flex items-baseline justify-between">
                        <span className="text-sm font-medium">
                          v{release.version}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {release.date}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {release.note}
                      </p>
                    </div>
                  ))}
                </ScrollArea.Content>
              </ScrollArea.Viewport>
              <ScrollArea.Scrollbar orientation="vertical">
                <ScrollArea.Thumb />
              </ScrollArea.Scrollbar>
            </ScrollArea>
          ),
          code: `const releases = [
  { version: "2.4.0", date: "Dec 2, 2026", note: "Adds saved filters to the orders table." },
  { version: "2.3.2", date: "Nov 18, 2026", note: "Fixes CSV exports dropping the last row." },
  { version: "2.3.1", date: "Nov 6, 2026", note: "Speeds up search on large workspaces." },
  { version: "2.3.0", date: "Oct 21, 2026", note: "Introduces two-step approval for refunds." },
  { version: "2.2.4", date: "Oct 3, 2026", note: "Restores keyboard focus after closing dialogs." },
  { version: "2.2.3", date: "Sep 19, 2026", note: "Corrects tax rounding on split invoices." },
];

<ScrollArea className="group h-56 w-72 rounded-md">
  <ScrollArea.Viewport>
    <ScrollArea.Content className="divide-y divide-border">
      {releases.map((release) => (
        <div key={release.version} className="space-y-1 p-3">
          <div className="flex items-baseline justify-between">
            <span className="text-sm font-medium">v{release.version}</span>
            <span className="text-xs text-muted-foreground">{release.date}</span>
          </div>
          <p className="text-sm text-muted-foreground">{release.note}</p>
        </div>
      ))}
    </ScrollArea.Content>
  </ScrollArea.Viewport>
  <ScrollArea.Scrollbar orientation="vertical">
    <ScrollArea.Thumb />
  </ScrollArea.Scrollbar>
</ScrollArea>`,
        },
        {
          title: "Filter chips",
          description: "A row of badges that scrolls sideways.",
          preview: (
            <ScrollArea className="group w-72 rounded-md">
              <ScrollArea.Viewport>
                <ScrollArea.Content
                  className="flex gap-2 p-3"
                  style={{ width: "max-content" }}
                >
                  {topics.map((topic) => (
                    <Badge
                      key={topic}
                      variant={topic === "All topics" ? "default" : "outline"}
                    >
                      {topic}
                    </Badge>
                  ))}
                </ScrollArea.Content>
              </ScrollArea.Viewport>
              <ScrollArea.Scrollbar orientation="horizontal">
                <ScrollArea.Thumb />
              </ScrollArea.Scrollbar>
            </ScrollArea>
          ),
          code: `const topics = [
  "All topics",
  "Billing",
  "Onboarding",
  "Integrations",
  "Security",
  "Reporting",
  "Mobile app",
  "Accessibility",
];

<ScrollArea className="group w-72 rounded-md">
  <ScrollArea.Viewport>
    <ScrollArea.Content className="flex gap-2 p-3" style={{ width: "max-content" }}>
      {topics.map((topic) => (
        <Badge key={topic} variant={topic === "All topics" ? "default" : "outline"}>
          {topic}
        </Badge>
      ))}
    </ScrollArea.Content>
  </ScrollArea.Viewport>
  <ScrollArea.Scrollbar orientation="horizontal">
    <ScrollArea.Thumb />
  </ScrollArea.Scrollbar>
</ScrollArea>`,
        },
        {
          title: "Member list",
          description: "Scrolling rows under a fixed card header.",
          preview: (
            <div className="w-72 rounded-lg border border-border bg-card">
              <div className="flex items-center justify-between px-3 py-2">
                <p className="text-sm font-medium">Team members</p>
                <Badge variant="secondary" size="sm">
                  {members.length}
                </Badge>
              </div>
              <ScrollArea className="group h-44">
                <ScrollArea.Viewport className="rounded-none border-0 border-t bg-transparent">
                  <ScrollArea.Content className="p-1.5">
                    {members.map((member) => (
                      <div
                        key={member.name}
                        className="flex items-center gap-3 rounded-md px-1.5 py-1.5"
                      >
                        <Avatar size="sm">
                          <Avatar.Fallback>{member.initials}</Avatar.Fallback>
                        </Avatar>
                        <span className="min-w-0 flex-1 truncate text-sm">
                          {member.name}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {member.role}
                        </span>
                      </div>
                    ))}
                  </ScrollArea.Content>
                </ScrollArea.Viewport>
                <ScrollArea.Scrollbar orientation="vertical">
                  <ScrollArea.Thumb />
                </ScrollArea.Scrollbar>
              </ScrollArea>
            </div>
          ),
          code: `const members = [
  { name: "Amara Okafor", initials: "AO", role: "Owner" },
  { name: "Jonas Lindqvist", initials: "JL", role: "Admin" },
  { name: "Priya Raman", initials: "PR", role: "Editor" },
  { name: "Mateo Alvarez", initials: "MA", role: "Editor" },
  { name: "Hana Sato", initials: "HS", role: "Viewer" },
  { name: "Leila Haddad", initials: "LH", role: "Viewer" },
  { name: "Tomasz Nowak", initials: "TN", role: "Viewer" },
  { name: "Grace Mensah", initials: "GM", role: "Viewer" },
];

<div className="w-72 rounded-lg border border-border bg-card">
  <div className="flex items-center justify-between px-3 py-2">
    <p className="text-sm font-medium">Team members</p>
    <Badge variant="secondary" size="sm">{members.length}</Badge>
  </div>
  <ScrollArea className="group h-44">
    <ScrollArea.Viewport className="rounded-none border-0 border-t bg-transparent">
      <ScrollArea.Content className="p-1.5">
        {members.map((member) => (
          <div key={member.name} className="flex items-center gap-3 rounded-md px-1.5 py-1.5">
            <Avatar size="sm">
              <Avatar.Fallback>{member.initials}</Avatar.Fallback>
            </Avatar>
            <span className="min-w-0 flex-1 truncate text-sm">{member.name}</span>
            <span className="text-xs text-muted-foreground">{member.role}</span>
          </div>
        ))}
      </ScrollArea.Content>
    </ScrollArea.Viewport>
    <ScrollArea.Scrollbar orientation="vertical">
      <ScrollArea.Thumb />
    </ScrollArea.Scrollbar>
  </ScrollArea>
</div>`,
        },
      ]}
      props={[
        {
          name: "ScrollArea (root)",
          type: "div props",
          description:
            'Outer wrapper. Add className="group" to show the scrollbar on hover.',
        },
        {
          name: "ScrollArea.Viewport",
          type: "div props",
          description: "Inner container that scrolls the content.",
        },
        {
          name: "ScrollArea.Content",
          type: "div props",
          description: "Wraps the scrollable content.",
        },
        {
          name: "ScrollArea.Scrollbar",
          type: "div props",
          default: "vertical",
          description:
            'Track element. Set orientation="vertical" or "horizontal".',
        },
        {
          name: "ScrollArea.Thumb",
          type: "div props",
          description: "Draggable thumb inside the scrollbar track.",
        },
        {
          name: "ScrollArea.Corner",
          type: "div props",
          description: "Fills the corner when both scrollbars show.",
        },
      ]}
    />
  );
}

function VerticalDemo() {
  return (
    <ScrollArea className="group h-48 w-64 rounded-md">
      <ScrollArea.Viewport>
        <ScrollArea.Content className="p-3">
          {Array.from({ length: 20 }, (_, i) => (
            <p key={i} className="py-1 text-sm text-muted-foreground">
              Item {i + 1}
            </p>
          ))}
        </ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar orientation="vertical">
        <ScrollArea.Thumb />
      </ScrollArea.Scrollbar>
    </ScrollArea>
  );
}

function HorizontalDemo() {
  return (
    <ScrollArea className="group w-64 rounded-md">
      <ScrollArea.Viewport>
        <ScrollArea.Content
          className="flex gap-3 p-3"
          style={{ width: "max-content" }}
        >
          {Array.from({ length: 12 }, (_, i) => (
            <div
              key={i}
              className="flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-md bg-muted text-sm font-medium text-muted-foreground"
            >
              {i + 1}
            </div>
          ))}
        </ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar orientation="horizontal">
        <ScrollArea.Thumb />
      </ScrollArea.Scrollbar>
    </ScrollArea>
  );
}

function BothAxesDemo() {
  return (
    <ScrollArea className="group h-48 w-64 rounded-md">
      <ScrollArea.Viewport>
        <ScrollArea.Content className="p-3" style={{ width: "480px" }}>
          {Array.from({ length: 20 }, (_, i) => (
            <p
              key={i}
              className="whitespace-nowrap py-1 text-sm text-muted-foreground"
            >
              Row {i + 1}, with extra content that forces horizontal overflow
            </p>
          ))}
        </ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar orientation="vertical">
        <ScrollArea.Thumb />
      </ScrollArea.Scrollbar>
      <ScrollArea.Scrollbar orientation="horizontal">
        <ScrollArea.Thumb />
      </ScrollArea.Scrollbar>
      <ScrollArea.Corner />
    </ScrollArea>
  );
}
