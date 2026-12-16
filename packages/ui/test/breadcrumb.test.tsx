import { describe, expect, mock, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Breadcrumb } from "../src/components/breadcrumb";

function Trail({ onAction }: { onAction?: () => void }) {
  return (
    <nav aria-label="Breadcrumb">
      <Breadcrumb>
        <Breadcrumb.Item>
          <Breadcrumb.Link href="/">Home</Breadcrumb.Link>
        </Breadcrumb.Item>
        <Breadcrumb.Item>
          <Breadcrumb.Ellipsis />
        </Breadcrumb.Item>
        <Breadcrumb.Item>
          <Breadcrumb.Link
            href="/docs"
            {...(onAction ? { onPress: onAction } : {})}
          >
            Docs
          </Breadcrumb.Link>
        </Breadcrumb.Item>
        <Breadcrumb.Item>
          <Breadcrumb.Link>Button</Breadcrumb.Link>
        </Breadcrumb.Item>
      </Breadcrumb>
    </nav>
  );
}

describe("Breadcrumb", () => {
  test("renders an ordered list of links with the last as the current page", () => {
    render(<Trail />);
    const nav = screen.getByRole("navigation", { name: "Breadcrumb" });
    expect(nav.querySelector("ol")).toBeTruthy();
    expect(screen.getAllByRole("listitem")).toHaveLength(4);
    expect(
      screen.getByRole("link", { name: "Home" }).getAttribute("href"),
    ).toBe("/");
    const current = screen.getByText("Button");
    expect(current.getAttribute("aria-current")).toBe("page");
    expect(
      screen.getByRole("link", { name: "Docs" }).hasAttribute("aria-current"),
    ).toBe(false);
  });

  test("links are reachable with Tab and activate on press", async () => {
    const onAction = mock(() => {});
    const user = userEvent.setup({ delay: null });
    render(<Trail onAction={onAction} />);
    await user.tab();
    expect(document.activeElement).toBe(
      screen.getByRole("link", { name: "Home" }),
    );
    await user.tab();
    expect(document.activeElement).toBe(
      screen.getByRole("link", { name: "Docs" }),
    );
    await user.click(screen.getByRole("link", { name: "Docs" }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });

  test("the ellipsis has an accessible label", () => {
    render(<Trail />);
    expect(screen.getByText("More")).toBeTruthy();
  });

  test("Breadcrumb.Page marks the current crumb", () => {
    render(
      <Breadcrumb>
        <Breadcrumb.Item>
          <Breadcrumb.Link href="/">Home</Breadcrumb.Link>
        </Breadcrumb.Item>
        <Breadcrumb.Item>
          <Breadcrumb.Page>Settings</Breadcrumb.Page>
        </Breadcrumb.Item>
      </Breadcrumb>,
    );
    expect(screen.getByText("Settings").getAttribute("aria-current")).toBe(
      "page",
    );
  });
});
