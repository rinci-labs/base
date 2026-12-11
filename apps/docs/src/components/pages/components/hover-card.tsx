import { Avatar, Button, HoverCard } from "@rinci-labs/ui";
import { CalendarDays, Clock } from "lucide-react";
import { useState } from "react";
import { ComponentDoc } from "../../component-doc";

const REVIEWERS = [
  { initials: "MO", name: "Maya Okafor" },
  { initials: "DL", name: "Daniel Lindqvist" },
  { initials: "PS", name: "Priya Shah" },
];

function ControlledHoverCard() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-xs text-muted-foreground">
        {open ? "Reviewer list is open" : "Reviewer list is closed"}
      </p>
      <HoverCard open={open} onOpenChange={setOpen}>
        <HoverCard.Trigger>
          <Button variant="outline" size="sm">
            3 reviewers
          </Button>
        </HoverCard.Trigger>
        <HoverCard.Content className="w-56">
          <ul className="flex flex-col gap-2">
            {REVIEWERS.map((reviewer) => (
              <li key={reviewer.name} className="flex items-center gap-2">
                <Avatar size="sm">
                  <Avatar.Fallback>{reviewer.initials}</Avatar.Fallback>
                </Avatar>
                {reviewer.name}
              </li>
            ))}
          </ul>
        </HoverCard.Content>
      </HoverCard>
    </div>
  );
}

