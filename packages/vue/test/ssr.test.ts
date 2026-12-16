/**
 * Server-renders every Vue component in the core set. Catches components
 * that throw outside a browser, lose their classes, or drop props.
 */
import { describe, expect, test } from "bun:test";
import { createSSRApp, h } from "vue";
import { renderToString } from "vue/server-renderer";
import * as ui from "../src/index";

async function html(render: () => ReturnType<typeof h>): Promise<string> {
  return renderToString(createSSRApp({ render }));
}

describe("Vue adapter server render", () => {
  test("Button keeps variant classes and passes attributes", async () => {
    const out = await html(() =>
      h(ui.Button, { variant: "outline", "data-x": "1" }, () => "Save"),
    );
    expect(out).toContain("Save");
    expect(out).toContain("border-input");
    expect(out).toContain('data-x="1"');
    expect(out).toContain('type="button"');
  });

  test("caller class is merged last", async () => {
    const out = await html(() => h(ui.Badge, { class: "mt-4" }, () => "New"));
    expect(out).toMatch(/class="[^"]*mt-4[^"]*"/);
  });

  test("Card parts", async () => {
    const out = await html(() =>
      h(ui.Card, null, () => [
        h(ui.CardHeader, null, () => [
          h(ui.CardTitle, null, () => "Title"),
          h(ui.CardDescription, null, () => "Description"),
        ]),
        h(ui.CardContent, null, () => "Body"),
        h(ui.CardFooter, null, () => "Footer"),
      ]),
    );
    for (const text of ["Title", "Description", "Body", "Footer"]) {
      expect(out).toContain(text);
    }
  });

  test("form fields", async () => {
    const out = await html(() => [
      h(ui.Label, { for: "email" }, () => "Email"),
      h(ui.Input, { id: "email", placeholder: "you@company.com" }),
      h(ui.Textarea, { placeholder: "Notes" }),
    ]);
    expect(out).toContain('for="email"');
    expect(out).toContain('placeholder="you@company.com"');
    expect(out).toContain("<textarea");
  });

  test("Checkbox and Switch render checked state", async () => {
    const out = await html(() => [
      h(ui.Checkbox, { defaultChecked: true }, () => "Remember me"),
      h(ui.Switch, { defaultChecked: true }, () => "Notifications"),
    ]);
    expect(out).toContain("Remember me");
    expect(out).toContain("Notifications");
    expect(out).toContain('data-state="checked"');
  });

  test("RadioGroup", async () => {
    const out = await html(() =>
      h(ui.RadioGroup, { defaultValue: "b" }, () => [
        h(ui.RadioGroupItem, { value: "a" }, () => "Monthly"),
        h(ui.RadioGroupItem, { value: "b" }, () => "Yearly"),
      ]),
    );
    expect(out).toContain("Monthly");
    expect(out).toContain("Yearly");
  });

  test("Tabs share the list variant with triggers", async () => {
    const out = await html(() =>
      h(ui.Tabs, { defaultValue: "a" }, () => [
        h(ui.TabsList, { variant: "underline" }, () => [
          h(ui.TabsTrigger, { value: "a" }, () => "Account"),
          h(ui.TabsTrigger, { value: "b" }, () => "Billing"),
        ]),
        h(ui.TabsContent, { value: "a" }, () => "Account panel"),
      ]),
    );
    expect(out).toContain("Account panel");
    expect(out).toContain("border-b-2");
  });

  test("Accordion and Collapsible", async () => {
    const out = await html(() => [
      h(ui.Accordion, { defaultValue: ["one"] }, () =>
        h(ui.AccordionItem, { value: "one" }, () => [
          h(ui.AccordionTrigger, null, () => "Question"),
          h(ui.AccordionContent, null, () => "Answer"),
        ]),
      ),
      h(ui.Collapsible, null, () => [
        h(ui.CollapsibleTrigger, null, () => "More"),
        h(ui.CollapsibleContent, null, () => "Details"),
      ]),
    ]);
    expect(out).toContain("Question");
    expect(out).toContain("Answer");
    expect(out).toContain("More");
  });

  test("overlays render their triggers while closed", async () => {
    const out = await html(() => [
      h(ui.Dialog, null, () => [
        h(ui.DialogTrigger, null, () => "Open dialog"),
        h(ui.DialogContent, null, () => [
          h(ui.DialogTitle, null, () => "Dialog title"),
          h(ui.DialogDescription, null, () => "Dialog body"),
        ]),
      ]),
      h(ui.Popover, null, () => [
        h(ui.PopoverTrigger, null, () => "Open popover"),
        h(ui.PopoverContent, null, () => "Popover body"),
      ]),
      h(ui.Tooltip, null, () => [
        h(ui.TooltipTrigger, null, () => "Hover me"),
        h(ui.TooltipContent, null, () => "Tip"),
      ]),
    ]);
    expect(out).toContain("Open dialog");
    expect(out).toContain("Open popover");
    expect(out).toContain("Hover me");
  });

  test("display components", async () => {
    const out = await html(() => [
      h(ui.Alert, { variant: "success" }, () => [
        h(ui.AlertTitle, null, () => "Saved"),
        h(ui.AlertDescription, null, () => "All good"),
      ]),
      h(ui.Avatar, null, () => h(ui.AvatarFallback, null, () => "RA")),
      h(ui.Progress, { value: 40 }),
      h(ui.Separator, { orientation: "vertical" }),
      h(ui.Skeleton, { class: "h-4" }),
    ]);
    expect(out).toContain('role="alert"');
    expect(out).toContain("RA");
    expect(out).toContain('aria-orientation="vertical"');
    expect(out).toContain("skeleton-shimmer");
  });
});
