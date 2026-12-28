import {
  Badge,
  Button,
  type ColumnDef,
  type DataTableFilter,
  Table,
} from "@rinci/ui";
import { Download } from "lucide-react";
import { ComponentDoc } from "../../component-doc";

/* ── Sample data ──────────────────────────────────────────────────────────── */
type User = {
  id: string;
  name: string;
  email: string;
  role: "admin" | "member" | "viewer";
  status: "active" | "inactive";
};

const USERS: User[] = [
  {
    id: "1",
    name: "Alice Johnson",
    email: "alice@example.com",
    role: "admin",
    status: "active",
  },
  {
    id: "2",
    name: "Bob Smith",
    email: "bob@example.com",
    role: "member",
    status: "active",
  },
  {
    id: "3",
    name: "Carol White",
    email: "carol@example.com",
    role: "viewer",
    status: "inactive",
  },
  {
    id: "4",
    name: "Dave Brown",
    email: "dave@example.com",
    role: "member",
    status: "active",
  },
  {
    id: "5",
    name: "Eve Davis",
    email: "eve@example.com",
    role: "viewer",
    status: "active",
  },
  {
    id: "6",
    name: "Frank Miller",
    email: "frank@example.com",
    role: "member",
    status: "inactive",
  },
];

const USER_FILTERS: DataTableFilter[] = [
  {
    columnId: "role",
    title: "Role",
    options: [
      { label: "Admin", value: "admin" },
      { label: "Member", value: "member" },
      { label: "Viewer", value: "viewer" },
    ],
  },
  {
    columnId: "status",
    title: "Status",
    options: [
      { label: "Active", value: "active" },
      { label: "Inactive", value: "inactive" },
    ],
  },
];

const STATUS_VARIANT: Record<User["status"], "success" | "ghost"> = {
  active: "success",
  inactive: "ghost",
};

const userColumns: ColumnDef<User>[] = [
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "email",
    header: "Email",
    cell: ({ row }) => (
      <span className="text-muted-foreground">{row.getValue("email")}</span>
    ),
  },
  {
    accessorKey: "role",
    header: "Role",
    cell: ({ row }) => (
      <span className="capitalize">{row.getValue("role")}</span>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue<User["status"]>("status");
      return (
        <Badge variant={STATUS_VARIANT[status]} className="capitalize">
          {status}
        </Badge>
      );
    },
  },
];

