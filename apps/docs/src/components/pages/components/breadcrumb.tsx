import { Breadcrumb } from "@rinci-labs/ui";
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
