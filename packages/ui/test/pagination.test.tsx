import { describe, expect, mock, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { getPaginationRange, Pagination } from "../src/components/pagination";

function Controlled({ initial = 1, pageCount = 10 }) {
  const [page, setPage] = React.useState(initial);
  return (
    <Pagination page={page} pageCount={pageCount} onPageChange={setPage} />
  );
}

describe("Pagination", () => {
  test("renders a labelled nav and marks the current page", () => {
    render(<Pagination page={5} pageCount={10} label="Results pages" />);
    expect(
      screen.getByRole("navigation", { name: "Results pages" }),
    ).toBeTruthy();
    const current = screen.getByRole("button", { name: "Go to page 5" });
    expect(current.getAttribute("aria-current")).toBe("page");
    expect(
      screen
        .getByRole("button", { name: "Go to page 4" })
        .hasAttribute("aria-current"),
    ).toBe(false);
    expect(screen.getAllByText("More pages").length).toBe(2);
  });

  test("clicking pages and arrows changes the page", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Controlled />);

    await user.click(screen.getByRole("button", { name: "Go to page 2" }));
    expect(
      screen
        .getByRole("button", { name: "Go to page 2" })
        .getAttribute("aria-current"),
    ).toBe("page");

    await user.click(screen.getByRole("button", { name: "Go to next page" }));
    expect(
      screen
        .getByRole("button", { name: "Go to page 3" })
        .getAttribute("aria-current"),
    ).toBe("page");

    await user.click(
      screen.getByRole("button", { name: "Go to previous page" }),
    );
    expect(
      screen
        .getByRole("button", { name: "Go to page 2" })
        .getAttribute("aria-current"),
    ).toBe("page");
  });

  test("keyboard activates a focused page button", async () => {
    const user = userEvent.setup({ delay: null });
    const onPageChange = mock((_p: number) => {});
    render(<Pagination page={1} pageCount={3} onPageChange={onPageChange} />);

    // Previous is disabled on page 1, so the first tab stop is page 1.
    await user.tab();
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Go to page 1" }),
    );
    await user.tab();
    await user.keyboard("{Enter}");
    expect(onPageChange).toHaveBeenCalledWith(2);
  });

  test("disables previous on the first page and next on the last", async () => {
    const user = userEvent.setup({ delay: null });
    const onPageChange = mock((_p: number) => {});
    const { rerender } = render(
      <Pagination page={1} pageCount={4} onPageChange={onPageChange} />,
    );
    const prev = screen.getByRole("button", { name: "Go to previous page" });
    expect((prev as HTMLButtonElement).disabled).toBe(true);
    await user.click(prev);

    rerender(<Pagination page={4} pageCount={4} onPageChange={onPageChange} />);
    const next = screen.getByRole("button", { name: "Go to next page" });
    expect((next as HTMLButtonElement).disabled).toBe(true);
    await user.click(next);

    // Clicking the current page is a no-op too.
    await user.click(screen.getByRole("button", { name: "Go to page 4" }));
    expect(onPageChange).not.toHaveBeenCalled();
  });

  test("showPageNumbers={false} renders only the arrows", () => {
    render(<Pagination page={2} pageCount={5} showPageNumbers={false} />);
    expect(screen.getAllByRole("button").length).toBe(2);
  });

  test("getPaginationRange collapses skipped runs", () => {
    expect(getPaginationRange({ page: 5, pageCount: 10 })).toEqual([
      1,
      "ellipsis",
      4,
      5,
      6,
      "ellipsis",
      10,
    ]);
    expect(getPaginationRange({ page: 1, pageCount: 3 })).toEqual([1, 2, 3]);
    expect(getPaginationRange({ page: 1, pageCount: 0 })).toEqual([]);
  });
});
