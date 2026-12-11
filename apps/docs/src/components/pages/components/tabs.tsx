import { Badge, Button, Input, Label, Switch, Tabs } from "@rinci-labs/ui";
import { FileText, Inbox, Send } from "lucide-react";
import * as React from "react";
import { ComponentDoc } from "../../component-doc";

export function TabsPage() {
  return (
    <ComponentDoc
      name="Tabs"
      description="Tabbed navigation in pill, underline, and minimal styles."
      examples={[
        {
          title: "Pill",
          description: "Rounded tabs on a muted background. The default.",
          preview: (
            <div className="w-full max-w-md">
              <Tabs defaultValue="overview">
                <Tabs.List variant="pill">
                  <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
                  <Tabs.Trigger value="analytics">Analytics</Tabs.Trigger>
                  <Tabs.Trigger value="settings">Settings</Tabs.Trigger>
                </Tabs.List>
                <Tabs.Content value="overview">
                  <div className="rounded-lg border p-4 text-sm text-muted-foreground">
                    Project overview and summary metrics.
                  </div>
                </Tabs.Content>
                <Tabs.Content value="analytics">
                  <div className="rounded-lg border p-4 text-sm text-muted-foreground">
                    Detailed analytics and usage reports.
                  </div>
                </Tabs.Content>
                <Tabs.Content value="settings">
                  <div className="rounded-lg border p-4 text-sm text-muted-foreground">
                    Project configuration and preferences.
                  </div>
                </Tabs.Content>
              </Tabs>
            </div>
          ),
          code: `<Tabs defaultValue="overview">
  <Tabs.List variant="pill">
    <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
    <Tabs.Trigger value="analytics">Analytics</Tabs.Trigger>
    <Tabs.Trigger value="settings">Settings</Tabs.Trigger>
  </Tabs.List>
  <Tabs.Content value="overview">Overview content</Tabs.Content>
  <Tabs.Content value="analytics">Analytics content</Tabs.Content>
  <Tabs.Content value="settings">Settings content</Tabs.Content>
</Tabs>`,
          centered: false,
        },
        {
          title: "Underline",
          description: "Underline indicator, for page-level navigation.",
          preview: (
            <div className="w-full max-w-md">
              <Tabs defaultValue="docs">
                <Tabs.List variant="underline">
                  <Tabs.Trigger value="docs">Documentation</Tabs.Trigger>
                  <Tabs.Trigger value="api">API Reference</Tabs.Trigger>
                  <Tabs.Trigger value="examples">Examples</Tabs.Trigger>
                </Tabs.List>
                <Tabs.Content value="docs">
                  <div className="py-3 text-sm text-muted-foreground">
                    Getting started guides and tutorials.
                  </div>
                </Tabs.Content>
                <Tabs.Content value="api">
                  <div className="py-3 text-sm text-muted-foreground">
                    Complete API reference documentation.
                  </div>
                </Tabs.Content>
                <Tabs.Content value="examples">
                  <div className="py-3 text-sm text-muted-foreground">
                    Example implementations and code recipes.
                  </div>
                </Tabs.Content>
              </Tabs>
            </div>
          ),
          code: `<Tabs defaultValue="docs">
  <Tabs.List variant="underline">
    <Tabs.Trigger value="docs">Documentation</Tabs.Trigger>
    <Tabs.Trigger value="api">API Reference</Tabs.Trigger>
    <Tabs.Trigger value="examples">Examples</Tabs.Trigger>
  </Tabs.List>
  <Tabs.Content value="docs">Documentation content</Tabs.Content>
  <Tabs.Content value="api">API content</Tabs.Content>
  <Tabs.Content value="examples">Examples content</Tabs.Content>
</Tabs>`,
          centered: false,
        },
        {
          title: "Minimal",
          description: "No background or border.",
          preview: (
            <div className="w-full max-w-md">
              <Tabs defaultValue="all">
                <Tabs.List variant="minimal">
                  <Tabs.Trigger value="all">All</Tabs.Trigger>
                  <Tabs.Trigger value="active">Active</Tabs.Trigger>
                  <Tabs.Trigger value="archived">Archived</Tabs.Trigger>
                </Tabs.List>
                <Tabs.Content value="all">
                  <div className="py-3 text-sm text-muted-foreground">
                    Showing all 24 items.
                  </div>
                </Tabs.Content>
                <Tabs.Content value="active">
                  <div className="py-3 text-sm text-muted-foreground">
                    Showing 18 active items.
                  </div>
                </Tabs.Content>
                <Tabs.Content value="archived">
                  <div className="py-3 text-sm text-muted-foreground">
                    Showing 6 archived items.
                  </div>
                </Tabs.Content>
              </Tabs>
            </div>
          ),
          code: `<Tabs defaultValue="all">
  <Tabs.List variant="minimal">
    <Tabs.Trigger value="all">All</Tabs.Trigger>
    <Tabs.Trigger value="active">Active</Tabs.Trigger>
    <Tabs.Trigger value="archived">Archived</Tabs.Trigger>
  </Tabs.List>
  <Tabs.Content value="all">Showing all 24 items.</Tabs.Content>
  <Tabs.Content value="active">Showing 18 active items.</Tabs.Content>
  <Tabs.Content value="archived">Showing 6 archived items.</Tabs.Content>
</Tabs>`,
          centered: false,
        },
        {
          title: "Disabled tab",
          description: "Disable a single trigger.",
          preview: (
            <div className="w-full max-w-md">
              <Tabs defaultValue="active">
                <Tabs.List variant="pill">
                  <Tabs.Trigger value="active">Active</Tabs.Trigger>
                  <Tabs.Trigger value="billing">Billing</Tabs.Trigger>
                  <Tabs.Trigger value="enterprise" disabled>
                    Enterprise
                  </Tabs.Trigger>
                </Tabs.List>
                <Tabs.Content value="active">
                  <div className="rounded-lg border p-4 text-sm text-muted-foreground">
                    Active plan content.
                  </div>
                </Tabs.Content>
                <Tabs.Content value="billing">
                  <div className="rounded-lg border p-4 text-sm text-muted-foreground">
                    Billing information.
                  </div>
                </Tabs.Content>
              </Tabs>
            </div>
          ),
          code: `<Tabs.List variant="pill">
  <Tabs.Trigger value="active">Active</Tabs.Trigger>
  <Tabs.Trigger value="billing">Billing</Tabs.Trigger>
  <Tabs.Trigger value="enterprise" disabled>Enterprise</Tabs.Trigger>
</Tabs.List>`,
          centered: false,
        },
        {
          title: "Icons and counts",
          description: "Triggers take icons and a Badge as children.",
          preview: (
            <div className="w-full max-w-md">
              <Tabs defaultValue="inbox">
                <Tabs.List variant="underline">
                  <Tabs.Trigger value="inbox" className="gap-1.5">
                    <Inbox className="size-4" />
                    Inbox
                    <Badge variant="secondary" size="sm">
                      12
                    </Badge>
                  </Tabs.Trigger>
                  <Tabs.Trigger value="drafts" className="gap-1.5">
                    <FileText className="size-4" />
                    Drafts
                    <Badge variant="secondary" size="sm">
                      3
                    </Badge>
                  </Tabs.Trigger>
                  <Tabs.Trigger value="sent" className="gap-1.5">
                    <Send className="size-4" />
                    Sent
                  </Tabs.Trigger>
                </Tabs.List>
                <Tabs.Content value="inbox">
                  <p className="py-3 text-sm text-muted-foreground">
                    12 unread conversations.
                  </p>
                </Tabs.Content>
                <Tabs.Content value="drafts">
                  <p className="py-3 text-sm text-muted-foreground">
                    3 drafts waiting to be sent.
                  </p>
                </Tabs.Content>
                <Tabs.Content value="sent">
                  <p className="py-3 text-sm text-muted-foreground">
                    Last message sent yesterday.
                  </p>
                </Tabs.Content>
              </Tabs>
            </div>
          ),
          code: `<Tabs defaultValue="inbox">
  <Tabs.List variant="underline">
    <Tabs.Trigger value="inbox" className="gap-1.5">
      <Inbox className="size-4" />
      Inbox
      <Badge variant="secondary" size="sm">12</Badge>
    </Tabs.Trigger>
    <Tabs.Trigger value="drafts" className="gap-1.5">
      <FileText className="size-4" />
      Drafts
      <Badge variant="secondary" size="sm">3</Badge>
    </Tabs.Trigger>
    <Tabs.Trigger value="sent" className="gap-1.5">
      <Send className="size-4" />
      Sent
    </Tabs.Trigger>
  </Tabs.List>
  <Tabs.Content value="inbox">12 unread conversations.</Tabs.Content>
  <Tabs.Content value="drafts">3 drafts waiting to be sent.</Tabs.Content>
  <Tabs.Content value="sent">Last message sent yesterday.</Tabs.Content>
</Tabs>`,
          centered: false,
        },
        {
          title: "Controlled",
          description: "A button inside a panel moves to the next tab.",
          preview: <ControlledTabs />,
          code: `const [tab, setTab] = React.useState("cart");

<Tabs value={tab} onValueChange={(key) => setTab(String(key))}>
  <Tabs.List>
    <Tabs.Trigger value="cart">Cart</Tabs.Trigger>
    <Tabs.Trigger value="shipping">Shipping</Tabs.Trigger>
    <Tabs.Trigger value="payment">Payment</Tabs.Trigger>
  </Tabs.List>
  <Tabs.Content value="cart">
    <p>2 items, $84.00 in total.</p>
    <Button size="sm" onPress={() => setTab("shipping")}>
      Continue to shipping
    </Button>
  </Tabs.Content>
  <Tabs.Content value="shipping">
    <p>Standard delivery, 3 to 5 business days.</p>
    <Button size="sm" onPress={() => setTab("payment")}>
      Continue to payment
    </Button>
  </Tabs.Content>
  <Tabs.Content value="payment">
    <p>Visa ending in 4242.</p>
    <Button size="sm" variant="outline" onPress={() => setTab("cart")}>
      Back to cart
    </Button>
  </Tabs.Content>
</Tabs>`,
          centered: false,
        },
        {
          title: "Settings panels",
          description: "Each panel holds its own form controls.",
          preview: (
            <div className="w-full max-w-md">
              <Tabs defaultValue="profile">
                <Tabs.List>
                  <Tabs.Trigger value="profile">Profile</Tabs.Trigger>
                  <Tabs.Trigger value="notifications">
                    Notifications
                  </Tabs.Trigger>
                </Tabs.List>
                <Tabs.Content value="profile">
                  <div className="space-y-3 rounded-lg border border-border p-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="tabs-name">Display name</Label>
                      <Input id="tabs-name" defaultValue="Maya Chen" />
                    </div>
                    <Button size="sm">Save profile</Button>
                  </div>
                </Tabs.Content>
                <Tabs.Content value="notifications">
                  <div className="flex flex-col gap-3 rounded-lg border border-border p-4">
                    <Switch defaultChecked>Comments on my posts</Switch>
                    <Switch>Weekly summary email</Switch>
                  </div>
                </Tabs.Content>
              </Tabs>
            </div>
          ),
          code: `<Tabs defaultValue="profile">
  <Tabs.List>
    <Tabs.Trigger value="profile">Profile</Tabs.Trigger>
    <Tabs.Trigger value="notifications">Notifications</Tabs.Trigger>
  </Tabs.List>
  <Tabs.Content value="profile">
    <Label htmlFor="name">Display name</Label>
    <Input id="name" defaultValue="Maya Chen" />
    <Button size="sm">Save profile</Button>
  </Tabs.Content>
  <Tabs.Content value="notifications">
    <Switch defaultChecked>Comments on my posts</Switch>
    <Switch>Weekly summary email</Switch>
  </Tabs.Content>
</Tabs>`,
          centered: false,
        },
      ]}
      props={[
        {
          name: "defaultValue",
          type: "string",
          description: "Initially active tab (uncontrolled).",
        },
        {
          name: "value",
          type: "string",
          description: "Controlled active tab.",
        },
        {
          name: "onValueChange",
          type: "(value: string) => void",
          description: "Called when the active tab changes.",
        },
        {
          name: "Tabs.List variant",
          type: '"pill" | "underline" | "minimal"',
          default: '"pill"',
          description: "Visual style of the tab list.",
        },
        {
          name: "Tabs.Trigger value",
          type: "string",
          required: true,
          description: "Unique id matching its Tabs.Content.",
        },
        {
          name: "Tabs.Trigger disabled",
          type: "boolean",
          default: "false",
          description: "Prevents selection and renders at 50% opacity.",
        },
      ]}
    />
  );
}

