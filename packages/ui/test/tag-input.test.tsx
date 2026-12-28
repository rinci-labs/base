import { describe, expect, mock, test } from "bun:test";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { TagInput } from "../src/components/tag-input";

function tags() {
  return screen
    .queryAllByRole("button", { name: /^Remove / })
    .map((b) => b.getAttribute("aria-label")?.replace("Remove ", ""));
}

describe("TagInput", () => {
  test("adds tags with Enter and comma, trims, and skips duplicates", async () => {
    const onChange = mock((_t: string[]) => {});
    const user = userEvent.setup({ delay: null });
    render(<TagInput placeholder="Add tag" onChange={onChange} />);
    const input = screen.getByPlaceholderText("Add tag");

    await user.type(input, "  react {Enter}vue,react{Enter}");

    expect(tags()).toEqual(["react", "vue"]);
    expect(onChange).toHaveBeenLastCalledWith(["react", "vue"]);
    // The rejected duplicate stays in the input so the user can see it.
    expect((input as HTMLInputElement).value).toBe("react");
  });

  test("Backspace on an empty input removes the last tag; the X removes one", async () => {
    const user = userEvent.setup({ delay: null });
    render(<TagInput placeholder="Add tag" />);
    const input = screen.getByPlaceholderText("Add tag");
    await user.type(input, "a{Enter}b{Enter}c{Enter}");

    await user.keyboard("{Backspace}");
    expect(tags()).toEqual(["a", "b"]);

    await user.click(screen.getByRole("button", { name: "Remove a" }));
    expect(tags()).toEqual(["b"]);
  });

  test("blur commits the pending text", async () => {
    const user = userEvent.setup({ delay: null });
    render(<TagInput placeholder="Add tag" />);
    await user.type(screen.getByPlaceholderText("Add tag"), "pending");
    await user.tab();
    expect(tags()).toEqual(["pending"]);
  });

  test("transform can rewrite or reject a tag", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <TagInput
        placeholder="Add tag"
        transform={(t) => (t.startsWith("x") ? null : t.toLowerCase())}
      />,
    );
    await user.type(
      screen.getByPlaceholderText("Add tag"),
      "Hi{Enter}xx{Enter}",
    );
    expect(tags()).toEqual(["hi"]);
  });

  test("controlled value is rendered and only changes through the parent", async () => {
    const user = userEvent.setup({ delay: null });
    function Controlled() {
      const [value, setValue] = React.useState(["one"]);
      return (
        <TagInput
          placeholder="Add tag"
          value={value}
          onChange={(next) => setValue(next.slice(-2))}
        />
      );
    }
    render(<Controlled />);
    expect(tags()).toEqual(["one"]);
    const input = screen.getByRole("textbox");
    await user.type(input, "two{Enter}three{Enter}");
    expect(tags()).toEqual(["two", "three"]);
  });

  test("max stops adding but keeps the input usable for removing", async () => {
    const user = userEvent.setup({ delay: null });
    render(<TagInput placeholder="Add tag" max={2} />);
    const input = screen.getByRole("textbox");
    await user.type(input, "a{Enter}b{Enter}");
    expect(tags()).toEqual(["a", "b"]);

    // Focus stays on the input once the limit is hit.
    expect(document.activeElement).toBe(input);
    await user.type(input, "c{Enter}");
    expect(tags()).toEqual(["a", "b"]);

    // First Backspace clears the rejected "c", the second removes "b".
    expect((input as HTMLInputElement).disabled).toBe(false);
    await user.keyboard("{Backspace}{Backspace}");
    expect(tags()).toEqual(["a"]);
  });

  test("removing a tag by keyboard moves focus to the input", async () => {
    const user = userEvent.setup({ delay: null });
    render(<TagInput />);
    const input = screen.getByRole("textbox");
    await user.type(input, "a{Enter}");
    await user.tab({ shift: true });
    expect(
      document.activeElement ===
        screen.getByRole("button", { name: "Remove a" }),
    ).toBe(true);
    await user.keyboard("{Enter}");
    expect(tags()).toEqual([]);
    expect(document.activeElement === input).toBe(true);
  });

  test("the Enter that confirms an IME composition adds no tag", async () => {
    const user = userEvent.setup({ delay: null });
    render(<TagInput />);
    const input = screen.getByRole("textbox");
    await user.type(input, "nihon");
    fireEvent.keyDown(input, { key: "Enter", isComposing: true });
    fireEvent.keyDown(input, { key: "Enter", keyCode: 229 });
    expect(tags()).toEqual([]);
    await user.keyboard("{Enter}");
    expect(tags()).toEqual(["nihon"]);
  });

  test("a disabled field is not submitted", () => {
    const { container } = render(
      <form>
        <TagInput disabled name="tags" value={["a"]} />
      </form>,
    );
    const data = new FormData(container.querySelector("form")!);
    expect(data.has("tags")).toBe(false);
  });

  test("disabled blocks typing and hides remove buttons", async () => {
    const user = userEvent.setup({ delay: null });
    render(<TagInput value={["locked"]} disabled />);
    const input = screen.getByRole("textbox");
    await user.type(input, "new{Enter}");
    expect((input as HTMLInputElement).disabled).toBe(true);
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.getByRole("group").getAttribute("aria-disabled")).toBe(
      "true",
    );
  });

  test("error marks the field invalid and name writes a hidden value", async () => {
    const user = userEvent.setup({ delay: null });
    const { container } = render(<TagInput error name="tags" />);
    await user.type(screen.getByRole("textbox"), "a{Enter}");
    expect(screen.getByRole("textbox").getAttribute("aria-invalid")).toBe(
      "true",
    );
    const hidden = container.querySelector<HTMLInputElement>(
      'input[type="hidden"][name="tags"]',
    );
    expect(hidden?.value).toBe('["a"]');
  });
});
