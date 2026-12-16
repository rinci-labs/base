/**
 * Server-renders Solid components from the published server build. Written
 * with createComponent instead of JSX, so it needs no Solid compiler.
 */
import { describe, expect, test } from "bun:test";
import { createComponent } from "solid-js";
import { renderToString } from "solid-js/web";
import * as ui from "../dist/server.js";

type Props = Record<string, unknown>;
const c = (Comp: unknown, props: Props = {}) =>
  // The server build's components take plain props objects.
  createComponent(Comp as (props: Props) => unknown, props) as unknown;

describe("Solid adapter server render", () => {
  test("Button keeps variant classes and passes attributes", () => {
    const out = renderToString(() =>
      c(ui.Button, { variant: "outline", "data-x": "1", children: "Save" }),
    );
    expect(out).toContain("Save");
    expect(out).toContain("border-input");
    expect(out).toContain('data-x="1"');
  });

  test("caller class is merged last", () => {
    const out = renderToString(() =>
      c(ui.Badge, { class: "mt-4", children: "New" }),
    );
    expect(out).toMatch(/class="[^"]*mt-4[^"]*"/);
  });

  test("Tabs share the list variant with triggers", () => {
    const out = renderToString(() =>
      c(ui.Tabs, {
        defaultValue: "a",
        get children() {
          return [
            c(ui.TabsList, {
              variant: "underline",
              get children() {
                return [
                  c(ui.TabsTrigger, { value: "a", children: "Account" }),
                  c(ui.TabsTrigger, { value: "b", children: "Billing" }),
                ];
              },
            }),
            c(ui.TabsContent, { value: "a", children: "Account panel" }),
          ];
        },
      }),
    );
    expect(out).toContain("Account panel");
    expect(out).toContain("border-b-2");
  });

  test("Checkbox and Switch render checked state", () => {
    const out = renderToString(() => [
      c(ui.Checkbox, { defaultChecked: true, children: "Remember me" }),
      c(ui.Switch, { defaultChecked: true, children: "Notifications" }),
    ]);
    expect(out).toContain("Remember me");
    expect(out).toContain("Notifications");
    expect(out).toContain('data-state="checked"');
  });

  test("display components", () => {
    const out = renderToString(() => [
      c(ui.Alert, { variant: "success", children: "Saved" }),
      c(ui.Progress, { value: 40 }),
      c(ui.Separator, { orientation: "vertical" }),
      c(ui.Skeleton, { class: "h-4" }),
    ]);
    expect(out).toContain('role="alert"');
    expect(out).toContain('aria-orientation="vertical"');
    expect(out).toContain("skeleton-shimmer");
  });

  test("every core export is a component", () => {
    const names = Object.keys(ui).sort();
    expect(names.length).toBeGreaterThanOrEqual(49);
    for (const name of names) {
      expect(typeof (ui as Record<string, unknown>)[name]).toBe("function");
    }
  });
});
