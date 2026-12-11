import { Pagination } from "@rinci-labs/ui";
import { useState } from "react";
import { ComponentDoc } from "../../component-doc";
import { DemoStack } from "../../docs/demo";

function PaginationDemo({
  pageCount,
  siblingCount,
  size,
}: {
  pageCount: number;
  siblingCount?: number;
  size?: "sm" | "default" | "lg";
}) {
  const [page, setPage] = useState(1);

  return (
    <Pagination
      page={page}
      pageCount={pageCount}
      onPageChange={setPage}
      {...(siblingCount !== undefined ? { siblingCount } : {})}
      {...(size ? { size } : {})}
    />
  );
}

export function PaginationPage() {
  return (
    <ComponentDoc
      name="Pagination"
      description="Controlled page navigation that collapses long ranges."
      examples={[
        {
          title: "Default",
          description: "Middle pages collapse to an ellipsis.",
          preview: <PaginationDemo pageCount={12} />,
          code: `const [page, setPage] = useState(1);

<Pagination page={page} pageCount={12} onPageChange={setPage} />`,
        },
        {
          title: "Wider window",
          description:
            "Raise siblingCount to show more pages around the current one.",
          preview: <PaginationDemo pageCount={24} siblingCount={2} />,
          code: `<Pagination page={page} pageCount={24} onPageChange={setPage} siblingCount={2} />`,
        },
        {
          title: "Sizes",
          preview: (
            <DemoStack className="items-start">
              <PaginationDemo pageCount={8} size="sm" />
              <PaginationDemo pageCount={8} />
              <PaginationDemo pageCount={8} size="lg" />
            </DemoStack>
          ),
          code: `<Pagination size="sm" … />
<Pagination … />
<Pagination size="lg" … />`,
          centered: false,
        },
        {
          title: "Boundary pages",
          description: "Raise boundaryCount to keep more pages at each end.",
          preview: <BoundaryPagination />,
          code: `const [page, setPage] = useState(10);

<Pagination
  page={page}
  pageCount={20}
  onPageChange={setPage}
  boundaryCount={2}
  label="Order pages"
/>`,
        },
        {
          title: "Compact",
          description: "Hide the numbers and show a page summary instead.",
          preview: <CompactPagination />,
          code: `const [page, setPage] = useState(3);

<div className="flex items-center gap-3">
  <span className="text-sm text-muted-foreground">Page {page} of 12</span>
  <Pagination
    page={page}
    pageCount={12}
    onPageChange={setPage}
    showPageNumbers={false}
    size="sm"
  />
</div>`,
        },
        {
          title: "Table footer",
          description: "Pair the control with a count of visible rows.",
          preview: <TableFooterPagination />,
          code: `const pageSize = 10;
const total = 248;
const [page, setPage] = useState(3);
const first = (page - 1) * pageSize + 1;
const last = Math.min(page * pageSize, total);

<div className="flex items-center justify-between gap-4 border-t border-border pt-3">
  <p className="text-sm text-muted-foreground">
    Showing {first} to {last} of {total} invoices
  </p>
  <Pagination
    page={page}
    pageCount={Math.ceil(total / pageSize)}
    onPageChange={setPage}
    size="sm"
  />
</div>`,
          centered: false,
        },
      ]}
      props={[
        {
          name: "page",
          type: "number",
          required: true,
          description: "Current page, 1-indexed.",
        },
        {
          name: "pageCount",
          type: "number",
          required: true,
          description: "Total number of pages.",
        },
        {
          name: "onPageChange",
          type: "(page: number) => void",
          description: "Fired with the clamped target page.",
        },
        {
          name: "siblingCount",
          type: "number",
          default: "1",
          description: "Pages rendered either side of the current page.",
        },
        {
          name: "boundaryCount",
          type: "number",
          default: "1",
          description: "Pages always rendered at each end.",
        },
        {
          name: "showPageNumbers",
          type: "boolean",
          default: "true",
          description:
            "When false, only the previous and next controls render.",
        },
        {
          name: "size",
          type: '"sm" | "default" | "lg"',
          default: '"default"',
          description: "Control dimensions.",
        },
        {
          name: "getPaginationRange",
          type: '(options) => (number | "ellipsis")[]',
          description:
            "Exported helper with the same range logic for custom layouts.",
        },
      ]}
    />
  );
}

function BoundaryPagination() {
  const [page, setPage] = useState(10);

  return (
    <Pagination
      page={page}
      pageCount={20}
      onPageChange={setPage}
      boundaryCount={2}
      label="Order pages"
    />
  );
}

function CompactPagination() {
  const [page, setPage] = useState(3);

  return (
    <div className="flex items-center gap-3">
      <span className="text-sm text-muted-foreground">Page {page} of 12</span>
      <Pagination
        page={page}
        pageCount={12}
        onPageChange={setPage}
        showPageNumbers={false}
        size="sm"
      />
    </div>
  );
}

function TableFooterPagination() {
  const pageSize = 10;
  const total = 248;
  const [page, setPage] = useState(3);
  const first = (page - 1) * pageSize + 1;
  const last = Math.min(page * pageSize, total);

  return (
    <div className="flex w-full max-w-2xl flex-wrap items-center justify-between gap-4 border-t border-border pt-3">
      <p className="text-sm text-muted-foreground">
        Showing {first} to {last} of {total} invoices
      </p>
      <Pagination
        page={page}
        pageCount={Math.ceil(total / pageSize)}
        onPageChange={setPage}
        size="sm"
      />
    </div>
  );
}
