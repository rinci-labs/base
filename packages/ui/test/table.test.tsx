import { describe, expect, mock, test } from "bun:test";
import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { type ColumnDef, Table } from "../src/components/table";

interface Person {
  name: string;
  role: string;
  status: string;
  age: number;
}

const PEOPLE: Person[] = [
  { name: "Ada", role: "Engineer", status: "active", age: 36 },
  { name: "Grace", role: "Admiral", status: "away", age: 45 },
  { name: "Linus", role: "Engineer", status: "active", age: 28 },
  { name: "Margaret", role: "Director", status: "offline", age: 52 },
  { name: "Ken", role: "Engineer", status: "away", age: 61 },
];

const COLUMNS: ColumnDef<Person>[] = [
  { accessorKey: "name", header: "Name" },
  { accessorKey: "role", header: "Role" },
  { accessorKey: "status", header: "Status" },
  { accessorKey: "age", header: "Age" },
];

const STATUS_FILTER = [
  {
    columnId: "status",
    title: "Status",
    options: [
      { label: "Active", value: "active" },
      { label: "Away", value: "away" },
      { label: "Offline", value: "offline" },
    ],
  },
];

/** First-column text of each body row, in order. */
function names() {
  const body = screen.getAllByRole("rowgroup")[1];
  if (!body) throw new Error("no tbody");
  return within(body)
    .getAllByRole("row")
    .map((row) => {
      const cells = within(row).getAllByRole("cell");
      const first = cells.find((c) => !c.querySelector("input"));
      return first?.textContent ?? "";
    });
}

function rowFor(name: string) {
  const row = screen.getByRole("cell", { name }).closest("tr");
  if (!row) throw new Error(`no row for ${name}`);
  return row;
}

describe("Table (static parts)", () => {
  test("renders a semantic table with caption", () => {
    render(
      <Table>
        <Table.Caption>Team</Table.Caption>
        <Table.Header>
          <Table.Row>
            <Table.Head>Name</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          <Table.Row>
            <Table.Cell>Ada</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table>,
    );
    const table = screen.getByRole("table", { name: "Team" });
    expect(
      within(table).getByRole("columnheader", { name: "Name" }),
    ).toBeTruthy();
    expect(within(table).getByRole("cell", { name: "Ada" })).toBeTruthy();
  });
});

