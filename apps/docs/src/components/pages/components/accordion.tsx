import { Accordion } from "@rinci-labs/ui";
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
