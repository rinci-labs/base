import { describe, expect, mock, test } from "bun:test";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import {
  CurrencySelect,
  type CurrencyValue,
  InputCurrency,
} from "../src/components/currency-input";

const amount = () =>
  screen.getByRole("textbox", { name: "Amount" }) as HTMLInputElement;

describe("InputCurrency", () => {
  test("formats thousands while typing and reports the parsed amount", async () => {
    const onChange = mock((_v: CurrencyValue) => {});
    const user = userEvent.setup({ delay: null });
    render(<InputCurrency onChange={onChange} />);

    await user.type(amount(), "1234.5");
    expect(amount().value).toBe("1,234.5");
    expect(onChange).toHaveBeenLastCalledWith({
      amount: 1234.5,
      currency: "USD",
    });

    await user.type(amount(), "a.6");
    // Letters and a second decimal point are dropped.
    expect(amount().value).toBe("1,234.56");
  });

  test("reformats on blur", async () => {
    const user = userEvent.setup({ delay: null });
    render(<InputCurrency />);
    await user.type(amount(), "1000.");
    expect(amount().value).toBe("1,000.");
    await user.tab();
    expect(amount().value).toBe("1,000");
  });

  test("controlled value is displayed and external changes reformat it", () => {
    const { rerender } = render(
      <InputCurrency value={{ amount: 1234.5, currency: "EUR" }} />,
    );
    expect(amount().value).toBe("1,234.5");
    expect(screen.getByRole("button", { name: /Currency: Euro/ })).toBeTruthy();

    rerender(<InputCurrency value={{ amount: 99, currency: "GBP" }} />);
    expect(amount().value).toBe("99");
    expect(
      screen.getByRole("button", { name: /Currency: British Pound/ }),
    ).toBeTruthy();
  });

  test("choosing a currency from the searchable list updates the value", async () => {
    const onChange = mock((_v: CurrencyValue) => {});
    const user = userEvent.setup({ delay: null });
    function Controlled() {
      const [value, setValue] = React.useState<CurrencyValue>({
        amount: 10,
        currency: "USD",
      });
      return (
        <InputCurrency
          value={value}
          onChange={(next) => {
            onChange(next);
            setValue(next);
          }}
        />
      );
    }
    render(<Controlled />);
    const trigger = screen.getByRole("button", { name: /Currency: US Dollar/ });
    expect(trigger.getAttribute("aria-haspopup")).toBe("listbox");
    expect(trigger.getAttribute("aria-expanded")).toBe("false");

    await user.click(trigger);
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    const listbox = await screen.findByRole("listbox", { name: "Currency" });
    expect(
      screen
        .getByRole("option", { name: /US Dollar/ })
        .getAttribute("aria-selected"),
    ).toBe("true");

    await user.type(
      screen.getByRole("textbox", { name: "Search currency…" }),
      "rupiah",
    );
    expect(listbox.querySelectorAll("[role=option]")).toHaveLength(1);

    await user.click(screen.getByRole("option", { name: /Indonesian Rupiah/ }));
    expect(onChange).toHaveBeenLastCalledWith({ amount: 10, currency: "IDR" });
    await waitFor(() =>
      expect(screen.queryByRole("listbox") === null).toBe(true),
    );
    expect(
      screen.getByRole("button", { name: /Currency: Indonesian Rupiah/ }),
    ).toBeTruthy();
  });

  test("shows an empty message when the search matches nothing", async () => {
    const user = userEvent.setup({ delay: null });
    render(<InputCurrency />);
    await user.click(screen.getByRole("button", { name: /Currency:/ }));
    await user.type(
      await screen.findByRole("textbox", { name: "Search currency…" }),
      "zzzz",
    );
    expect(screen.getByText("No currencies found.")).toBeTruthy();
    expect(screen.queryAllByRole("option")).toHaveLength(0);
  });

  test("disabled blocks typing and the currency selector", async () => {
    const user = userEvent.setup({ delay: null });
    render(<InputCurrency disabled value={{ amount: 5, currency: "USD" }} />);
    expect(amount().disabled).toBe(true);
    const trigger = screen.getByRole("button", { name: /Currency:/ });
    expect(trigger.hasAttribute("disabled")).toBe(true);
    await user.click(trigger);
    expect(screen.queryByRole("listbox")).toBeNull();
  });

  test("readonly and hidden selector modes", () => {
    const { rerender } = render(<InputCurrency currencySelector="readonly" />);
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.getByText("USD")).toBeTruthy();
    rerender(<InputCurrency currencySelector="hidden" />);
    expect(screen.queryByText("USD")).toBeNull();
  });

  test("error marks the amount invalid and name posts hidden inputs", () => {
    const { container } = render(
      <InputCurrency
        error
        name="price"
        value={{ amount: 42, currency: "EUR" }}
      />,
    );
    expect(amount().getAttribute("aria-invalid")).toBe("true");
    const price = container.querySelector(
      'input[name="price"]',
    ) as HTMLInputElement;
    const currency = container.querySelector(
      'input[name="priceCurrency"]',
    ) as HTMLInputElement;
    expect(price.value).toBe("42");
    expect(currency.value).toBe("EUR");
  });

  test("a Label pointing at the id names the amount field", () => {
    render(
      <>
        <label htmlFor="price">Price</label>
        <InputCurrency id="price" />
      </>,
    );
    expect(screen.getByRole("textbox", { name: "Price" }).id).toBe("price");
  });
});

