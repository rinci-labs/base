import { describe, expect, mock, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { Tree } from "../src/components/tree";

type TreeRootProps = React.ComponentProps<typeof Tree>;

function Example(props: Partial<TreeRootProps>) {
  return (
    <Tree aria-label="Files" {...props}>
      <Tree.Item id="src" textValue="src">
        <Tree.ItemContent>src</Tree.ItemContent>
        <Tree.Item id="index" textValue="index.ts">
          <Tree.ItemContent>index.ts</Tree.ItemContent>
        </Tree.Item>
        <Tree.Item id="app" textValue="app.tsx">
          <Tree.ItemContent>app.tsx</Tree.ItemContent>
        </Tree.Item>
      </Tree.Item>
      <Tree.Item id="readme" textValue="README.md">
        <Tree.ItemContent>README.md</Tree.ItemContent>
      </Tree.Item>
    </Tree>
  );
}

function row(name: string) {
  return screen.getByRole("row", { name });
}

describe("Tree", () => {
  test("renders a treegrid with collapsed parents", () => {
    render(<Example />);
    expect(screen.getByRole("treegrid", { name: "Files" })).toBeTruthy();
    expect(row("src").getAttribute("aria-expanded")).toBe("false");
    expect(row("src").getAttribute("aria-level")).toBe("1");
    expect(screen.queryByRole("row", { name: "index.ts" })).toBeNull();
    // Leaf rows carry no expanded state.
    expect(row("README.md").hasAttribute("aria-expanded")).toBe(false);
  });

  test("the chevron button expands and collapses a parent", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Example />);
    const chevron = screen.getByRole("button", { name: /expand|collapse/i });
    await user.click(chevron);
    expect(row("src").getAttribute("aria-expanded")).toBe("true");
    expect(row("index.ts").getAttribute("aria-level")).toBe("2");

    await user.click(chevron);
    expect(row("src").getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByRole("row", { name: "index.ts" })).toBeNull();
  });

  test("arrow keys move focus, expand and collapse", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Example />);
    await user.tab();
    expect(document.activeElement).toBe(row("src"));

    await user.keyboard("{ArrowRight}");
    expect(row("src").getAttribute("aria-expanded")).toBe("true");

    await user.keyboard("{ArrowDown}");
    expect(document.activeElement).toBe(row("index.ts"));

    await user.keyboard("{ArrowLeft}");
    expect(document.activeElement).toBe(row("src"));
    await user.keyboard("{ArrowLeft}");
    expect(row("src").getAttribute("aria-expanded")).toBe("false");
  });

  test("controlled expandedKeys and onExpandedChange", async () => {
    const onExpandedChange = mock((_keys: Set<React.Key>) => {});
    const user = userEvent.setup({ delay: null });
    const { rerender } = render(
      <Example expandedKeys={[]} onExpandedChange={onExpandedChange} />,
    );
    await user.click(screen.getByRole("button", { name: /expand|collapse/i }));
    expect([...(onExpandedChange.mock.calls[0]?.[0] ?? [])]).toEqual(["src"]);
    expect(row("src").getAttribute("aria-expanded")).toBe("false");

    rerender(
      <Example expandedKeys={["src"]} onExpandedChange={onExpandedChange} />,
    );
    expect(row("src").getAttribute("aria-expanded")).toBe("true");
  });

  test("selection marks rows and reports keys", async () => {
    const user = userEvent.setup({ delay: null });
    const onSelectionChange = mock((_keys: Iterable<React.Key>) => {});
    render(
      <Example
        selectionMode="single"
        defaultExpandedKeys={["src"]}
        onSelectionChange={onSelectionChange}
      />,
    );
    await user.click(row("app.tsx"));
    expect(row("app.tsx").getAttribute("aria-selected")).toBe("true");
    expect([...(onSelectionChange.mock.calls[0]?.[0] ?? [])]).toEqual(["app"]);
  });

  test("the visible part of a row shows focus, selection and disabled", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Example selectionMode="single" disabledKeys={["readme"]} />);
    const look = (name: string) =>
      row(name).querySelector(".rounded-md")!.classList;

    expect(look("README.md").contains("opacity-50")).toBe(true);
    expect(look("src").contains("opacity-50")).toBe(false);
    expect(look("src").contains("ring-2")).toBe(false);
    expect(look("src").contains("bg-accent")).toBe(false);

    await user.tab();
    expect(look("src").contains("ring-2")).toBe(true);
    await user.keyboard(" ");
    expect(row("src").getAttribute("aria-selected")).toBe("true");
    expect(look("src").contains("bg-accent")).toBe(true);
  });

  test("disabled items cannot be selected or focused", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <Example
        selectionMode="single"
        disabledKeys={["readme"]}
        disabledBehavior="all"
      />,
    );
    const readme = row("README.md");
    expect(readme.getAttribute("aria-disabled")).toBe("true");
    await user.click(readme);
    expect(readme.getAttribute("aria-selected")).not.toBe("true");
    expect(document.activeElement).not.toBe(readme);
  });
});
