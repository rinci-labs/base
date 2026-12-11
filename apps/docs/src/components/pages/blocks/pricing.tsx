import { Badge, Button, Card } from "@rinci-labs/ui";
import { cn } from "@rinci-labs/utils";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "$0",
    note: "For side projects",
    features: ["1 project", "Community support", "1 GB storage"],
    cta: "Start free",
  },
  {
    name: "Team",
    price: "$24",
    note: "Per seat, billed monthly",
    features: [
      "Unlimited projects",
      "Role-based access",
      "50 GB storage",
      "Audit log",
    ],
    cta: "Start trial",
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    note: "Annual contract",
    features: ["SSO and SCIM", "Dedicated support", "Custom retention"],
    cta: "Contact sales",
  },
];

export function Pricing() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {plans.map((plan) => (
        <Card
          key={plan.name}
          className={cn(
            "flex flex-col",
            plan.featured && "border-foreground/25 shadow-md",
          )}
        >
          <Card.Header
            action={
              plan.featured ? <Badge size="sm">Popular</Badge> : undefined
            }
          >
            <Card.Title className="text-sm">{plan.name}</Card.Title>
            <Card.Description className="text-xs">{plan.note}</Card.Description>
          </Card.Header>
          <Card.Content className="flex-1 space-y-4">
            <p className="text-3xl font-semibold tracking-tight tabular-nums">
              {plan.price}
              {plan.price.startsWith("$") && plan.price !== "$0" && (
                <span className="text-sm font-normal text-muted-foreground">
                  {" "}
                  /mo
                </span>
              )}
            </p>
            <ul className="space-y-2 text-sm">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2">
                  <Check
                    className="size-4 shrink-0 text-success"
                    aria-hidden="true"
                  />
                  {feature}
                </li>
              ))}
            </ul>
          </Card.Content>
          <Card.Footer>
            <Button
              className="w-full"
              variant={plan.featured ? "default" : "outline"}
            >
              {plan.cta}
            </Button>
          </Card.Footer>
        </Card>
      ))}
    </div>
  );
}