export function TablePage() {
  return (
    <ComponentDoc
      name="Table"
      description="Table primitives plus a data table with search, filters, selection and pagination."
      examples={[
        {
          title: "Full toolbar",
          description:
            "Search, filters, column picker, row selection and page sizes.",
          centered: false,
          preview: (
            <Table.Data
              columns={userColumns}
              data={USERS}
              sortable
              filterable
              filters={USER_FILTERS}
              columnToggle
              selectable
              paginated
              pageSize={4}
              pageSizeOptions={[4, 8]}
              searchPlaceholder="Search people"
              toolbar={
                <Button variant="outline" size="sm" leftIcon={<Download />}>
                  Export
                </Button>
              }
            />
          ),
          code: `const filters: DataTableFilter[] = [
  {
    columnId: "role",
    title: "Role",
    options: [
      { label: "Admin", value: "admin" },
      { label: "Member", value: "member" },
      { label: "Viewer", value: "viewer" },
    ],
  },
  {
    columnId: "status",
    title: "Status",
    options: [
      { label: "Active", value: "active" },
      { label: "Inactive", value: "inactive" },
    ],
  },
];

<Table.Data
  columns={columns}
  data={users}
  sortable
  filterable
  filters={filters}
  columnToggle
  selectable
  paginated
  pageSize={4}
  pageSizeOptions={[4, 8]}
  searchPlaceholder="Search people"
  toolbar={
    <Button variant="outline" size="sm" leftIcon={<Download />}>
      Export
    </Button>
  }
/>`,
        },
        {
          title: "Compact",
          description: "Tighter rows for dense screens.",
          centered: false,
          preview: (
            <Table.Data
              columns={userColumns}
              data={USERS}
              sortable
              density="compact"
            />
          ),
          code: `<Table.Data columns={columns} data={users} sortable density="compact" />`,
        },
        {
          title: "Data table",
          description: "Pass columns and data to Table.Data.",
          preview: <Table.Data columns={userColumns} data={USERS} />,
          code: `const columns: ColumnDef<User>[] = [
  { accessorKey: "name",   header: "Name"   },
  { accessorKey: "email",  header: "Email"  },
  { accessorKey: "role",   header: "Role"   },
  { accessorKey: "status", header: "Status",
    cell: ({ row }) => <Badge>{row.getValue("status")}</Badge> },
];

<Table.Data columns={columns} data={users} />`,
        },
        {
          title: "Sort and filter",
          description: "Add sortable and filterable.",
          preview: (
            <Table.Data
              columns={userColumns}
              data={USERS}
              sortable
              filterable
            />
          ),
          code: `<Table.Data
  columns={columns}
  data={users}
  sortable
  filterable
/>`,
        },
        {
          title: "Paginated",
          description: "Add paginated and set pageSize.",
          preview: (
            <Table.Data
              columns={userColumns}
              data={USERS}
              sortable
              paginated
              pageSize={3}
            />
          ),
          code: `<Table.Data
  columns={columns}
  data={users}
  sortable
  paginated
  pageSize={3}
/>`,
        },
        {
          title: "Primitives",
          description:
            "Compose Table.Header, Table.Body, and Table.Row for full control.",
          preview: (
            <Table>
              <Table.Header>
                <Table.Row>
                  <Table.Head>Name</Table.Head>
                  <Table.Head>Email</Table.Head>
                  <Table.Head>Status</Table.Head>
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {USERS.slice(0, 3).map((u) => (
                  <Table.Row key={u.id}>
                    <Table.Cell className="font-medium">{u.name}</Table.Cell>
                    <Table.Cell className="text-muted-foreground">
                      {u.email}
                    </Table.Cell>
                    <Table.Cell>
                      <Badge
                        variant={STATUS_VARIANT[u.status]}
                        className="capitalize"
                      >
                        {u.status}
                      </Badge>
                    </Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table>
          ),
          code: `<Table>
  <Table.Header>
    <Table.Row>
      <Table.Head>Name</Table.Head>
      <Table.Head>Status</Table.Head>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    {users.map((u) => (
      <Table.Row key={u.id}>
        <Table.Cell>{u.name}</Table.Cell>
        <Table.Cell><Badge>{u.status}</Badge></Table.Cell>
      </Table.Row>
    ))}
  </Table.Body>
</Table>`,
        },
      ]}
      props={[
        {
          name: "Table.Data › columns",
          type: "ColumnDef<TData>[]",
          required: true,
          description: "TanStack Table column definitions.",
        },
        {
          name: "Table.Data › data",
          type: "TData[]",
          required: true,
          description: "Array of row objects.",
        },
        {
          name: "Table.Data › sortable",
          type: "boolean",
          description: "Enables sorting from column headers.",
        },
        {
          name: "Table.Data › filterable",
          type: "boolean",
          description: "Shows a global search input.",
        },
        {
          name: "Table.Data › paginated",
          type: "boolean",
          description: "Adds Previous and Next page controls.",
        },
        {
          name: "Table.Data › pageSize",
          type: "number",
          default: "10",
          description: "Rows per page when paginated.",
        },
        {
          name: "Table.Data › pageSizeOptions",
          type: "number[]",
          description: "Page sizes offered in the footer.",
        },
        {
          name: "Table.Data › filters",
          type: "DataTableFilter[]",
          description: "Multi-select filters on row fields.",
        },
        {
          name: "Table.Data › columnToggle",
          type: "boolean",
          default: "false",
          description: "Adds a menu to show and hide columns.",
        },
        {
          name: "Table.Data › selectable",
          type: "boolean",
          default: "false",
          description: "Adds a checkbox column.",
        },
        {
          name: "Table.Data › onSelectionChange",
          type: "(rows: TData[]) => void",
          description: "Called with the selected rows.",
        },
        {
          name: "Table.Data › getRowId",
          type: "(row: TData, index: number) => string",
          description:
            "Keeps the selection on the same records when data is fetched again.",
        },
        {
          name: "Table.Data › density",
          type: '"default" | "compact"',
          default: '"default"',
          description: "Row height.",
        },
        {
          name: "Table.Data › toolbar",
          type: "ReactNode",
          description: "Extra toolbar content, placed at the end.",
        },
        {
          name: "Table.Data › searchPlaceholder",
          type: "string",
          default: '"Search"',
          description: "Placeholder of the search field.",
        },
        {
          name: "Table.Data › emptyMessage",
          type: "ReactNode",
          default: '"No results."',
          description: "Shown when no rows match.",
        },
      ]}
    />
  );
}
