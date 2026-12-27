import { Button, NavigationMenu } from "@rinci/ui";
import {
  Activity,
  BookOpen,
  Boxes,
  LayoutTemplate,
  LifeBuoy,
  MessageCircle,
  Palette,
} from "lucide-react";
import { ComponentDoc } from "../../component-doc";

export function NavigationMenuPage() {
  return (
    <ComponentDoc
      name="Navigation Menu"
      description="Site navigation with dropdown panels that open on hover or focus."
      examples={[
        {
          title: "Default",
          description: "Dropdown panels next to plain links.",
          preview: (
            <NavigationMenu>
              <NavigationMenu.Item label="Product">
                <NavigationMenu.List>
                  <NavigationMenu.Entry
                    href="#"
                    icon={<Boxes />}
                    title="Components"
                    description="Fifty-plus accessible building blocks."
                  />
                  <NavigationMenu.Entry
                    href="#"
                    icon={<LayoutTemplate />}
                    title="Blocks"
                    description="Composed sections you can paste in."
                  />
                  <NavigationMenu.Entry
                    href="#"
                    icon={<Palette />}
                    title="Theming"
                    description="Token-driven light and dark themes."
                  />
                  <NavigationMenu.Entry
                    href="#"
                    icon={<BookOpen />}
                    title="Docs"
                    description="Guides, recipes and the full API."
                  />
                </NavigationMenu.List>
              </NavigationMenu.Item>

              <NavigationMenu.Item label="Resources" panelClassName="w-72">
                <NavigationMenu.List columns={1}>
                  <NavigationMenu.Entry
                    href="#"
                    title="Changelog"
                    description="What shipped recently."
                  />
                  <NavigationMenu.Entry
                    href="#"
                    title="GitHub"
                    description="Source, issues and discussions."
                  />
                </NavigationMenu.List>
              </NavigationMenu.Item>

              <NavigationMenu.Link href="#">Pricing</NavigationMenu.Link>
              <NavigationMenu.Link href="#" active>
                Blog
              </NavigationMenu.Link>
            </NavigationMenu>
          ),
          code: `<NavigationMenu>
  <NavigationMenu.Item label="Product">
    <NavigationMenu.List>
      <NavigationMenu.Entry
        href="/components"
        icon={<Boxes />}
        title="Components"
        description="Fifty-plus accessible building blocks."
      />
    </NavigationMenu.List>
  </NavigationMenu.Item>

  <NavigationMenu.Link href="/pricing">Pricing</NavigationMenu.Link>
  <NavigationMenu.Link href="/blog" active>Blog</NavigationMenu.Link>
</NavigationMenu>`,
        },
        {
          title: "Links only",
          description: "Plain links with the current page marked active.",
          preview: (
            <NavigationMenu label="Billing">
              <NavigationMenu.Link href="#" active>
                Overview
              </NavigationMenu.Link>
              <NavigationMenu.Link href="#">Invoices</NavigationMenu.Link>
              <NavigationMenu.Link href="#">Customers</NavigationMenu.Link>
              <NavigationMenu.Link href="#">Payouts</NavigationMenu.Link>
            </NavigationMenu>
          ),
          code: `<NavigationMenu label="Billing">
  <NavigationMenu.Link href="/billing" active>
    Overview
  </NavigationMenu.Link>
  <NavigationMenu.Link href="/billing/invoices">Invoices</NavigationMenu.Link>
  <NavigationMenu.Link href="/billing/customers">Customers</NavigationMenu.Link>
  <NavigationMenu.Link href="/billing/payouts">Payouts</NavigationMenu.Link>
</NavigationMenu>`,
        },
        {
          title: "Narrow panel",
          description: "One column, a set width and no open delay.",
          preview: (
            <NavigationMenu label="Help">
              <NavigationMenu.Item
                label={
                  <>
                    <LifeBuoy />
                    Support
                  </>
                }
                panelClassName="w-64 p-2"
                openDelay={0}
              >
                <NavigationMenu.List columns={1}>
                  <NavigationMenu.Entry
                    href="#"
                    icon={<MessageCircle />}
                    title="Contact us"
                    description="Replies within one business day."
                  />
                  <NavigationMenu.Entry
                    href="#"
                    icon={<Activity />}
                    title="System status"
                    description="Uptime and open incidents."
                  />
                </NavigationMenu.List>
              </NavigationMenu.Item>
            </NavigationMenu>
          ),
          code: `<NavigationMenu label="Help">
  <NavigationMenu.Item
    label={
      <>
        <LifeBuoy />
        Support
      </>
    }
    panelClassName="w-64 p-2"
    openDelay={0}
  >
    <NavigationMenu.List columns={1}>
      <NavigationMenu.Entry
        href="/contact"
        icon={<MessageCircle />}
        title="Contact us"
        description="Replies within one business day."
      />
      <NavigationMenu.Entry
        href="/status"
        icon={<Activity />}
        title="System status"
        description="Uptime and open incidents."
      />
    </NavigationMenu.List>
  </NavigationMenu.Item>
</NavigationMenu>`,
        },
        {
          title: "Site header",
          description: "Sits between a logo and account actions.",
          preview: (
            <header className="flex w-full max-w-2xl flex-wrap items-center gap-x-4 gap-y-2 rounded-lg border border-border bg-background px-4 py-2">
              <span className="text-sm font-semibold">Northwind</span>
              <NavigationMenu className="flex-1">
                <NavigationMenu.Item label="Solutions" panelClassName="w-72">
                  <NavigationMenu.List columns={1}>
                    <NavigationMenu.Entry
                      href="#"
                      title="Inventory"
                      description="Stock levels across every warehouse."
                    />
                    <NavigationMenu.Entry
                      href="#"
                      title="Fulfilment"
                      description="Pick, pack and ship from one queue."
                    />
                  </NavigationMenu.List>
                </NavigationMenu.Item>
                <NavigationMenu.Link href="#">Pricing</NavigationMenu.Link>
                <NavigationMenu.Link href="#">Customers</NavigationMenu.Link>
              </NavigationMenu>
              <Button variant="ghost" size="sm">
                Sign in
              </Button>
              <Button size="sm">Start trial</Button>
            </header>
          ),
          code: `<header className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-lg border border-border px-4 py-2">
  <span className="text-sm font-semibold">Northwind</span>
  <NavigationMenu className="flex-1">
    <NavigationMenu.Item label="Solutions" panelClassName="w-72">
      <NavigationMenu.List columns={1}>
        <NavigationMenu.Entry
          href="/inventory"
          title="Inventory"
          description="Stock levels across every warehouse."
        />
        <NavigationMenu.Entry
          href="/fulfilment"
          title="Fulfilment"
          description="Pick, pack and ship from one queue."
        />
      </NavigationMenu.List>
    </NavigationMenu.Item>
    <NavigationMenu.Link href="/pricing">Pricing</NavigationMenu.Link>
    <NavigationMenu.Link href="/customers">Customers</NavigationMenu.Link>
  </NavigationMenu>
  <Button variant="ghost" size="sm">Sign in</Button>
  <Button size="sm">Start trial</Button>
</header>`,
        },
      ]}
      props={[
        {
          name: "label",
          type: "string",
          default: '"Main"',
          description: "Accessible label for the surrounding nav element.",
        },
        {
          name: "NavigationMenu.Item label",
          type: "React.ReactNode",
          required: true,
          description: "Trigger label for a panel entry.",
        },
        {
          name: "NavigationMenu.Item panelClassName",
          type: "string",
          description: "Override the panel width or padding.",
        },
        {
          name: "NavigationMenu.Item openDelay",
          type: "number",
          default: "120",
          description: "Milliseconds before the panel opens on hover.",
        },
        {
          name: "NavigationMenu.List columns",
          type: "1 | 2",
          default: "2",
          description: "Panel grid columns.",
        },
        {
          name: "NavigationMenu.Entry",
          type: "title, description, icon, href",
          description: "One link inside a panel.",
        },
        {
          name: "NavigationMenu.Link active",
          type: "boolean",
          default: "false",
          description:
            'Marks the link as the current page (aria-current="page").',
        },
      ]}
    />
  );
}
