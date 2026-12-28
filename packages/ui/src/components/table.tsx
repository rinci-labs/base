import { cn } from "@rinci/utils";
import {
  type ColumnDef,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  type RowSelectionState,
  type SortingState,
  useReactTable,
  type VisibilityState,
} from "@tanstack/react-table";
import {
  ArrowDown,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  ChevronsUpDown,
  Columns3,
  ListFilter,
  Search,
  X,
} from "lucide-react";
import * as React from "react";
import { MOTION_INTERACTIVE } from "./_motion.js";
import { FOCUS_RING, inputVariants } from "./_styles.js";
import { Button } from "./button.js";
import { Checkbox } from "./checkbox.js";
import { DropdownMenu } from "./dropdown-menu.js";

export type { ColumnDef };

function TableRoot({
  className,
  ...props
}: React.HTMLAttributes<HTMLTableElement>) {
  return (
    <div className="w-full overflow-auto rounded-lg border border-border">
      <table
        className={cn("w-full caption-bottom text-sm", className)}
        {...props}
      />
    </div>
  );
}

function TableHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLTableSectionElement>) {
  return (
    <thead
      className={cn("[&_tr]:border-b [&_tr]:bg-muted/40", className)}
      {...props}
    />
  );
}

function TableBody({
  className,
  ...props
}: React.HTMLAttributes<HTMLTableSectionElement>) {
  return (
    <tbody className={cn("[&_tr:last-child]:border-0", className)} {...props} />
  );
}

function TableRow({
  className,
  ...props
}: React.HTMLAttributes<HTMLTableRowElement>) {
  return (
    <tr
      className={cn(
        "border-b border-border",
        MOTION_INTERACTIVE,
        "hover:bg-muted/40 data-[state=selected]:bg-muted/70",
        className,
      )}
      {...props}
    />
  );
}

function TableHead({
  className,
  ...props
}: React.ThHTMLAttributes<HTMLTableCellElement>) {
  return (
    <th
      className={cn(
        "h-9 px-3 text-left align-middle text-xs font-medium text-muted-foreground",
        "[&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
        className,
      )}
      {...props}
    />
  );
}

function TableCell({
  className,
  ...props
}: React.TdHTMLAttributes<HTMLTableCellElement>) {
  return (
    <td
      className={cn(
        "px-3 py-2.5 align-middle",
        "[&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
        className,
      )}
      {...props}
    />
  );
}

