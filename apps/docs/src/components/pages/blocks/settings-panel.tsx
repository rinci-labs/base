import { Button, Card, Progress, Separator, Switch } from "@rinci-labs/ui";

const notifications = [
  {
    id: "deploys",
    title: "Deploy results",
    description: "When a production deploy finishes or fails.",
    on: true,
  },
  {
    id: "mentions",
    title: "Mentions",
    description: "When someone mentions you in a comment.",
    on: true,
  },
  {
    id: "digest",
    title: "Weekly digest",
    description: "A summary of activity every Monday.",
    on: false,
  },
];

export function SettingsPanel() {
  return (
    <div className="grid gap-4 md:grid-cols-5">
      <Card className="md:col-span-3">
        <Card.Header>
          <Card.Title className="text-sm">Notifications</Card.Title>
          <Card.Description className="text-xs">
            Choose what reaches your inbox.
          </Card.Description>
        </Card.Header>
        <Card.Content>
          {notifications.map((item, i) => (
            <div key={item.id}>
              {i > 0 && <Separator className="my-3" />}
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p id={`notify-${item.id}`} className="text-sm font-medium">
                    {item.title}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {item.description}
                  </p>
                </div>
                <Switch
                  size="sm"
                  defaultChecked={item.on}
                  aria-labelledby={`notify-${item.id}`}
                />
              </div>
            </div>
          ))}
        </Card.Content>
      </Card>

      <Card className="flex flex-col md:col-span-2">
        <Card.Header>
          <Card.Title className="text-sm">Storage</Card.Title>
          <Card.Description className="text-xs">Team plan</Card.Description>
        </Card.Header>
        <Card.Content className="flex-1 space-y-2">
          <p className="text-2xl font-semibold tracking-tight tabular-nums">
            36 GB
            <span className="text-sm font-normal text-muted-foreground">
              {" "}
              of 50 GB
            </span>
          </p>
          <Progress value={72} aria-label="Storage used" />
          <p className="text-xs text-muted-foreground">
            At this rate the plan fills up in about 6 weeks.
          </p>
        </Card.Content>
        <Card.Footer>
          <Button variant="outline" size="sm" className="w-full">
            Add storage
          </Button>
        </Card.Footer>
      </Card>
    </div>
  );
}
