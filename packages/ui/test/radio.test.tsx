import { describe, expect, mock, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { Radio } from "../src/components/radio";

function Roles(props: React.ComponentProps<typeof Radio>) {
  return (
    <Radio aria-label="Role" {...props}>
      <Radio.Item value="admin" label="Admin" />
      <Radio.Item value="member" label="Member" description="Can edit" />
      <Radio.Item value="guest">Guest</Radio.Item>
    </Radio>
  );
}

describe("Radio", () => {
  test("renders a labelled radiogroup with the default selection", () => {
    render(<Roles defaultValue="member" />);
    expect(screen.getByRole("radiogroup", { name: "Role" })).toBeTruthy();
    expect(
      (screen.getByRole("radio", { name: /Member/ }) as HTMLInputElement)
        .checked,
    ).toBe(true);
    expect(screen.getByRole("radio", { name: "Guest" })).toBeTruthy();
  });

  test("clicking selects and calls onChange and onValueChange", async () => {
    const user = userEvent.setup({ delay: null });
    const onChange = mock((_v: string) => {});
    const onValueChange = mock((_v: string) => {});
    render(
      <Roles
        defaultValue="member"
        onChange={onChange}
        onValueChange={onValueChange}
      />,
    );

    await user.click(screen.getByText("Admin"));

    expect(
      (screen.getByRole("radio", { name: "Admin" }) as HTMLInputElement)
        .checked,
    ).toBe(true);
    expect(onChange).toHaveBeenCalledWith("admin");
    expect(onValueChange).toHaveBeenCalledWith("admin");
  });

  test("arrow keys move the selection", async () => {
    const user = userEvent.setup({ delay: null });
    render(<Roles defaultValue="admin" />);

    await user.tab();
    expect(document.activeElement).toBe(
      screen.getByRole("radio", { name: "Admin" }),
    );
    await user.keyboard("{ArrowDown}");
    const member = screen.getByRole("radio", {
      name: /Member/,
    }) as HTMLInputElement;
    expect(member.checked).toBe(true);
    expect(document.activeElement).toBe(member);
  });

  test("keyboard focus shows a ring on the focused item", async () => {
    const user = userEvent.setup({ delay: null });
    const { container } = render(<Roles defaultValue="admin" />);
    expect(container.querySelector(".ring-2")).toBeNull();
    await user.tab();
    const rings = container.querySelectorAll(".ring-2");
    expect(rings).toHaveLength(1);
    expect(rings[0]?.closest("label")?.textContent).toBe("Admin");
  });

  test("controlled value only changes through onValueChange", async () => {
    const user = userEvent.setup({ delay: null });
    function Controlled() {
      const [value, setValue] = React.useState("admin");
      return (
        <>
          <Roles value={value} onValueChange={setValue} />
          <output>{value}</output>
        </>
      );
    }
    render(<Controlled />);

    await user.click(screen.getByText("Guest"));
    expect(screen.getByRole("status").textContent).toBe("guest");

    // Without an onChange handler the selection stays fixed.
    render(<Roles value="admin" />);
    const fixed = screen.getAllByRole("radio", { name: "Guest" })[1];
    await user.click(fixed as HTMLElement);
    expect((fixed as HTMLInputElement).checked).toBe(false);
  });

  test("disabled group and disabled item cannot be selected", async () => {
    const user = userEvent.setup({ delay: null });
    const onValueChange = mock((_v: string) => {});
    render(
      <>
        <Radio aria-label="Group" disabled onValueChange={onValueChange}>
          <Radio.Item value="a" label="A" />
        </Radio>
        <Radio aria-label="Items" onValueChange={onValueChange}>
          <Radio.Item value="b" label="B" disabled />
        </Radio>
      </>,
    );

    await user.click(screen.getByText("A"));
    await user.click(screen.getByText("B"));

    expect(onValueChange).not.toHaveBeenCalled();
    expect(
      (screen.getByRole("radio", { name: "A" }) as HTMLInputElement).disabled,
    ).toBe(true);
    expect(
      (screen.getByRole("radio", { name: "B" }) as HTMLInputElement).disabled,
    ).toBe(true);
  });
});