function TableCaption({
  className,
  ...props
}: React.HTMLAttributes<HTMLTableCaptionElement>) {
  return (
    <caption
      className={cn("mt-4 text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

export interface DataTableFilter {
  /** Key of the row field to filter on. */
  columnId: string;
  title: string;
  options: { label: string; value: string }[];
}

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  /**
   * A stable id for a row, such as its database id. Without it a selection
   * follows the row objects, so pass it when `data` is rebuilt with new objects.
   */
  getRowId?: (row: TData, index: number) => string;
  /** Enable column sorting */
  sortable?: boolean;
  /** Enable global filter (search) */
  filterable?: boolean;
  /** Enable pagination */
  paginated?: boolean;
  /** Rows per page. Default: 10 */
  pageSize?: number;
  /** Page sizes offered in the footer. Shown when there is more than one. */
  pageSizeOptions?: number[];
  /** Show row count + pagination controls */
  showFooter?: boolean;
  /** Add a checkbox column for selecting rows. */
  selectable?: boolean;
  /** Add a menu for showing and hiding columns. */
  columnToggle?: boolean;
  /** Multi-select filters on row fields, shown in the toolbar. */
  filters?: DataTableFilter[];
  /** Extra toolbar content, placed at the end. */
  toolbar?: React.ReactNode;
  searchPlaceholder?: string;
  emptyMessage?: React.ReactNode;
  density?: "default" | "compact";
  onSelectionChange?: (rows: TData[]) => void;
  className?: string;
}

const EMPTY_FILTERS: DataTableFilter[] = [];

function columnLabel(header: unknown, id: string): string {
  return typeof header === "string" ? header : id;
}

/**
 * Moves a selection of positions in `prev` to where the same row objects are in
 * `next`. A new object at the same position in a list of the same length counts
 * as an update of that row.
 */
function followRows<TData>(
  selection: RowSelectionState,
  prev: TData[],
  next: TData[],
): RowSelectionState {
  const selected = Object.keys(selection);
  if (selected.length === 0) return selection;

  const known = new Set<TData | undefined>(prev);
  const positions = new Map<TData | undefined, number>(
    next.map((row, index) => [row, index]),
  );
  const moved: RowSelectionState = {};
  for (const id of selected) {
    const index = Number(id);
    const position = positions.get(prev[index]);
    if (position !== undefined) moved[position] = true;
    else if (prev.length === next.length && !known.has(next[index]))
      moved[id] = true;
  }
  return moved;
}

function DataTable<TData, TValue>({
  columns,
  data,
  getRowId,
  sortable = false,
  filterable = false,
  paginated = false,
  pageSize = 10,
  pageSizeOptions,
  showFooter = true,
  selectable = false,
  columnToggle = false,
  filters = EMPTY_FILTERS,
  toolbar,
  searchPlaceholder = "Search",
  emptyMessage = "No results.",
  density = "default",
  onSelectionChange,
  className,
}: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({});
  const [globalFilter, setGlobalFilter] = React.useState("");
  const [facets, setFacets] = React.useState<Record<string, string[]>>({});
  const [pagination, setPagination] = React.useState({
    pageIndex: 0,
    pageSize,
  });

  const facetedData = React.useMemo(() => {
    const active = Object.entries(facets).filter(
      ([, values]) => values.length > 0,
    );
    if (active.length === 0) return data;
    return data.filter((row) =>
      active.every(([columnId, values]) =>
        values.includes(
          String((row as Record<string, unknown>)[columnId] ?? ""),
        ),
      ),
    );
  }, [data, facets]);

  // Default ids are positions, so new data needs the selection moved along.
  const [selectionData, setSelectionData] = React.useState(data);
  if (data !== selectionData) {
    setSelectionData(data);
    if (!getRowId)
      setRowSelection((current) => followRows(current, selectionData, data));
  }

  // Row ids come from the position in `data`, not in the faceted subset, so
  // a selection keeps pointing at the same row when a filter drops others.
  const rowIds = React.useMemo(
    () =>
      new Map(
        data.map((row, index) => [
          row,
          getRowId ? getRowId(row, index) : String(index),
        ]),
      ),
    [data, getRowId],
  );

  const allColumns = React.useMemo<ColumnDef<TData, TValue>[]>(() => {
    if (!selectable) return columns;
    const selectColumn: ColumnDef<TData, TValue> = {
      id: "__select",
      enableSorting: false,
      enableHiding: false,
      header: ({ table }) => (
        <Checkbox
          size="sm"
          aria-label="Select all rows on this page"
          isSelected={table.getIsAllPageRowsSelected()}
          isIndeterminate={table.getIsSomePageRowsSelected()}
          onChange={(value) => table.toggleAllPageRowsSelected(value)}
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          size="sm"
          aria-label="Select row"
          isSelected={row.getIsSelected()}
          onChange={(value) => row.toggleSelected(value)}
        />
      ),
    };
    return [selectColumn, ...columns];
  }, [columns, selectable]);

  const table = useReactTable({
    data: facetedData,
    columns: allColumns,
    getRowId: (row, index) => rowIds.get(row) ?? String(index),
    state: {
      sorting,
      columnVisibility,
      rowSelection,
      globalFilter,
      pagination,
    },
    onSortingChange: setSorting,
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    onGlobalFilterChange: setGlobalFilter,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    ...(sortable && { getSortedRowModel: getSortedRowModel() }),
    ...(filterable && { getFilteredRowModel: getFilteredRowModel() }),
    ...(paginated && { getPaginationRowModel: getPaginationRowModel() }),
    enableSorting: sortable,
    enableGlobalFilter: filterable,
    enableRowSelection: selectable,
  });

  const selectedRows = table.getFilteredSelectedRowModel().rows;
  const selectedCount = selectedRows.length;
  // Read from `data`: the table itself only knows the rows the facets let in.
  const selectedData = React.useMemo(
    () => data.filter((row) => rowSelection[rowIds.get(row) ?? ""]),
    [data, rowIds, rowSelection],
  );
  const selectedKey = JSON.stringify(
    selectedData.map((row) => rowIds.get(row)),
  );
  const notifySelection = React.useRef(() => {});
  notifySelection.current = () => {
    onSelectionChange?.(selectedData);
  };
  // Keyed on ids, so a parent that rebuilds `data` in response cannot loop.
  React.useEffect(() => notifySelection.current(), [selectedKey]);

  const currentPageSize = table.getState().pagination.pageSize;
  const pageSizes = [
    ...new Set([...(pageSizeOptions ?? []), pageSize, currentPageSize]),
  ].sort((a, b) => a - b);

  const activeFacetCount = Object.values(facets).reduce(
    (total, values) => total + values.length,
    0,
  );
  const hasFilters = globalFilter !== "" || activeFacetCount > 0;
  const rowCount = table.getFilteredRowModel().rows.length;
  const hideable = table.getAllLeafColumns().filter((col) => col.getCanHide());
  const hasToolbar =
    filterable || filters.length > 0 || columnToggle || Boolean(toolbar);
  const cellPadding = density === "compact" ? "py-1.5" : "py-2.5";

  const resetFilters = () => {
    setGlobalFilter("");
    setFacets({});
    setPagination((current) => ({ ...current, pageIndex: 0 }));
  };

  return (
    <div className={cn("min-w-0 space-y-3", className)}>
      {hasToolbar && (
        <div className="flex flex-wrap items-center gap-2">
          {filterable && (
            <div className="relative w-full sm:w-56">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground"
              />
              <input
                value={globalFilter}
                onChange={(e) => {
                  setGlobalFilter(e.target.value);
                  setPagination((current) => ({ ...current, pageIndex: 0 }));
                }}
                placeholder={searchPlaceholder}
                aria-label="Search table"
                type="text"
                inputMode="search"
                enterKeyHint="search"
                autoCapitalize="off"
                autoCorrect="off"
                spellCheck={false}
                className={cn(inputVariants({ size: "sm" }), "pl-8 pr-8")}
              />
              {globalFilter !== "" && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setGlobalFilter("")}
                  className={cn(
                    "absolute right-1.5 top-1/2 flex size-5 -translate-y-1/2 cursor-pointer items-center justify-center rounded-sm text-muted-foreground hover:text-foreground",
                    FOCUS_RING,
                  )}
                >
                  <X aria-hidden="true" className="size-3.5" />
                </button>
              )}
            </div>
          )}

          {filters.map((filter) => {
            const selected = facets[filter.columnId] ?? [];
            return (
              <DropdownMenu key={filter.columnId}>
                <DropdownMenu.Trigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-dashed"
                    leftIcon={<ListFilter />}
                  >
                    {filter.title}
                    {selected.length > 0 && (
                      <span className="rounded-sm bg-secondary px-1.5 text-[11px] tabular-nums text-secondary-foreground">
                        {selected.length}
                      </span>
                    )}
                  </Button>
                </DropdownMenu.Trigger>
                <DropdownMenu.Content
                  align="start"
                  menuProps={{
                    "aria-label": filter.title,
                    selectionMode: "multiple",
                    selectedKeys: new Set(selected),
                    onSelectionChange: (keys) => {
                      const next =
                        keys === "all"
                          ? filter.options.map((option) => option.value)
                          : [...keys].map(String);
                      setFacets((current) => ({
                        ...current,
                        [filter.columnId]: next,
                      }));
                      setPagination((current) => ({
                        ...current,
                        pageIndex: 0,
                      }));
                    },
                  }}
                >
                  {filter.options.map((option) => (
                    <DropdownMenu.Item key={option.value} id={option.value}>
                      {option.label}
                    </DropdownMenu.Item>
                  ))}
                </DropdownMenu.Content>
              </DropdownMenu>
            );
          })}

          {hasFilters && (
            <Button variant="ghost" size="sm" onPress={resetFilters}>
              Reset
            </Button>
          )}

          <div className="ml-auto flex items-center gap-2">
            {toolbar}
            {columnToggle && hideable.length > 0 && (
              <DropdownMenu>
                <DropdownMenu.Trigger asChild>
                  <Button variant="outline" size="sm" leftIcon={<Columns3 />}>
                    Columns
                  </Button>
                </DropdownMenu.Trigger>
                <DropdownMenu.Content
                  align="end"
                  menuProps={{
                    "aria-label": "Visible columns",
                    selectionMode: "multiple",
                    selectedKeys: new Set(
                      hideable
                        .filter((col) => col.getIsVisible())
                        .map((col) => col.id),
                    ),
                    onSelectionChange: (keys) => {
                      for (const col of hideable) {
                        col.toggleVisibility(
                          keys === "all" || keys.has(col.id),
                        );
                      }
                    },
                  }}
                >
                  {hideable.map((col) => (
                    <DropdownMenu.Item key={col.id} id={col.id}>
                      {columnLabel(col.columnDef.header, col.id)}
                    </DropdownMenu.Item>
                  ))}
                </DropdownMenu.Content>
              </DropdownMenu>
            )}
          </div>
        </div>
      )}

      <TableRoot>
        <TableHeader>
          {table.getHeaderGroups().map((hg) => (
            <TableRow key={hg.id} className="hover:bg-transparent">
              {hg.headers.map((header) => {
                const canSort = header.column.getCanSort();
                const sorted = header.column.getIsSorted();
                return (
                  <TableHead
                    key={header.id}
                    colSpan={header.colSpan}
                    className={cn(header.column.id === "__select" && "w-10")}
                    aria-sort={
                      sorted === "asc"
                        ? "ascending"
                        : sorted === "desc"
                          ? "descending"
                          : undefined
                    }
                  >
                    {header.isPlaceholder ? null : canSort ? (
                      <button
                        type="button"
                        className={cn(
                          "-ml-1.5 inline-flex h-7 cursor-pointer items-center gap-1 rounded-md px-1.5 font-medium text-muted-foreground hover:bg-accent hover:text-foreground",
                          sorted && "text-foreground",
                          MOTION_INTERACTIVE,
                          FOCUS_RING,
                        )}
                        onClick={header.column.getToggleSortingHandler()}
                      >
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                        {sorted === "asc" ? (
                          <ArrowUp aria-hidden="true" className="size-3.5" />
                        ) : sorted === "desc" ? (
                          <ArrowDown aria-hidden="true" className="size-3.5" />
                        ) : (
                          <ChevronsUpDown
                            aria-hidden="true"
                            className="size-3.5 opacity-40"
                          />
                        )}
                      </button>
                    ) : (
                      flexRender(
                        header.column.columnDef.header,
                        header.getContext(),
                      )
                    )}
                  </TableHead>
                );
              })}
            </TableRow>
          ))}
        </TableHeader>

        <TableBody>
          {table.getRowModel().rows.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow
                key={row.id}
                data-state={row.getIsSelected() ? "selected" : undefined}
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id} className={cellPadding}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow className="hover:bg-transparent">
              <TableCell
                colSpan={table.getVisibleLeafColumns().length}
                className="h-28 text-center"
              >
                <p className="text-muted-foreground">{emptyMessage}</p>
                {hasFilters && (
                  <Button
                    variant="link"
                    size="sm"
                    className="mt-1"
                    onPress={resetFilters}
                  >
                    Clear filters
                  </Button>
                )}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </TableRoot>

      {showFooter && (
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-sm text-muted-foreground">
          <span className="tabular-nums">
            {selectable && selectedCount > 0
              ? `${selectedCount} of ${rowCount} selected`
              : `${rowCount} ${rowCount === 1 ? "row" : "rows"}`}
          </span>
          {paginated && (
            <div className="flex items-center gap-3">
              {pageSizeOptions && pageSizeOptions.length > 1 && (
                <label className="flex items-center gap-2 text-xs">
                  Rows
                  <select
                    value={currentPageSize}
                    onChange={(e) => table.setPageSize(Number(e.target.value))}
                    className={cn(
                      "h-8 cursor-pointer rounded-md border border-input bg-background px-2 text-xs text-foreground shadow-xs",
                      FOCUS_RING,
                    )}
                  >
                    {pageSizes.map((size) => (
                      <option key={size} value={size}>
                        {size}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              <span className="text-xs tabular-nums">
                {table.getState().pagination.pageIndex + 1} /{" "}
                {Math.max(table.getPageCount(), 1)}
              </span>
              <div className="flex items-center gap-1">
                <Button
                  variant="outline"
                  size="icon-sm"
                  aria-label="Previous page"
                  onPress={() => table.previousPage()}
                  isDisabled={!table.getCanPreviousPage()}
                >
                  <ChevronLeft />
                </Button>
                <Button
                  variant="outline"
                  size="icon-sm"
                  aria-label="Next page"
                  onPress={() => table.nextPage()}
                  isDisabled={!table.getCanNextPage()}
                >
                  <ChevronRight />
                </Button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export const Table = Object.assign(TableRoot, {
  Header: TableHeader,
  Body: TableBody,
  Row: TableRow,
  Head: TableHead,
  Cell: TableCell,
  Caption: TableCaption,
  Data: DataTable,
});
