import { Button, Collapsible } from "@rinci-labs/ui";
import * as React from "react";
import { ComponentDoc } from "../../component-doc";

export function CollapsiblePage() {
  return (
    <ComponentDoc
      name="Collapsible"
      description="A section that expands and collapses from a chevron trigger."
      examples={[
        {
          title: "Basic",
          description: "Click the trigger to toggle the content.",
          preview: (
            <Collapsible className="w-full max-w-sm rounded-xl border px-4">
              <Collapsible.Trigger>What is Rinci?</Collapsible.Trigger>
              <Collapsible.Content>
                <p className="pb-4 text-sm text-muted-foreground leading-relaxed">
                  Rinci is a component library styled with Tailwind CSS v4. It
                  provides accessible, composable components with a clean API.
                </p>
              </Collapsible.Content>
            </Collapsible>
          ),
          code: `<Collapsible className="rounded-xl border px-4">
  <Collapsible.Trigger>What is Rinci?</Collapsible.Trigger>
  <Collapsible.Content>
    <p className="pb-4 text-sm text-muted-foreground">
	Rinci is a component library with accessible, composable primitives…
    </p>
  </Collapsible.Content>
</Collapsible>`,
        },
        {
          title: "FAQ list",
          description: "Stack collapsibles for an accordion-style FAQ.",
          preview: (
            <div className="w-full max-w-sm divide-y rounded-xl border">
              {[
                {
                  q: "Is it accessible?",
                  a: "Yes. All components follow WAI-ARIA patterns and keyboard navigation best practices.",
                },
                {
                  q: "Does it support dark mode?",
                  a: "Yes. Toggle the .dark class on <html> to switch themes. All tokens are CSS custom properties.",
                },
                {
                  q: "Which React versions are supported?",
                  a: "React 18 and 19 are both supported.",
                },
              ].map(({ q, a }) => (
                <Collapsible key={q} className="px-4">
                  <Collapsible.Trigger>{q}</Collapsible.Trigger>
                  <Collapsible.Content>
                    <p className="pb-4 text-sm text-muted-foreground leading-relaxed">
                      {a}
                    </p>
                  </Collapsible.Content>
                </Collapsible>
              ))}
            </div>
          ),
          code: `<div className="divide-y rounded-xl border">
  {faqs.map(({ q, a }) => (
    <Collapsible key={q} className="px-4">
      <Collapsible.Trigger>{q}</Collapsible.Trigger>
      <Collapsible.Content>
        <p className="pb-4 text-sm text-muted-foreground">{a}</p>
      </Collapsible.Content>
    </Collapsible>
  ))}
</div>`,
        },
        {
          title: "Controlled",
          description: "Manage open state with open and onOpenChange.",
          preview: <ControlledCollapsible />,
          code: `const [open, setOpen] = React.useState(false);

<Collapsible open={open} onOpenChange={setOpen} className="rounded-xl border px-4">
  <Collapsible.Trigger>Advanced settings</Collapsible.Trigger>
  <Collapsible.Content>
    <p className="pb-4 text-sm text-muted-foreground">Advanced settings go here.</p>
  </Collapsible.Content>
</Collapsible>`,
        },
        {
          title: "Open by default",
          description: "defaultExpanded shows the content on first render.",
          preview: (
            <Collapsible
              defaultExpanded
              className="w-full max-w-sm rounded-xl border px-4"
            >
              <Collapsible.Trigger>Order summary</Collapsible.Trigger>
              <Collapsible.Content>
                <dl className="space-y-2 pb-4 text-sm">
                  <div className="flex justify-between">
                    <dt>Subtotal</dt>
                    <dd className="text-foreground">$84.00</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>Shipping</dt>
                    <dd className="text-foreground">$6.00</dd>
                  </div>
                  <div className="flex justify-between font-medium text-foreground">
                    <dt>Total</dt>
                    <dd>$90.00</dd>
                  </div>
                </dl>
              </Collapsible.Content>
            </Collapsible>
          ),
          code: `<Collapsible defaultExpanded className="rounded-xl border px-4">
  <Collapsible.Trigger>Order summary</Collapsible.Trigger>
  <Collapsible.Content>
    <dl className="space-y-2 pb-4 text-sm">
      <div className="flex justify-between">
        <dt>Subtotal</dt>
        <dd className="text-foreground">$84.00</dd>
      </div>
      <div className="flex justify-between">
        <dt>Shipping</dt>
        <dd className="text-foreground">$6.00</dd>
      </div>
      <div className="flex justify-between font-medium text-foreground">
        <dt>Total</dt>
        <dd>$90.00</dd>
      </div>
    </dl>
  </Collapsible.Content>
</Collapsible>`,
        },
        {
          title: "External toggle",
          description:
            "isExpanded and onExpandedChange keep an outside button in sync.",
          preview: <ExternalToggleCollapsible />,
          code: `const [expanded, setExpanded] = React.useState(false);

<Button
  variant="outline"
  size="sm"
  className="self-start"
  onClick={() => setExpanded((value) => !value)}
>
  {expanded ? "Hide shortcuts" : "Show shortcuts"}
</Button>

<Collapsible
  isExpanded={expanded}
  onExpandedChange={setExpanded}
  className="rounded-xl border px-4"
>
  <Collapsible.Trigger>Keyboard shortcuts</Collapsible.Trigger>
  <Collapsible.Content>
    <ul className="space-y-2 pb-4 text-sm">
      <li className="flex justify-between">
        Open search
        <kbd className="font-mono text-xs text-foreground">⌘K</kbd>
      </li>
      <li className="flex justify-between">
        Toggle sidebar
        <kbd className="font-mono text-xs text-foreground">⌘B</kbd>
      </li>
      <li className="flex justify-between">
        New issue
        <kbd className="font-mono text-xs text-foreground">C</kbd>
      </li>
    </ul>
  </Collapsible.Content>
</Collapsible>`,
        },
        {
          title: "Sidebar group",
          description: "A compact trigger over a list of navigation items.",
          preview: (
            <div className="w-full max-w-56 rounded-xl border p-2">
              <Collapsible defaultExpanded>
                <Collapsible.Trigger className="px-2 py-2 text-xs text-muted-foreground">
                  Projects
                </Collapsible.Trigger>
                <Collapsible.Content>
                  <ul className="space-y-0.5 pb-1">
                    {[
                      "Website redesign",
                      "Mobile app",
                      "Billing migration",
                    ].map((name) => (
                      <li key={name}>
                        <button
                          type="button"
                          className="block w-full rounded-md px-2 py-1.5 text-left text-sm text-foreground hover:bg-accent"
                        >
                          {name}
                        </button>
                      </li>
                    ))}
                  </ul>
                </Collapsible.Content>
              </Collapsible>
            </div>
          ),
          code: `<div className="rounded-xl border p-2">
  <Collapsible defaultExpanded>
    <Collapsible.Trigger className="px-2 py-2 text-xs text-muted-foreground">
      Projects
    </Collapsible.Trigger>
    <Collapsible.Content>
      <ul className="space-y-0.5 pb-1">
        {["Website redesign", "Mobile app", "Billing migration"].map((name) => (
          <li key={name}>
            <button
              type="button"
              className="block w-full rounded-md px-2 py-1.5 text-left text-sm text-foreground hover:bg-accent"
            >
              {name}
            </button>
          </li>
        ))}
      </ul>
    </Collapsible.Content>
  </Collapsible>
</div>`,
        },
      ]}
      props={[
        {
          name: "open",
          type: "boolean",
          description: "Controlled open state.",
        },
        {
          name: "onOpenChange",
          type: "(open: boolean) => void",
          description: "Called when open state changes.",
        },
        {
          name: "defaultOpen",
          type: "boolean",
          description: "Initial open state (uncontrolled).",
        },
        {
          name: "disabled",
          type: "boolean",
          description: "Prevents toggling.",
        },
      ]}
    />
  );
}

