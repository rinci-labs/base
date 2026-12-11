import { Button, Card, Stepper } from "@rinci-labs/ui";
import { CreditCard, ShoppingCart, Truck } from "lucide-react";
import { useState } from "react";
import { ComponentDoc } from "../../component-doc";

const STEPS = [
  { title: "Account", description: "Email and password" },
  { title: "Profile", description: "Name and avatar" },
  { title: "Billing", description: "Card details" },
  { title: "Done", description: "Review and finish" },
];

function StepperDemo() {
  const [step, setStep] = useState(1);

  return (
    <div className="flex w-full flex-col gap-6">
      <Stepper activeStep={step}>
        {STEPS.map((item) => (
          <Stepper.Item
            key={item.title}
            title={item.title}
            description={item.description}
          />
        ))}
      </Stepper>

      <div className="flex gap-2">
        <Button
          size="sm"
          variant="outline"
          onPress={() => setStep((value) => Math.max(value - 1, 0))}
          isDisabled={step === 0}
        >
          Back
        </Button>
        <Button
          size="sm"
          onPress={() =>
            setStep((value) => Math.min(value + 1, STEPS.length - 1))
          }
          isDisabled={step === STEPS.length - 1}
        >
          Next
        </Button>
      </div>
    </div>
  );
}

export function StepperPage() {
  return (
    <ComponentDoc
      name="Stepper"
      description="Shows progress through a multi-step flow."
      examples={[
        {
          title: "Horizontal",
          description:
            "Completed steps show a check. The current step is ringed.",
          preview: <StepperDemo />,
          code: `const [step, setStep] = useState(1);

<Stepper activeStep={step}>
  <Stepper.Item title="Account" description="Email and password" />
  <Stepper.Item title="Profile" description="Name and avatar" />
  <Stepper.Item title="Billing" description="Card details" />
  <Stepper.Item title="Done" description="Review and finish" />
</Stepper>`,
          centered: false,
        },
        {
          title: "Vertical",
          description: "For long flows and narrow columns.",
          preview: (
            <Stepper activeStep={2} orientation="vertical" className="max-w-xs">
              {STEPS.map((item) => (
                <Stepper.Item
                  key={item.title}
                  title={item.title}
                  description={item.description}
                />
              ))}
            </Stepper>
          ),
          code: `<Stepper activeStep={2} orientation="vertical">
  <Stepper.Item title="Account" description="Email and password" />
</Stepper>`,
        },
        {
          title: "Custom icons",
          description: "icon replaces the number and the check.",
          preview: (
            <Stepper activeStep={1}>
              <Stepper.Item
                title="Cart"
                description="3 items"
                icon={<ShoppingCart />}
              />
              <Stepper.Item
                title="Shipping"
                description="Address and method"
                icon={<Truck />}
              />
              <Stepper.Item
                title="Payment"
                description="Card or invoice"
                icon={<CreditCard />}
              />
            </Stepper>
          ),
          code: `<Stepper activeStep={1}>
  <Stepper.Item title="Cart" description="3 items" icon={<ShoppingCart />} />
  <Stepper.Item title="Shipping" description="Address and method" icon={<Truck />} />
  <Stepper.Item title="Payment" description="Card or invoice" icon={<CreditCard />} />
</Stepper>`,
          centered: false,
        },
        {
          title: "Status override",
          description: "status marks a skipped step as upcoming.",
          preview: (
            <Stepper activeStep={3} orientation="vertical" className="max-w-xs">
              <Stepper.Item
                title="Create workspace"
                description="Acme Design"
              />
              <Stepper.Item
                title="Invite teammates"
                description="Skipped for now"
                status="upcoming"
              />
              <Stepper.Item
                title="Connect repository"
                description="acme/web on GitHub"
              />
              <Stepper.Item
                title="Deploy"
                description="Ready for the first build"
              />
            </Stepper>
          ),
          code: `<Stepper activeStep={3} orientation="vertical">
  <Stepper.Item title="Create workspace" description="Acme Design" />
  <Stepper.Item
    title="Invite teammates"
    description="Skipped for now"
    status="upcoming"
  />
  <Stepper.Item title="Connect repository" description="acme/web on GitHub" />
  <Stepper.Item title="Deploy" description="Ready for the first build" />
</Stepper>`,
        },
        {
          title: "Order tracking",
          description: "A vertical stepper inside a Card.",
          preview: (
            <Card className="w-full max-w-sm">
              <Card.Header>
                <Card.Title>Order #4821</Card.Title>
                <Card.Description>Arriving today by 6 PM</Card.Description>
              </Card.Header>
              <Card.Content>
                <Stepper activeStep={2} orientation="vertical">
                  <Stepper.Item
                    title="Order placed"
                    description="Monday, 9:14 AM"
                  />
                  <Stepper.Item title="Packed" description="Monday, 4:02 PM" />
                  <Stepper.Item
                    title="Out for delivery"
                    description="Tuesday, 8:30 AM"
                  />
                  <Stepper.Item
                    title="Delivered"
                    description="Signature required"
                  />
                </Stepper>
              </Card.Content>
            </Card>
          ),
          code: `<Card>
  <Card.Header>
    <Card.Title>Order #4821</Card.Title>
    <Card.Description>Arriving today by 6 PM</Card.Description>
  </Card.Header>
  <Card.Content>
    <Stepper activeStep={2} orientation="vertical">
      <Stepper.Item title="Order placed" description="Monday, 9:14 AM" />
      <Stepper.Item title="Packed" description="Monday, 4:02 PM" />
      <Stepper.Item title="Out for delivery" description="Tuesday, 8:30 AM" />
      <Stepper.Item title="Delivered" description="Signature required" />
    </Stepper>
  </Card.Content>
</Card>`,
        },
      ]}
      props={[
        {
          name: "activeStep",
          type: "number",
          required: true,
          description: "Zero-based index of the current step.",
        },
        {
          name: "orientation",
          type: '"horizontal" | "vertical"',
          default: '"horizontal"',
          description: "Layout direction.",
        },
        {
          name: "Stepper.Item title",
          type: "React.ReactNode",
          required: true,
          description: "Step label.",
        },
        {
          name: "Stepper.Item description",
          type: "React.ReactNode",
          description: "Supporting line under the label.",
        },
        {
          name: "Stepper.Item status",
          type: '"complete" | "current" | "upcoming"',
          description: "Overrides the status derived from activeStep.",
        },
        {
          name: "Stepper.Item icon",
          type: "React.ReactNode",
          description: "Replaces the number or check indicator.",
        },
      ]}
    />
  );
}
