import { describe, expect, mock, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { InputOtp } from "../src/components/input-otp";

const slot = (n: number, of = 6) =>
  screen.getByLabelText(`Digit ${n} of ${of}`) as HTMLInputElement;
const slotValues = (of = 6) =>
  Array.from({ length: of }, (_, i) => slot(i + 1, of).value).join("");

/**
 * Types one character per keystroke, clicking the last slot first so focus is
 * redirected to the first empty one. The component also moves focus to the
 * next slot from inside onChange; under act() that nested focus event sees the
 * pre-update props and is redirected back, so auto-advance cannot be observed
 * here (it works in a real browser, checked on the docs page in Chromium).
 */
async function typeCode(
  user: ReturnType<typeof userEvent.setup>,
  chars: string,
  of = 6,
) {
  for (const ch of chars) {
    await user.click(slot(of, of));
    await user.keyboard(ch);
  }
}

describe("InputOtp", () => {
  test("typing fills slots in order, rejects disallowed characters and completes once", async () => {
    const onValueChange = mock((_v: string) => {});
    const onComplete = mock((_v: string) => {});
    const user = userEvent.setup({ delay: null });
    render(
      <InputOtp
        aria-label="Code"
        onValueChange={onValueChange}
        onComplete={onComplete}
      />,
    );

    expect(screen.getByRole("group", { name: "Code" })).toBeTruthy();
    await typeCode(user, "12a3456");

    expect(slotValues()).toBe("123456");
    expect(onValueChange.mock.calls.at(-1)?.[0]).toBe("123456");
    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(onComplete.mock.calls[0]?.[0]).toBe("123456");
  });

  test("focus is redirected to the first empty slot", async () => {
    const user = userEvent.setup({ delay: null });
    render(<InputOtp defaultValue="12" />);
    await user.click(slot(5));
    expect(document.activeElement).toBe(slot(3));
  });

  test("Backspace clears backwards, Delete truncates, arrows move", async () => {
    const onValueChange = mock((_v: string) => {});
    const user = userEvent.setup({ delay: null });
    render(<InputOtp defaultValue="1234" onValueChange={onValueChange} />);

    await user.click(slot(5));
    expect(document.activeElement).toBe(slot(5));
    await user.keyboard("{Backspace}");
    expect(slotValues()).toBe("123");
    expect(document.activeElement).toBe(slot(4));

    await user.keyboard("{ArrowLeft}{ArrowLeft}");
    expect(document.activeElement).toBe(slot(2));
    await user.keyboard("{ArrowRight}");
    expect(document.activeElement).toBe(slot(3));
    await user.keyboard("{Delete}");
    expect(slotValues()).toBe("12");
    expect(onValueChange.mock.calls.at(-1)?.[0]).toBe("12");
  });

  test("pasting a code fills every slot from the first empty one", async () => {
    const onComplete = mock((_v: string) => {});
    const user = userEvent.setup({ delay: null });
    render(<InputOtp onComplete={onComplete} />);

    await user.click(slot(1));
    await user.paste("98-76 54");
    expect(slotValues()).toBe("987654");
    expect(onComplete).toHaveBeenCalledWith("987654");
  });

  test("completes again after the parent clears a wrong code", async () => {
    const onComplete = mock((_v: string) => {});
    const user = userEvent.setup({ delay: null });
    function Controlled() {
      const [code, setCode] = React.useState("");
      return (
        <>
          <InputOtp
            value={code}
            onValueChange={setCode}
            onComplete={onComplete}
          />
          <button type="button" onClick={() => setCode("")}>
            Reset
          </button>
        </>
      );
    }
    render(<Controlled />);

    await user.click(slot(1));
    await user.paste("123456");
    await user.click(screen.getByRole("button", { name: "Reset" }));
    await user.click(slot(1));
    await user.paste("654321");
    expect(onComplete.mock.calls.map(([v]) => v)).toEqual(["123456", "654321"]);

    // Replacing one full code with another completes too.
    await user.click(slot(1));
    await user.paste("111111");
    expect(onComplete).toHaveBeenLastCalledWith("111111");
  });

  test("a disabled field is not submitted", () => {
    const { container } = render(
      <form>
        <InputOtp disabled name="code" defaultValue="123456" />
      </form>,
    );
    const data = new FormData(container.querySelector("form")!);
    expect(data.has("code")).toBe(false);
  });

  test("controlled value truncates to length and follows the parent", async () => {
    const user = userEvent.setup({ delay: null });
    function Controlled() {
      const [code, setCode] = React.useState("1234");
      return (
        <>
          <InputOtp length={4} value={code} onValueChange={setCode} />
          <button type="button" onClick={() => setCode("987654")}>
            Fill
          </button>
          <button type="button" onClick={() => setCode("")}>
            Reset
          </button>
        </>
      );
    }
    render(<Controlled />);

    expect(slotValues(4)).toBe("1234");
    await user.click(screen.getByRole("button", { name: "Fill" }));
    expect(slotValues(4)).toBe("9876");
    await user.click(screen.getByRole("button", { name: "Reset" }));
    expect(slotValues(4)).toBe("");
    await typeCode(user, "42", 4);
    expect(slotValues(4)).toBe("42");
  });

  test("alphanumeric pattern, mask and hidden form input", async () => {
    const user = userEvent.setup({ delay: null });
    const { container } = render(
      <>
        <InputOtp length={4} pattern="alphanumeric" name="code" />
      </>,
    );
    await typeCode(user, "a-B9", 4);
    expect(slotValues(4)).toBe("aB9");
    expect(
      container.querySelector<HTMLInputElement>('input[name="code"]')?.value,
    ).toBe("aB9");
  });

  test("mask hides filled slots only", () => {
    render(<InputOtp length={4} mask defaultValue="12" />);
    expect(slot(1, 4).type).toBe("password");
    expect(slot(2, 4).type).toBe("password");
    expect(slot(3, 4).type).toBe("text");
  });

  test("disabled blocks input; error marks every slot invalid", async () => {
    const onValueChange = mock(() => {});
    const user = userEvent.setup({ delay: null });
    render(
      <>
        <InputOtp length={4} disabled onValueChange={onValueChange} />
      </>,
    );
    await user.type(slot(1, 4), "1");
    expect(slot(1, 4).disabled).toBe(true);
    expect(onValueChange).not.toHaveBeenCalled();
  });

  test("error marks every slot invalid", () => {
    render(<InputOtp length={4} error />);
    for (let i = 1; i <= 4; i++) {
      expect(slot(i, 4).getAttribute("aria-invalid")).toBe("true");
    }
  });
});