describe("Table.Data", () => {
  test("renders headers, rows and a row count", () => {
    render(<Table.Data columns={COLUMNS} data={PEOPLE} />);
    expect(
      screen.getAllByRole("columnheader").map((h) => h.textContent),
    ).toEqual(["Name", "Role", "Status", "Age"]);
    expect(names()).toEqual(["Ada", "Grace", "Linus", "Margaret", "Ken"]);
    expect(screen.getByText("5 rows")).toBeTruthy();
    // Without sortable, headers are plain text, not buttons.
    expect(screen.queryByRole("button", { name: "Name" })).toBeNull();
  });

  test("search filters rows, can be cleared, and shows an empty state", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <Table.Data
        columns={COLUMNS}
        data={PEOPLE}
        filterable
        searchPlaceholder="Search people"
      />,
    );
    const search = screen.getByRole("textbox", { name: "Search table" });
    expect(search.getAttribute("placeholder")).toBe("Search people");

    await user.type(search, "engineer");
    expect(names()).toEqual(["Ada", "Linus", "Ken"]);
    expect(screen.getByText("3 rows")).toBeTruthy();

    await user.click(screen.getByRole("button", { name: "Clear search" }));
    expect((search as HTMLInputElement).value).toBe("");
    expect(names().length).toBe(5);

    await user.type(search, "zzz");
    expect(screen.getByText("No results.")).toBeTruthy();
    await user.click(screen.getByRole("button", { name: "Clear filters" }));
    expect((search as HTMLInputElement).value).toBe("");
    expect(names().length).toBe(5);
  });

  test("custom emptyMessage shows for empty data, without Clear filters", () => {
    render(
      <Table.Data columns={COLUMNS} data={[]} emptyMessage="Nobody here" />,
    );
    expect(screen.getByText("Nobody here")).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Clear filters" })).toBeNull();
    expect(
      screen.getByRole("cell", { name: "Nobody here" }).getAttribute("colspan"),
    ).toBe("4");
  });

  test("multi-select filters narrow rows and Reset clears them", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <Table.Data columns={COLUMNS} data={PEOPLE} filters={STATUS_FILTER} />,
    );
    await user.click(screen.getByRole("button", { name: "Status" }));
    const menu = await screen.findByRole("menu", { name: "Status" });
    await user.click(
      within(menu).getByRole("menuitemcheckbox", { name: "Away" }),
    );
    expect(names()).toEqual(["Grace", "Ken"]);

    await user.click(
      within(menu).getByRole("menuitemcheckbox", { name: "Offline" }),
    );
    expect(names()).toEqual(["Grace", "Margaret", "Ken"]);
    expect(
      within(menu)
        .getByRole("menuitemcheckbox", { name: "Away" })
        .getAttribute("aria-checked"),
    ).toBe("true");

    await user.keyboard("{Escape}");
    // The trigger shows how many values are active.
    expect(screen.getByRole("button", { name: /Status\s*2/ })).toBeTruthy();

    await user.click(screen.getByRole("button", { name: "Reset" }));
    expect(names().length).toBe(5);
    expect(screen.queryByRole("button", { name: "Reset" })).toBeNull();
  });

  test("sorting cycles ascending, descending and off with aria-sort", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Table.Data columns={COLUMNS} data={PEOPLE} sortable />);
    const header = () => screen.getByRole("columnheader", { name: "Name" });

    await user.click(screen.getByRole("button", { name: "Name" }));
    expect(header().getAttribute("aria-sort")).toBe("ascending");
    expect(names()).toEqual(["Ada", "Grace", "Ken", "Linus", "Margaret"]);

    await user.click(screen.getByRole("button", { name: "Name" }));
    expect(header().getAttribute("aria-sort")).toBe("descending");
    expect(names()).toEqual(["Margaret", "Linus", "Ken", "Grace", "Ada"]);

    await user.click(screen.getByRole("button", { name: "Name" }));
    expect(header().hasAttribute("aria-sort")).toBe(false);
    expect(names()).toEqual(["Ada", "Grace", "Linus", "Margaret", "Ken"]);
  });

  test("numeric columns sort descending first, by value", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Table.Data columns={COLUMNS} data={PEOPLE} sortable />);
    await user.click(screen.getByRole("button", { name: "Age" }));
    expect(
      screen
        .getByRole("columnheader", { name: "Age" })
        .getAttribute("aria-sort"),
    ).toBe("descending");
    expect(names()).toEqual(["Ken", "Margaret", "Grace", "Ada", "Linus"]);
  });

  test("sort headers work from the keyboard", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Table.Data columns={COLUMNS} data={PEOPLE} sortable />);
    await user.tab();
    await user.tab();
    expect(document.activeElement?.textContent).toBe("Role");
    await user.keyboard("{Enter}");
    expect(
      screen
        .getByRole("columnheader", { name: "Role" })
        .getAttribute("aria-sort"),
    ).toBe("ascending");
    expect(names()).toEqual(["Grace", "Margaret", "Ada", "Linus", "Ken"]);
    await user.keyboard(" ");
    expect(
      screen
        .getByRole("columnheader", { name: "Role" })
        .getAttribute("aria-sort"),
    ).toBe("descending");
  });

  test("column picker hides and shows columns", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Table.Data columns={COLUMNS} data={PEOPLE} columnToggle />);
    await user.click(screen.getByRole("button", { name: "Columns" }));
    // The menu is labelled by its trigger.
    const menu = await screen.findByRole("menu", { name: "Columns" });
    const role = within(menu).getByRole("menuitemcheckbox", { name: "Role" });
    expect(role.getAttribute("aria-checked")).toBe("true");

    await user.click(role);
    expect(screen.queryByRole("columnheader", { name: "Role" })).toBeNull();
    expect(screen.queryByRole("cell", { name: "Admiral" })).toBeNull();
    expect(
      within(menu)
        .getByRole("menuitemcheckbox", { name: "Role" })
        .getAttribute("aria-checked"),
    ).toBe("false");

    await user.click(
      within(menu).getByRole("menuitemcheckbox", { name: "Role" }),
    );
    expect(screen.getByRole("columnheader", { name: "Role" })).toBeTruthy();
  });

  test("row selection: single rows, select all, and onSelectionChange", async () => {
    const onSelectionChange = mock((_rows: Person[]) => {});
    const user = userEvent.setup({ delay: null });
    render(
      <Table.Data
        columns={COLUMNS}
        data={PEOPLE}
        selectable
        onSelectionChange={onSelectionChange}
      />,
    );
    const rowBox = (name: string) =>
      within(rowFor(name)).getByRole("checkbox", { name: "Select row" });

    await user.click(rowBox("Grace"));
    expect((rowBox("Grace") as HTMLInputElement).checked).toBe(true);
    expect(rowFor("Grace").getAttribute("data-state")).toBe("selected");
    expect(screen.getByText("1 of 5 selected")).toBeTruthy();
    expect(onSelectionChange.mock.calls.at(-1)?.[0].map((p) => p.name)).toEqual(
      ["Grace"],
    );

    const all = screen.getByRole("checkbox", {
      name: "Select all rows on this page",
    });
    // Some rows selected: the header box is indeterminate.
    expect((all as HTMLInputElement).indeterminate).toBe(true);

    await user.click(all);
    expect(screen.getByText("5 of 5 selected")).toBeTruthy();
    expect(onSelectionChange.mock.calls.at(-1)?.[0].length).toBe(5);

    await user.click(all);
    expect(screen.getByText("5 rows")).toBeTruthy();
    expect(onSelectionChange.mock.calls.at(-1)?.[0]).toEqual([]);
  });

  test("selection stays on the same person when a filter changes the rows", async () => {
    const onSelectionChange = mock((_rows: Person[]) => {});
    const user = userEvent.setup({ delay: null });
    render(
      <Table.Data
        columns={COLUMNS}
        data={PEOPLE}
        selectable
        filters={STATUS_FILTER}
        onSelectionChange={onSelectionChange}
      />,
    );
    await user.click(
      within(rowFor("Ken")).getByRole("checkbox", { name: "Select row" }),
    );
    expect(onSelectionChange.mock.calls.at(-1)?.[0].map((p) => p.name)).toEqual(
      ["Ken"],
    );

    await user.click(screen.getByRole("button", { name: "Status" }));
    const menu = await screen.findByRole("menu", { name: "Status" });
    await user.click(
      within(menu).getByRole("menuitemcheckbox", { name: "Away" }),
    );
    await user.keyboard("{Escape}");

    expect(names()).toEqual(["Grace", "Ken"]);
    const ken = within(rowFor("Ken")).getByRole("checkbox", {
      name: "Select row",
    });
    const grace = within(rowFor("Grace")).getByRole("checkbox", {
      name: "Select row",
    });
    expect((ken as HTMLInputElement).checked).toBe(true);
    expect((grace as HTMLInputElement).checked).toBe(false);
    expect(onSelectionChange.mock.calls.at(-1)?.[0].map((p) => p.name)).toEqual(
      ["Ken"],
    );
  });

  const rowBox = (name: string) =>
    within(rowFor(name)).getByRole("checkbox", {
      name: "Select row",
    }) as HTMLInputElement;

  test("selection stays on the same person when data changes", async () => {
    const onSelectionChange = mock((_rows: Person[]) => {});
    const user = userEvent.setup({ delay: null });
    const table = (data: Person[]) => (
      <Table.Data
        columns={COLUMNS}
        data={data}
        selectable
        onSelectionChange={onSelectionChange}
      />
    );
    const last = () =>
      onSelectionChange.mock.calls.at(-1)?.[0].map((p) => p.name);
    const { rerender } = render(table(PEOPLE));
    await user.click(rowBox("Ada"));
    await user.click(rowBox("Grace"));

    const withoutAda = PEOPLE.slice(1);
    // the table resets its page a microtask after new data
    await act(async () => rerender(table(withoutAda)));
    expect(rowBox("Grace").checked).toBe(true);
    expect(rowBox("Linus").checked).toBe(false);
    expect(last()).toEqual(["Grace"]);

    // An edited row is a new object in the same place.
    const calls = onSelectionChange.mock.calls.length;
    await act(async () =>
      rerender(
        table(
          withoutAda.map((p) => (p.name === "Grace" ? { ...p, age: 46 } : p)),
        ),
      ),
    );
    expect(rowBox("Grace").checked).toBe(true);
    expect(onSelectionChange).toHaveBeenCalledTimes(calls);
  });

  test("getRowId keeps the selection when data is rebuilt", async () => {
    const onSelectionChange = mock((_rows: Person[]) => {});
    const user = userEvent.setup({ delay: null });
    const table = (data: Person[]) => (
      <Table.Data
        columns={COLUMNS}
        data={data.map((person) => ({ ...person }))}
        getRowId={(person) => person.name}
        selectable
        onSelectionChange={onSelectionChange}
      />
    );
    const { rerender } = render(table(PEOPLE));
    await user.click(rowBox("Ada"));
    await user.click(rowBox("Grace"));

    await act(async () => rerender(table(PEOPLE.slice(1))));
    expect(rowBox("Grace").checked).toBe(true);
    expect(rowBox("Linus").checked).toBe(false);
    expect(onSelectionChange.mock.calls.at(-1)?.[0].map((p) => p.name)).toEqual(
      ["Grace"],
    );
  });

  test("onSelectionChange includes rows that a filter hides", async () => {
    const onSelectionChange = mock((_rows: Person[]) => {});
    const user = userEvent.setup({ delay: null });
    render(
      <Table.Data
        columns={COLUMNS}
        data={PEOPLE}
        selectable
        filters={STATUS_FILTER}
        onSelectionChange={onSelectionChange}
      />,
    );
    await user.click(rowBox("Ada"));
    await user.click(screen.getByRole("button", { name: "Status" }));
    const menu = await screen.findByRole("menu", { name: "Status" });
    await user.click(
      within(menu).getByRole("menuitemcheckbox", { name: "Away" }),
    );
    await user.keyboard("{Escape}");
    await user.click(rowBox("Grace"));
    expect(onSelectionChange.mock.calls.at(-1)?.[0].map((p) => p.name)).toEqual(
      ["Ada", "Grace"],
    );
  });

  test("the page size select offers the current size", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <Table.Data
        columns={COLUMNS}
        data={PEOPLE}
        paginated
        pageSize={1}
        pageSizeOptions={[2, 4]}
      />,
    );
    const select = screen.getByRole("combobox", {
      name: /Rows/,
    }) as HTMLSelectElement;
    expect(select.value).toBe("1");
    await user.selectOptions(select, "2");
    expect(names()).toEqual(["Ada", "Grace"]);
  });

  test("pagination pages through rows and disables the ends", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <Table.Data columns={COLUMNS} data={PEOPLE} paginated pageSize={2} />,
    );
    const prev = screen.getByRole("button", { name: "Previous page" });
    const next = screen.getByRole("button", { name: "Next page" });
    expect(names()).toEqual(["Ada", "Grace"]);
    expect(screen.getByText("1 / 3")).toBeTruthy();
    expect(prev.hasAttribute("disabled")).toBe(true);

    await user.click(next);
    expect(names()).toEqual(["Linus", "Margaret"]);
    await user.click(next);
    expect(names()).toEqual(["Ken"]);
    expect(screen.getByText("3 / 3")).toBeTruthy();
    expect(next.hasAttribute("disabled")).toBe(true);

    await user.click(prev);
    expect(names()).toEqual(["Linus", "Margaret"]);
    // The count reflects all rows, not just the page.
    expect(screen.getByText("5 rows")).toBeTruthy();
  });

  test("page size options change rows per page", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <Table.Data
        columns={COLUMNS}
        data={PEOPLE}
        paginated
        pageSize={2}
        pageSizeOptions={[2, 4]}
      />,
    );
    const select = screen.getByRole("combobox", { name: /Rows/ });
    expect((select as HTMLSelectElement).value).toBe("2");
    await user.selectOptions(select, "4");
    expect(names()).toEqual(["Ada", "Grace", "Linus", "Margaret"]);
    expect(screen.getByText("1 / 2")).toBeTruthy();
  });

  test("searching from a later page jumps back to page one", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <Table.Data
        columns={COLUMNS}
        data={PEOPLE}
        paginated
        pageSize={2}
        filterable
      />,
    );
    await user.click(screen.getByRole("button", { name: "Next page" }));
    await user.click(screen.getByRole("button", { name: "Next page" }));
    expect(names()).toEqual(["Ken"]);

    await user.type(screen.getByRole("textbox", { name: "Search table" }), "a");
    expect(screen.getByText(/^1 \//)).toBeTruthy();
    expect(names()).toEqual(["Ada", "Grace"]);
  });

  test("clearing the search from a later page goes back to page one", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <Table.Data
        columns={COLUMNS}
        data={PEOPLE}
        paginated
        pageSize={1}
        filterable
      />,
    );
    const search = screen.getByRole("textbox", { name: "Search table" });
    await user.type(search, "engineer");
    await user.click(screen.getByRole("button", { name: "Next page" }));
    expect(screen.getByText("2 / 3")).toBeTruthy();

    await user.click(screen.getByRole("button", { name: "Clear search" }));
    expect(screen.getByText("1 / 5")).toBeTruthy();
    expect(names()).toEqual(["Ada"]);
  });
});
