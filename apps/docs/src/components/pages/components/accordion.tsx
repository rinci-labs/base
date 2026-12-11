import { Accordion, Badge, Button } from "@rinci-labs/ui";
import { CreditCard, ShieldCheck, Users } from "lucide-react";
import * as React from "react";
import { ComponentDoc } from "../../component-doc";

const ITEMS = [
  {
    id: "shipping",
    title: "How long does shipping take?",
    body: "Standard delivery lands in 3–5 business days. Express orders placed before 2pm ship the same day.",
  },
  {
    id: "returns",
    title: "What is the return policy?",
    body: "Unused items can be returned within 30 days. We cover return postage for anything that arrived damaged.",
  },
  {
    id: "support",
    title: "How do I reach support?",
    body: "Email support@example.com or open a ticket from the dashboard. We reply within one business day.",
  },
];

export function AccordionPage() {
  return (
    <ComponentDoc
      name="Accordion"
      description="Stacked panels that expand and collapse, one at a time by default."
      examples={[
        {
          title: "Default",
          description: "One panel open at a time.",
          preview: (
            <Accordion
              className="w-full max-w-md"
              defaultExpandedKeys={["shipping"]}
            >
              {ITEMS.map((item) => (
                <Accordion.Item key={item.id} id={item.id}>
                  <Accordion.Trigger>{item.title}</Accordion.Trigger>
                  <Accordion.Content>{item.body}</Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion>
          ),
          code: `<Accordion defaultExpandedKeys={["shipping"]}>
  <Accordion.Item id="shipping">
    <Accordion.Trigger>How long does shipping take?</Accordion.Trigger>
    <Accordion.Content>Standard delivery lands in 3–5 business days.</Accordion.Content>
  </Accordion.Item>
</Accordion>`,
        },
        {
          title: "Multiple expanded",
          preview: (
            <Accordion
              className="w-full max-w-md"
              variant="separated"
              allowsMultipleExpanded
            >
              {ITEMS.slice(0, 2).map((item) => (
                <Accordion.Item key={item.id} id={item.id}>
                  <Accordion.Trigger>{item.title}</Accordion.Trigger>
                  <Accordion.Content>{item.body}</Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion>
          ),
          code: `<Accordion variant="separated" allowsMultipleExpanded>
  {/* ... */}
</Accordion>`,
        },
        {
          title: "Ghost",
          description: "Dividers only, for dense lists.",
          preview: (
            <Accordion className="w-full max-w-md" variant="ghost">
              {ITEMS.map((item) => (
                <Accordion.Item key={item.id} id={item.id}>
                  <Accordion.Trigger className="px-0">
                    {item.title}
                  </Accordion.Trigger>
                  <Accordion.Content className="px-0">
                    {item.body}
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion>
          ),
          code: `<Accordion variant="ghost">{/* ... */}</Accordion>`,
        },
        {
          title: "Controlled",
          description: "Hold the open panels in state with expandedKeys.",
          preview: <ControlledAccordion />,
          code: `const [expanded, setExpanded] = React.useState<Set<string | number>>(
  new Set(["shipping"]),
);

<Button size="sm" variant="outline" onClick={() => setExpanded(new Set(items.map((item) => item.id)))}>
  Expand all
</Button>
<Button size="sm" variant="outline" onClick={() => setExpanded(new Set())}>
  Collapse all
</Button>

<Accordion
  allowsMultipleExpanded
  expandedKeys={expanded}
  onExpandedChange={setExpanded}
>
  {items.map((item) => (
    <Accordion.Item key={item.id} id={item.id}>
      <Accordion.Trigger>{item.title}</Accordion.Trigger>
      <Accordion.Content>{item.body}</Accordion.Content>
    </Accordion.Item>
  ))}
</Accordion>`,
        },
        {
          title: "Disabled item",
          description: "isDisabled on an item blocks its trigger.",
          preview: (
            <Accordion
              className="w-full max-w-md"
              defaultExpandedKeys={["members"]}
            >
              <Accordion.Item id="members">
                <Accordion.Trigger>Members</Accordion.Trigger>
                <Accordion.Content>
                  Invite up to 10 teammates and give each one a role.
                </Accordion.Content>
              </Accordion.Item>
              <Accordion.Item id="billing">
                <Accordion.Trigger>Billing</Accordion.Trigger>
                <Accordion.Content>
                  Invoices go to the workspace owner on the first of each month.
                </Accordion.Content>
              </Accordion.Item>
              <Accordion.Item id="audit" isDisabled>
                <Accordion.Trigger>Audit log</Accordion.Trigger>
                <Accordion.Content>
                  Available on the Enterprise plan.
                </Accordion.Content>
              </Accordion.Item>
            </Accordion>
          ),
          code: `<Accordion defaultExpandedKeys={["members"]}>
  <Accordion.Item id="members">
    <Accordion.Trigger>Members</Accordion.Trigger>
    <Accordion.Content>
      Invite up to 10 teammates and give each one a role.
    </Accordion.Content>
  </Accordion.Item>
  <Accordion.Item id="billing">
    <Accordion.Trigger>Billing</Accordion.Trigger>
    <Accordion.Content>
      Invoices go to the workspace owner on the first of each month.
    </Accordion.Content>
  </Accordion.Item>
  <Accordion.Item id="audit" isDisabled>
    <Accordion.Trigger>Audit log</Accordion.Trigger>
    <Accordion.Content>Available on the Enterprise plan.</Accordion.Content>
  </Accordion.Item>
</Accordion>`,
        },
        {
          title: "Setup checklist",
          description: "Icons and badges inside the trigger.",
          preview: (
            <Accordion className="w-full max-w-md" variant="separated">
              <Accordion.Item id="team">
                <Accordion.Trigger>
                  <span className="flex flex-1 items-center gap-2">
                    <Users className="size-4 text-muted-foreground" />
                    Invite your team
                    <Badge variant="success" size="sm" className="ml-auto">
                      Done
                    </Badge>
                  </span>
                </Accordion.Trigger>
                <Accordion.Content>
                  Three teammates have joined the workspace.
                </Accordion.Content>
              </Accordion.Item>
              <Accordion.Item id="payment">
                <Accordion.Trigger>
                  <span className="flex flex-1 items-center gap-2">
                    <CreditCard className="size-4 text-muted-foreground" />
                    Add a payment method
                    <Badge variant="warning" size="sm" className="ml-auto">
                      Required
                    </Badge>
                  </span>
                </Accordion.Trigger>
                <Accordion.Content>
                  Your trial ends in 6 days. Add a card to keep your projects
                  active.
                </Accordion.Content>
              </Accordion.Item>
              <Accordion.Item id="security">
                <Accordion.Trigger>
                  <span className="flex flex-1 items-center gap-2">
                    <ShieldCheck className="size-4 text-muted-foreground" />
                    Turn on two-step sign-in
                    <Badge variant="ghost" size="sm" className="ml-auto">
                      Optional
                    </Badge>
                  </span>
                </Accordion.Trigger>
                <Accordion.Content>
                  Ask for a one-time code each time someone signs in.
                </Accordion.Content>
              </Accordion.Item>
            </Accordion>
          ),
          code: `<Accordion variant="separated">
  <Accordion.Item id="team">
    <Accordion.Trigger>
      <span className="flex flex-1 items-center gap-2">
        <Users className="size-4 text-muted-foreground" />
        Invite your team
        <Badge variant="success" size="sm" className="ml-auto">Done</Badge>
      </span>
    </Accordion.Trigger>
    <Accordion.Content>
      Three teammates have joined the workspace.
    </Accordion.Content>
  </Accordion.Item>
  <Accordion.Item id="payment">
    <Accordion.Trigger>
      <span className="flex flex-1 items-center gap-2">
        <CreditCard className="size-4 text-muted-foreground" />
        Add a payment method
        <Badge variant="warning" size="sm" className="ml-auto">Required</Badge>
      </span>
    </Accordion.Trigger>
    <Accordion.Content>
      Your trial ends in 6 days. Add a card to keep your projects active.
    </Accordion.Content>
  </Accordion.Item>
  <Accordion.Item id="security">
    <Accordion.Trigger>
      <span className="flex flex-1 items-center gap-2">
        <ShieldCheck className="size-4 text-muted-foreground" />
        Turn on two-step sign-in
        <Badge variant="ghost" size="sm" className="ml-auto">Optional</Badge>
      </span>
    </Accordion.Trigger>
    <Accordion.Content>
      Ask for a one-time code each time someone signs in.
    </Accordion.Content>
  </Accordion.Item>
</Accordion>`,
        },
      ]}
      props={[
        {
          name: "variant",
          type: '"bordered" | "separated" | "ghost"',
          default: '"bordered"',
          description: "Border style of the container and items.",
        },
        {
          name: "allowsMultipleExpanded",
          type: "boolean",
          default: "false",
          description: "Keep more than one panel open at a time.",
        },
        {
          name: "expandedKeys",
          type: "Iterable<Key>",
          description: "Controlled set of expanded item ids.",
        },
        {
          name: "defaultExpandedKeys",
          type: "Iterable<Key>",
          description: "Item ids expanded on first render.",
        },
        {
          name: "onExpandedChange",
          type: "(keys: Set<Key>) => void",
          description: "Fired when the expanded set changes.",
        },
      ]}
    />
  );
}

function ControlledAccordion() {
  const [expanded, setExpanded] = React.useState<Set<string | number>>(
    new Set(["shipping"]),
  );
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex gap-2">
        <Button
          size="sm"
          variant="outline"
          onClick={() => setExpanded(new Set(ITEMS.map((item) => item.id)))}
        >
          Expand all
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => setExpanded(new Set())}
        >
          Collapse all
        </Button>
      </div>
      <Accordion
        allowsMultipleExpanded
        expandedKeys={expanded}
        onExpandedChange={setExpanded}
      >
        {ITEMS.map((item) => (
          <Accordion.Item key={item.id} id={item.id}>
            <Accordion.Trigger>{item.title}</Accordion.Trigger>
            <Accordion.Content>{item.body}</Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion>
    </div>
  );
}