describe("InputCurrency with locale", () => {
  test("id-ID reads dots as grouping in rupiah", async () => {
    const onChange = mock((_v: CurrencyValue) => {});
    const user = userEvent.setup({ delay: null });
    render(
      <InputCurrency
        locale="id-ID"
        defaultCurrency="IDR"
        onChange={onChange}
      />,
    );
    expect(amount().placeholder).toBe("0");

    await user.type(amount(), "1.250.000");
    expect(amount().value).toBe("1.250.000");
    expect(onChange).toHaveBeenLastCalledWith({
      amount: 1250000,
      currency: "IDR",
    });
  });

  test("a decimal typed in rupiah stays visible and does not multiply the amount", async () => {
    const onChange = mock((_v: CurrencyValue) => {});
    const user = userEvent.setup({ delay: null });
    render(
      <InputCurrency
        locale="en-US"
        defaultCurrency="IDR"
        onChange={onChange}
      />,
    );

    await user.type(amount(), "1,250,000.5");
    expect(amount().value).toBe("1,250,000.");
    expect(onChange).toHaveBeenLastCalledWith({
      amount: 1250000,
      currency: "IDR",
    });

    await user.tab();
    expect(amount().value).toBe("1,250,000");
  });

  test("en-US keeps the dollar's decimals", async () => {
    const onChange = mock((_v: CurrencyValue) => {});
    const user = userEvent.setup({ delay: null });
    render(
      <InputCurrency
        locale="en-US"
        defaultCurrency="USD"
        onChange={onChange}
      />,
    );
    expect(amount().placeholder).toBe("0.00");

    await user.type(amount(), "1250.759");
    expect(amount().value).toBe("1,250.75");
    expect(onChange).toHaveBeenLastCalledWith({
      amount: 1250.75,
      currency: "USD",
    });
  });

  test("a controlled amount is shown in the locale's format", () => {
    render(
      <InputCurrency
        locale="id-ID"
        value={{ amount: 1117608440, currency: "IDR" }}
      />,
    );
    expect(amount().value).toBe("1.117.608.440");
  });

  test("pasting an amount with the currency symbol keeps the number", async () => {
    const onChange = mock((_v: CurrencyValue) => {});
    const user = userEvent.setup({ delay: null });
    render(
      <InputCurrency
        locale="id-ID"
        defaultCurrency="IDR"
        onChange={onChange}
      />,
    );
    await user.click(amount());
    await user.paste("Rp 15.000");
    expect(amount().value).toBe("15.000");
    expect(onChange).toHaveBeenLastCalledWith({
      amount: 15000,
      currency: "IDR",
    });
  });

  test("without locale a dot is still the decimal point, in rupiah too", async () => {
    const onChange = mock((_v: CurrencyValue) => {});
    const user = userEvent.setup({ delay: null });
    render(<InputCurrency defaultCurrency="IDR" onChange={onChange} />);
    expect(amount().placeholder).toBe("0.00");

    await user.type(amount(), "1250.5");
    expect(amount().value).toBe("1,250.5");
    expect(onChange).toHaveBeenLastCalledWith({
      amount: 1250.5,
      currency: "IDR",
    });
  });
});

