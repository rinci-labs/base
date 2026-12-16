import { describe, expect, mock, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { Textarea } from "../src/components/textarea";

describe("Textarea", () => {
  test("accepts typed text including new lines (uncontrolled)", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Textarea aria-label="Bio" />);
    const box = screen.getByRole("textbox", { name: "Bio" });

    await user.type(box, "Hello{Enter}world");

    expect((box as HTMLTextAreaElement).value).toBe("Hello\nworld");
  });

  test("controlled value follows state", async () => {
    const user = userEvent.setup({ delay: null });
    const onChange = mock(() => {});
    function Controlled() {
      const [value, setValue] = React.useState("a");
      return (
        <Textarea
          aria-label="Notes"
          value={value}
          onChange={(e) => {
            onChange();
            setValue(e.target.value.toUpperCase());
          }}
        />
      );
    }
    render(<Controlled />);
    const box = screen.getByRole("textbox", { name: "Notes" });

    await user.type(box, "bc");

    expect((box as HTMLTextAreaElement).value).toBe("ABC");
    expect(onChange).toHaveBeenCalledTimes(2);
  });

  test("is reachable with Tab", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Textarea aria-label="Bio" />);
    await user.tab();
    expect(document.activeElement).toBe(
      screen.getByRole("textbox", { name: "Bio" }),
    );
  });

  test("disabled ignores typing", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Textarea aria-label="Bio" disabled />);
    const box = screen.getByRole("textbox", { name: "Bio" });

    await user.type(box, "nope");

    expect((box as HTMLTextAreaElement).value).toBe("");
    expect((box as HTMLTextAreaElement).disabled).toBe(true);
  });

  test("error sets aria-invalid", () => {
    render(
      <>
        <Textarea aria-label="Bad" error />
        <Textarea aria-label="Good" />
      </>,
    );
    expect(
      screen.getByRole("textbox", { name: "Bad" }).getAttribute("aria-invalid"),
    ).toBe("true");
    expect(
      screen
        .getByRole("textbox", { name: "Good" })
        .hasAttribute("aria-invalid"),
    ).toBe(false);
  });

  test("forwards the ref to the textarea", () => {
    const ref = React.createRef<HTMLTextAreaElement>();
    render(<Textarea aria-label="Bio" ref={ref} />);
    expect<HTMLElement | null>(ref.current).toBe(
      screen.getByRole("textbox", { name: "Bio" }),
    );
  });
});