function ControlledTabs() {
  const [tab, setTab] = React.useState("cart");
  return (
    <div className="w-full max-w-md">
      <Tabs value={tab} onValueChange={(key) => setTab(String(key))}>
        <Tabs.List>
          <Tabs.Trigger value="cart">Cart</Tabs.Trigger>
          <Tabs.Trigger value="shipping">Shipping</Tabs.Trigger>
          <Tabs.Trigger value="payment">Payment</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="cart">
          <div className="space-y-3 rounded-lg border border-border p-4">
            <p className="text-sm text-muted-foreground">
              2 items, $84.00 in total.
            </p>
            <Button size="sm" onPress={() => setTab("shipping")}>
              Continue to shipping
            </Button>
          </div>
        </Tabs.Content>
        <Tabs.Content value="shipping">
          <div className="space-y-3 rounded-lg border border-border p-4">
            <p className="text-sm text-muted-foreground">
              Standard delivery, 3 to 5 business days.
            </p>
            <Button size="sm" onPress={() => setTab("payment")}>
              Continue to payment
            </Button>
          </div>
        </Tabs.Content>
        <Tabs.Content value="payment">
          <div className="space-y-3 rounded-lg border border-border p-4">
            <p className="text-sm text-muted-foreground">
              Visa ending in 4242.
            </p>
            <Button size="sm" variant="outline" onPress={() => setTab("cart")}>
              Back to cart
            </Button>
          </div>
        </Tabs.Content>
      </Tabs>
    </div>
  );
}