export function HoverCardPage() {
  return (
    <ComponentDoc
      name="Hover Card"
      description="Preview of supplementary detail, shown on hover and keyboard focus."
      examples={[
        {
          title: "Default",
          description: "Stays open while the pointer crosses to the card.",
          preview: (
            <HoverCard>
              <HoverCard.Trigger>
                <Button variant="link">@rinci</Button>
              </HoverCard.Trigger>
              <HoverCard.Content>
                <div className="flex gap-3">
                  <Avatar>
                    <Avatar.Fallback>AL</Avatar.Fallback>
                  </Avatar>
                  <div className="flex flex-col gap-1">
                    <p className="text-sm font-semibold">Rinci</p>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      Accessible, themeable React components built on React Aria
                      and Tailwind CSS v4.
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                      <CalendarDays className="size-3.5" />
                      Joined April 2026
                    </p>
                  </div>
                </div>
              </HoverCard.Content>
            </HoverCard>
          ),
          code: `<HoverCard>
  <HoverCard.Trigger>
    <Button variant="link">@rinci</Button>
  </HoverCard.Trigger>
  <HoverCard.Content>
    <div className="flex gap-3">
      <Avatar><Avatar.Fallback>AL</Avatar.Fallback></Avatar>
      <p>Accessible, themeable React components.</p>
    </div>
  </HoverCard.Content>
</HoverCard>`,
        },
        {
          title: "Placement and timing",
          description: "Set the side, alignment and both delays.",
          preview: (
            <HoverCard openDelay={80} closeDelay={220}>
              <HoverCard.Trigger>
                <Button variant="outline" size="sm">
                  Hover me
                </Button>
              </HoverCard.Trigger>
              <HoverCard.Content side="right" align="start" className="w-56">
                <p className="text-sm">
                  Opens to the right, aligned to the top of the trigger.
                </p>
              </HoverCard.Content>
            </HoverCard>
          ),
          code: `<HoverCard openDelay={80} closeDelay={220}>
  <HoverCard.Trigger>
    <Button variant="outline" size="sm">Hover me</Button>
  </HoverCard.Trigger>
  <HoverCard.Content side="right" align="start" className="w-56">
    …
  </HoverCard.Content>
</HoverCard>`,
        },
        {
          title: "Inline mention",
          description: "A person preview inside running text.",
          preview: (
            <p className="max-w-sm text-sm leading-relaxed">
              Deploy approved by{" "}
              <HoverCard>
                <HoverCard.Trigger>
                  <Button variant="link" className="h-auto p-0">
                    Maya Okafor
                  </Button>
                </HoverCard.Trigger>
                <HoverCard.Content side="top" className="w-64">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <Avatar.Fallback>MO</Avatar.Fallback>
                    </Avatar>
                    <div className="flex flex-col gap-0.5">
                      <p className="text-sm font-semibold">Maya Okafor</p>
                      <p className="text-xs text-muted-foreground">
                        Staff engineer, Platform team
                      </p>
                    </div>
                  </div>
                </HoverCard.Content>
              </HoverCard>{" "}
              after the staging checks passed.
            </p>
          ),
          code: `<p className="text-sm leading-relaxed">
  Deploy approved by{" "}
  <HoverCard>
    <HoverCard.Trigger>
      <Button variant="link" className="h-auto p-0">Maya Okafor</Button>
    </HoverCard.Trigger>
    <HoverCard.Content side="top" className="w-64">
      <div className="flex items-center gap-3">
        <Avatar><Avatar.Fallback>MO</Avatar.Fallback></Avatar>
        <div className="flex flex-col gap-0.5">
          <p className="text-sm font-semibold">Maya Okafor</p>
          <p className="text-xs text-muted-foreground">
            Staff engineer, Platform team
          </p>
        </div>
      </div>
    </HoverCard.Content>
  </HoverCard>{" "}
  after the staging checks passed.
</p>`,
        },
        {
          title: "Link preview",
          description: "Summarise the destination before the click.",
          preview: (
            <HoverCard>
              <HoverCard.Trigger>
                <Button variant="link">Deployment guide</Button>
              </HoverCard.Trigger>
              <HoverCard.Content align="start">
                <div className="flex flex-col gap-1.5">
                  <p className="text-xs text-muted-foreground">docs.acme.co</p>
                  <p className="text-sm font-semibold">Deployment guide</p>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    Set up environments, preview builds and rollbacks for your
                    project.
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Clock className="size-3.5" />6 min read
                  </p>
                </div>
              </HoverCard.Content>
            </HoverCard>
          ),
          code: `<HoverCard>
  <HoverCard.Trigger>
    <Button variant="link">Deployment guide</Button>
  </HoverCard.Trigger>
  <HoverCard.Content align="start">
    <div className="flex flex-col gap-1.5">
      <p className="text-xs text-muted-foreground">docs.acme.co</p>
      <p className="text-sm font-semibold">Deployment guide</p>
      <p className="text-xs leading-relaxed text-muted-foreground">
        Set up environments, preview builds and rollbacks for your project.
      </p>
      <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
        <Clock className="size-3.5" />6 min read
      </p>
    </div>
  </HoverCard.Content>
</HoverCard>`,
        },
        {
          title: "Controlled",
          description: "Read or drive the state with open and onOpenChange.",
          preview: <ControlledHoverCard />,
          code: `const [open, setOpen] = useState(false);

<p className="text-xs text-muted-foreground">
  {open ? "Reviewer list is open" : "Reviewer list is closed"}
</p>

<HoverCard open={open} onOpenChange={setOpen}>
  <HoverCard.Trigger>
    <Button variant="outline" size="sm">3 reviewers</Button>
  </HoverCard.Trigger>
  <HoverCard.Content className="w-56">
    <ul className="flex flex-col gap-2">
      {reviewers.map((reviewer) => (
        <li key={reviewer.name} className="flex items-center gap-2">
          <Avatar size="sm">
            <Avatar.Fallback>{reviewer.initials}</Avatar.Fallback>
          </Avatar>
          {reviewer.name}
        </li>
      ))}
    </ul>
  </HoverCard.Content>
</HoverCard>`,
        },
      ]}
      props={[
        {
          name: "open / defaultOpen",
          type: "boolean",
          description: "Controlled and uncontrolled open state.",
        },
        {
          name: "onOpenChange",
          type: "(open: boolean) => void",
          description: "Fired when the card opens or closes.",
        },
        {
          name: "openDelay",
          type: "number",
          default: "300",
          description: "Milliseconds before opening.",
        },
        {
          name: "closeDelay",
          type: "number",
          default: "150",
          description:
            "Milliseconds before closing, long enough to reach the card.",
        },
        {
          name: "Content side",
          type: '"top" | "right" | "bottom" | "left"',
          default: '"bottom"',
          description: "Preferred side.",
        },
        {
          name: "Content align",
          type: '"start" | "center" | "end"',
          default: '"center"',
          description: "Cross-axis alignment.",
        },
        {
          name: "Content sideOffset",
          type: "number",
          default: "8",
          description: "Gap between trigger and card.",
        },
      ]}
    />
  );
}
