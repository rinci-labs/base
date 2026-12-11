import { Breadcrumb, Button, DropdownMenu } from "@rinci-labs/ui";
import { Download, Home } from "lucide-react";
import { ComponentDoc } from "../../component-doc";

export function BreadcrumbPage() {
  return (
    <ComponentDoc
      name="Breadcrumb"
      description="Shows the path from the site root to the current page."
      examples={[
        {
          title: "Default",
          description: "Links for ancestors, plain text for the current page.",
          preview: (
            <Breadcrumb>
              <Breadcrumb.Item>
                <Breadcrumb.Link href="#">Home</Breadcrumb.Link>
              </Breadcrumb.Item>
              <Breadcrumb.Item>
                <Breadcrumb.Link href="#">Components</Breadcrumb.Link>
              </Breadcrumb.Item>
              <Breadcrumb.Item>
                <Breadcrumb.Page>Breadcrumb</Breadcrumb.Page>
              </Breadcrumb.Item>
            </Breadcrumb>
          ),
          code: `<Breadcrumb>
  <Breadcrumb.Item>
    <Breadcrumb.Link href="/">Home</Breadcrumb.Link>
  </Breadcrumb.Item>
  <Breadcrumb.Item>
    <Breadcrumb.Link href="/components">Components</Breadcrumb.Link>
  </Breadcrumb.Item>
  <Breadcrumb.Item>
    <Breadcrumb.Page>Breadcrumb</Breadcrumb.Page>
  </Breadcrumb.Item>
</Breadcrumb>`,
        },
        {
          title: "Collapsed",
          description:
            "Ellipsis for deep trails. Add a DropdownMenu to reveal hidden levels.",
          preview: (
            <Breadcrumb>
              <Breadcrumb.Item>
                <Breadcrumb.Link href="#">Home</Breadcrumb.Link>
              </Breadcrumb.Item>
              <Breadcrumb.Item>
                <Breadcrumb.Ellipsis />
              </Breadcrumb.Item>
              <Breadcrumb.Item>
                <Breadcrumb.Link href="#">Settings</Breadcrumb.Link>
              </Breadcrumb.Item>
              <Breadcrumb.Item>
                <Breadcrumb.Page>Billing</Breadcrumb.Page>
              </Breadcrumb.Item>
            </Breadcrumb>
          ),
          code: `<Breadcrumb.Item>
  <Breadcrumb.Ellipsis />
</Breadcrumb.Item>`,
        },
        {
          title: "With icon",
          description: "An icon inside the first link.",
          preview: (
            <Breadcrumb>
              <Breadcrumb.Item>
                <Breadcrumb.Link href="#" className="flex items-center gap-1.5">
                  <Home className="size-3.5" />
                  Home
                </Breadcrumb.Link>
              </Breadcrumb.Item>
              <Breadcrumb.Item>
                <Breadcrumb.Link href="#">Projects</Breadcrumb.Link>
              </Breadcrumb.Item>
              <Breadcrumb.Item>
                <Breadcrumb.Page>Website redesign</Breadcrumb.Page>
              </Breadcrumb.Item>
            </Breadcrumb>
          ),
          code: `<Breadcrumb>
  <Breadcrumb.Item>
    <Breadcrumb.Link href="/" className="flex items-center gap-1.5">
      <Home className="size-3.5" />
      Home
    </Breadcrumb.Link>
  </Breadcrumb.Item>
  <Breadcrumb.Item>
    <Breadcrumb.Link href="/projects">Projects</Breadcrumb.Link>
  </Breadcrumb.Item>
  <Breadcrumb.Item>
    <Breadcrumb.Page>Website redesign</Breadcrumb.Page>
  </Breadcrumb.Item>
</Breadcrumb>`,
        },
        {
          title: "Collapsed menu",
          description:
            "The ellipsis opens a DropdownMenu with the hidden levels.",
          preview: (
            <Breadcrumb>
              <Breadcrumb.Item>
                <Breadcrumb.Link href="#">Home</Breadcrumb.Link>
              </Breadcrumb.Item>
              <Breadcrumb.Item>
                <DropdownMenu>
                  <DropdownMenu.Trigger asChild>
                    <Button variant="ghost" size="icon-sm">
                      <Breadcrumb.Ellipsis />
                    </Button>
                  </DropdownMenu.Trigger>
                  <DropdownMenu.Content align="start">
                    <DropdownMenu.Item>Workspace</DropdownMenu.Item>
                    <DropdownMenu.Item>Projects</DropdownMenu.Item>
                    <DropdownMenu.Item>Website redesign</DropdownMenu.Item>
                  </DropdownMenu.Content>
                </DropdownMenu>
              </Breadcrumb.Item>
              <Breadcrumb.Item>
                <Breadcrumb.Link href="#">Assets</Breadcrumb.Link>
              </Breadcrumb.Item>
              <Breadcrumb.Item>
                <Breadcrumb.Page>Logos</Breadcrumb.Page>
              </Breadcrumb.Item>
            </Breadcrumb>
          ),
          code: `<Breadcrumb>
  <Breadcrumb.Item>
    <Breadcrumb.Link href="/">Home</Breadcrumb.Link>
  </Breadcrumb.Item>
  <Breadcrumb.Item>
    <DropdownMenu>
      <DropdownMenu.Trigger asChild>
        <Button variant="ghost" size="icon-sm">
          <Breadcrumb.Ellipsis />
        </Button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content align="start">
        <DropdownMenu.Item>Workspace</DropdownMenu.Item>
        <DropdownMenu.Item>Projects</DropdownMenu.Item>
        <DropdownMenu.Item>Website redesign</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu>
  </Breadcrumb.Item>
  <Breadcrumb.Item>
    <Breadcrumb.Link href="/assets">Assets</Breadcrumb.Link>
  </Breadcrumb.Item>
  <Breadcrumb.Item>
    <Breadcrumb.Page>Logos</Breadcrumb.Page>
  </Breadcrumb.Item>
</Breadcrumb>`,
        },
        {
          title: "Page header",
          description: "A trail above the page title and its main action.",
          preview: (
            <div className="flex w-full max-w-lg flex-col gap-2">
              <Breadcrumb>
                <Breadcrumb.Item>
                  <Breadcrumb.Link href="#">Billing</Breadcrumb.Link>
                </Breadcrumb.Item>
                <Breadcrumb.Item>
                  <Breadcrumb.Link href="#">Invoices</Breadcrumb.Link>
                </Breadcrumb.Item>
                <Breadcrumb.Item>
                  <Breadcrumb.Page>INV-2041</Breadcrumb.Page>
                </Breadcrumb.Item>
              </Breadcrumb>
              <div className="flex items-center justify-between gap-4">
                <p className="text-xl font-semibold tracking-tight">
                  Invoice INV-2041
                </p>
                <Button size="sm" variant="outline" leftIcon={<Download />}>
                  Download PDF
                </Button>
              </div>
            </div>
          ),
          code: `<Breadcrumb>
  <Breadcrumb.Item>
    <Breadcrumb.Link href="/billing">Billing</Breadcrumb.Link>
  </Breadcrumb.Item>
  <Breadcrumb.Item>
    <Breadcrumb.Link href="/billing/invoices">Invoices</Breadcrumb.Link>
  </Breadcrumb.Item>
  <Breadcrumb.Item>
    <Breadcrumb.Page>INV-2041</Breadcrumb.Page>
  </Breadcrumb.Item>
</Breadcrumb>
<div className="flex items-center justify-between gap-4">
  <p className="text-xl font-semibold tracking-tight">Invoice INV-2041</p>
  <Button size="sm" variant="outline" leftIcon={<Download />}>
    Download PDF
  </Button>
</div>`,
          centered: false,
        },
      ]}
      props={[
        {
          name: "Breadcrumb.Item",
          type: "React.ReactNode",
          description:
            "One crumb, with a trailing chevron unless it is current.",
        },
        {
          name: "Breadcrumb.Link",
          type: "href, target, rel …",
          description: "Link to an ancestor page.",
        },
        {
          name: "Breadcrumb.Page",
          type: "React.ReactNode",
          description: 'Current page, not a link. Sets aria-current="page".',
        },
        {
          name: "Breadcrumb.Ellipsis",
          type: "React.ReactNode",
          description: "Stands in for collapsed levels.",
        },
      ]}
    />
  );
}
