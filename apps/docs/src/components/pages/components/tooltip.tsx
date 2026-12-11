import { Button, Input, Label, Tooltip } from "@rinci-labs/ui";
import {
  Archive,
  Copy,
  Forward,
  Info,
  Reply,
  Save,
  Trash2,
} from "lucide-react";
import { ComponentDoc } from "../../component-doc";

export function TooltipPage() {
  return (
    <Tooltip.Provider delayDuration={300}>
      <ComponentDoc
        name="Tooltip"
        description="A hint shown on hover or keyboard focus."
        examples={[
          {
            title: "Icon buttons",
            description: "Give icon-only buttons a tooltip.",
            preview: (
              <div className="flex flex-wrap gap-3">
                {[
                  {
                    label: "Copy",
                    tip: "Copy to clipboard",
                    icon: <Copy className="h-4 w-4" />,
                  },
                  {
                    label: "Info",
                    tip: "More information",
                    icon: <Info className="h-4 w-4" />,
                  },
                  {
                    label: "Delete",
                    tip: "Delete permanently",
                    icon: <Trash2 className="h-4 w-4" />,
                  },
                ].map(({ label, tip, icon }) => (
                  <Tooltip key={label}>
                    <Tooltip.Trigger asChild>
                      <Button variant="outline" size="icon" aria-label={label}>
                        {icon}
                      </Button>
                    </Tooltip.Trigger>
                    <Tooltip.Content>{tip}</Tooltip.Content>
                  </Tooltip>
                ))}
              </div>
            ),
            code: `<Tooltip.Provider delayDuration={300}>
  <Tooltip>
    <Tooltip.Trigger asChild>
      <Button variant="outline" size="icon" aria-label="Copy">
        <Copy className="h-4 w-4" />
      </Button>
    </Tooltip.Trigger>
    <Tooltip.Content>Copy to clipboard</Tooltip.Content>
  </Tooltip>
</Tooltip.Provider>`,
          },
          {
            title: "Placement",
            description: "side sets the preferred position.",
            preview: (
              <div className="flex flex-wrap gap-3">
                {(["top", "right", "bottom", "left"] as const).map((side) => (
                  <Tooltip key={side}>
                    <Tooltip.Trigger asChild>
                      <Button variant="outline" size="sm">
                        {side.charAt(0).toUpperCase() + side.slice(1)}
                      </Button>
                    </Tooltip.Trigger>
                    <Tooltip.Content side={side}>
                      Tooltip on {side}
                    </Tooltip.Content>
                  </Tooltip>
                ))}
              </div>
            ),
            code: `<Tooltip>
  <Tooltip.Trigger asChild>
    <Button variant="outline" size="sm">Top</Button>
  </Tooltip.Trigger>
  <Tooltip.Content side="top">Tooltip on top</Tooltip.Content>
</Tooltip>

<Tooltip>
  <Tooltip.Trigger asChild>
    <Button variant="outline" size="sm">Right</Button>
  </Tooltip.Trigger>
  <Tooltip.Content side="right">Tooltip on right</Tooltip.Content>
</Tooltip>`,
          },
          {
            title: "On text",
            description:
              "Works on any focusable element, including inline text.",
            preview: (
              <p className="text-sm">
                Hover over the{" "}
                <Tooltip>
                  <Tooltip.Trigger asChild>
                    <span className="cursor-help underline decoration-dotted underline-offset-2">
                      underlined term
                    </span>
                  </Tooltip.Trigger>
                  <Tooltip.Content className="max-w-[200px] text-center">
                    A tooltip that provides additional context for this term.
                  </Tooltip.Content>
                </Tooltip>{" "}
                to see more information.
              </p>
            ),
            code: `<p>
  Hover over the{" "}
  <Tooltip>
    <Tooltip.Trigger asChild>
      <span className="cursor-help underline decoration-dotted underline-offset-2">
        underlined term
      </span>
    </Tooltip.Trigger>
    <Tooltip.Content className="max-w-[200px] text-center">
      A tooltip that provides additional context.
    </Tooltip.Content>
  </Tooltip>{" "}
  to see more.
</p>`,
            centered: false,
          },
          {
            title: "Disabled element",
            description: "Wrap a disabled button in a focusable span.",
            preview: (
              <Tooltip>
                <Tooltip.Trigger asChild>
                  <span className="cursor-not-allowed inline-flex">
                    <Button disabled style={{ pointerEvents: "none" }}>
                      Publish
                    </Button>
                  </span>
                </Tooltip.Trigger>
                <Tooltip.Content>
                  You need editor permissions to publish.
                </Tooltip.Content>
              </Tooltip>
            ),
            code: `<Tooltip>
  <Tooltip.Trigger asChild>
    <span tabIndex={0} className="cursor-not-allowed inline-flex">
      <Button disabled style={{ pointerEvents: "none" }}>
        Publish
      </Button>
    </span>
  </Tooltip.Trigger>
  <Tooltip.Content>
    You need editor permissions to publish.
  </Tooltip.Content>
</Tooltip>`,
          },
          {
            title: "Shortcut hint",
            description: "Show the keyboard shortcut next to the label.",
            preview: (
              <Tooltip>
                <Tooltip.Trigger asChild>
                  <Button variant="outline" size="sm">
                    <Save />
                    Save
                  </Button>
                </Tooltip.Trigger>
                <Tooltip.Content className="flex items-center gap-2">
                  Save changes
                  <kbd className="rounded border border-background/30 px-1 font-mono text-[10px]">
                    Ctrl S
                  </kbd>
                </Tooltip.Content>
              </Tooltip>
            ),
            code: `<Tooltip>
  <Tooltip.Trigger asChild>
    <Button variant="outline" size="sm"><Save />Save</Button>
  </Tooltip.Trigger>
  <Tooltip.Content className="flex items-center gap-2">
    Save changes
    <kbd className="rounded border border-background/30 px-1 font-mono text-[10px]">
      Ctrl S
    </kbd>
  </Tooltip.Content>
</Tooltip>`,
          },
          {
            title: "Field help",
            description: "An info button beside a label explains the field.",
            preview: (
              <div className="w-full max-w-xs space-y-1.5">
                <div className="flex items-center gap-1">
                  <Label htmlFor="tt-webhook">Webhook URL</Label>
                  <Tooltip>
                    <Tooltip.Trigger asChild>
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        className="size-5"
                        aria-label="About the webhook URL"
                      >
                        <Info />
                      </Button>
                    </Tooltip.Trigger>
                    <Tooltip.Content side="right" className="max-w-[220px]">
                      We send a POST request to this address after every
                      payment.
                    </Tooltip.Content>
                  </Tooltip>
                </div>
                <Input
                  id="tt-webhook"
                  placeholder="https://example.com/hooks/payments"
                />
              </div>
            ),
            code: `<div className="flex items-center gap-1">
  <Label htmlFor="webhook">Webhook URL</Label>
  <Tooltip>
    <Tooltip.Trigger asChild>
      <Button
        variant="ghost"
        size="icon-sm"
        className="size-5"
        aria-label="About the webhook URL"
      >
        <Info />
      </Button>
    </Tooltip.Trigger>
    <Tooltip.Content side="right" className="max-w-[220px]">
      We send a POST request to this address after every payment.
    </Tooltip.Content>
  </Tooltip>
</div>
<Input id="webhook" placeholder="https://example.com/hooks/payments" />`,
          },
          {
            title: "No delay",
            description:
              "A nested Provider with delay={0} opens tooltips at once.",
            preview: (
              <Tooltip.Provider delay={0}>
                <div className="flex gap-1">
                  <Tooltip>
                    <Tooltip.Trigger asChild>
                      <Button variant="ghost" size="icon-sm" aria-label="Reply">
                        <Reply />
                      </Button>
                    </Tooltip.Trigger>
                    <Tooltip.Content side="bottom">Reply</Tooltip.Content>
                  </Tooltip>
                  <Tooltip>
                    <Tooltip.Trigger asChild>
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label="Forward"
                      >
                        <Forward />
                      </Button>
                    </Tooltip.Trigger>
                    <Tooltip.Content side="bottom">Forward</Tooltip.Content>
                  </Tooltip>
                  <Tooltip>
                    <Tooltip.Trigger asChild>
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label="Archive"
                      >
                        <Archive />
                      </Button>
                    </Tooltip.Trigger>
                    <Tooltip.Content side="bottom">Archive</Tooltip.Content>
                  </Tooltip>
                </div>
              </Tooltip.Provider>
            ),
            code: `<Tooltip.Provider delay={0}>
  <Tooltip>
    <Tooltip.Trigger asChild>
      <Button variant="ghost" size="icon-sm" aria-label="Reply"><Reply /></Button>
    </Tooltip.Trigger>
    <Tooltip.Content side="bottom">Reply</Tooltip.Content>
  </Tooltip>
  <Tooltip>
    <Tooltip.Trigger asChild>
      <Button variant="ghost" size="icon-sm" aria-label="Forward"><Forward /></Button>
    </Tooltip.Trigger>
    <Tooltip.Content side="bottom">Forward</Tooltip.Content>
  </Tooltip>
  <Tooltip>
    <Tooltip.Trigger asChild>
      <Button variant="ghost" size="icon-sm" aria-label="Archive"><Archive /></Button>
    </Tooltip.Trigger>
    <Tooltip.Content side="bottom">Archive</Tooltip.Content>
  </Tooltip>
</Tooltip.Provider>`,
          },
        ]}
        props={[
          {
            name: "Tooltip.Provider delayDuration",
            type: "number",
            default: "700",
            description: "Hover delay in ms before a tooltip opens.",
          },
          {
            name: "Tooltip.Content side",
            type: '"top" | "right" | "bottom" | "left"',
            default: '"top"',
            description: "Preferred side. Flips when space is short.",
          },
          {
            name: "Tooltip.Content sideOffset",
            type: "number",
            default: "6",
            description: "Distance in px between tooltip and trigger.",
          },
          {
            name: "Tooltip.Content align",
            type: '"start" | "center" | "end"',
            default: '"center"',
            description: "Tooltip alignment along its axis.",
          },
        ]}
      />
    </Tooltip.Provider>
  );
}