function ControlledCollapsible() {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <Collapsible
        open={open}
        onOpenChange={setOpen}
        className="rounded-xl border px-4"
      >
        <Collapsible.Trigger>Advanced settings</Collapsible.Trigger>
        <Collapsible.Content>
          <p className="pb-4 text-sm text-muted-foreground leading-relaxed">
            These settings are for power users. Be careful before making
            changes.
          </p>
        </Collapsible.Content>
      </Collapsible>
      <p className="text-xs text-muted-foreground text-center">
        State:{" "}
        <span className="font-medium text-foreground">
          {open ? "open" : "closed"}
        </span>
      </p>
    </div>
  );
}

function ExternalToggleCollapsible() {
  const [expanded, setExpanded] = React.useState(false);
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <Button
        variant="outline"
        size="sm"
        className="self-start"
        onClick={() => setExpanded((value) => !value)}
      >
        {expanded ? "Hide shortcuts" : "Show shortcuts"}
      </Button>
      <Collapsible
        isExpanded={expanded}
        onExpandedChange={setExpanded}
        className="rounded-xl border px-4"
      >
        <Collapsible.Trigger>Keyboard shortcuts</Collapsible.Trigger>
        <Collapsible.Content>
          <ul className="space-y-2 pb-4 text-sm">
            <li className="flex justify-between">
              Open search
              <kbd className="font-mono text-xs text-foreground">⌘K</kbd>
            </li>
            <li className="flex justify-between">
              Toggle sidebar
              <kbd className="font-mono text-xs text-foreground">⌘B</kbd>
            </li>
            <li className="flex justify-between">
              New issue
              <kbd className="font-mono text-xs text-foreground">C</kbd>
            </li>
          </ul>
        </Collapsible.Content>
      </Collapsible>
    </div>
  );
}