describe("InputCurrency value, read-only and form behaviour", () => {
  test("leaving the field reports the rounded amount it shows", async () => {
    const onChange = mock((_v: CurrencyValue) => {});
    const user = userEvent.setup({ delay: null });
    render(<InputCurrency onChange={onChange} />);
    await user.type(amount(), "1.999");
    await user.tab();
    expect(amount().value).toBe("2");
    expect(onChange).toHaveBeenLastCalledWith({ amount: 2, currency: "USD" });
  });

  test("leaving an unedited field reports nothing", async () => {
    const onChange = mock((_v: CurrencyValue) => {});
    const user = userEvent.setup({ delay: null });
    render(
      <InputCurrency
        value={{ amount: 1.999, currency: "USD" }}
        onChange={onChange}
      />,
    );
    await user.click(amount());
    await user.tab();
    expect(onChange).not.toHaveBeenCalled();
  });

  test("a parent that caps the amount or keeps the currency is followed", async () => {
    const user = userEvent.setup({ delay: null });
    function Capped() {
      const [value, setValue] = React.useState<CurrencyValue>({
        amount: 100,
        currency: "USD",
      });
      return (
        <InputCurrency
          value={value}
          onChange={(next) =>
            setValue({
              amount: Math.min(next.amount ?? 0, 100),
              currency: "USD",
            })
          }
        />
      );
    }
    render(<Capped />);
    await user.type(amount(), "0");
    expect(amount().value).toBe("100");

    await user.click(screen.getByRole("button", { name: /Currency: US/ }));
    await user.click(await screen.findByRole("option", { name: /Euro/ }));
    expect(
      screen.getByRole("button", { name: /Currency: US Dollar/ }),
    ).toBeTruthy();
  });

  test("readOnly blocks pasting and the currency selector", async () => {
    const onChange = mock((_v: CurrencyValue) => {});
    const user = userEvent.setup({ delay: null });
    render(
      <InputCurrency
        readOnly
        locale="en-US"
        value={{ amount: 10, currency: "USD" }}
        onChange={onChange}
      />,
    );
    await user.click(amount());
    await user.paste("5");
    expect(onChange).not.toHaveBeenCalled();
    expect(
      screen
        .getByRole("button", { name: /Currency:/ })
        .hasAttribute("disabled"),
    ).toBe(true);
  });

  test("the hidden inputs follow form and disabled", () => {
    const value = { amount: 5, currency: "USD" };
    const { container } = render(
      <>
        <form>
          <InputCurrency disabled name="off" value={value} />
        </form>
        <InputCurrency name="price" form="checkout" value={value} />
      </>,
    );
    const data = new FormData(container.querySelector("form")!);
    expect(data.has("off")).toBe(false);
    expect(data.has("offCurrency")).toBe(false);
    for (const name of ["price", "priceCurrency"]) {
      expect(
        container.querySelector(`input[name="${name}"]`)?.getAttribute("form"),
      ).toBe("checkout");
    }
  });

  test("arrow keys move from the search box through the list", async () => {
    const user = userEvent.setup({ delay: null });
    render(<InputCurrency />);
    await user.click(screen.getByRole("button", { name: /Currency:/ }));
    const search = await screen.findByRole("textbox", {
      name: "Search currency…",
    });
    await waitFor(() => expect(document.activeElement === search).toBe(true));
    const options = screen.getAllByRole("option");
    // One Tab stop for the whole list.
    expect(options.filter((o) => o.tabIndex === 0)).toHaveLength(1);

    await user.keyboard("{ArrowDown}");
    expect(document.activeElement === options[0]).toBe(true);
    await user.keyboard("{ArrowDown}");
    expect(document.activeElement === options[1]).toBe(true);
    await user.keyboard("{End}");
    expect(document.activeElement === options.at(-1)).toBe(true);
    await user.keyboard("{Home}{ArrowUp}");
    expect(document.activeElement === search).toBe(true);
  });
});

describe("CurrencySelect", () => {
  test("opens the list and reports the chosen code", async () => {
    const onValueChange = mock((_code: string) => {});
    const user = userEvent.setup({ delay: null });
    render(<CurrencySelect value="EUR" onValueChange={onValueChange} />);
    await user.click(screen.getByRole("button", { name: /Currency: Euro/ }));
    await user.click(
      await screen.findByRole("option", { name: /Japanese Yen/ }),
    );
    expect(onValueChange).toHaveBeenCalledWith("JPY");
  });

  test("disabled cannot open", async () => {
    const user = userEvent.setup({ delay: null });
    render(<CurrencySelect value="EUR" onValueChange={() => {}} disabled />);
    await user.click(screen.getByRole("button", { name: /Currency: Euro/ }));
    expect(screen.queryByRole("listbox")).toBeNull();
  });
});
