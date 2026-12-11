import {
  Badge,
  Bar,
  Card,
  CHART_COLORS,
  Chart,
  ReferenceLine,
  ToggleGroup,
} from "@rinci-labs/ui";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

const stats = [
  { label: "Revenue", value: "$45,231", change: "+20.1%", up: true },
  { label: "Active users", value: "2,350", change: "+12.5%", up: true },
  { label: "New orders", value: "189", change: "+4.3%", up: true },
  { label: "Churn", value: "1.2%", change: "-0.4%", up: false },
];

const revenue = [
  { month: "Jan", revenue: 4200 },
  { month: "Feb", revenue: 5100 },
  { month: "Mar", revenue: 4700 },
  { month: "Apr", revenue: 6300 },
  { month: "May", revenue: 7200 },
  { month: "Jun", revenue: 6800 },
];

export function StatsOverview() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs text-muted-foreground">{stat.label}</p>
              <Badge
                size="sm"
                variant={stat.up ? "success" : "destructive"}
                className="gap-0.5 tabular-nums"
              >
                {stat.up ? (
                  <ArrowUpRight className="size-3" aria-hidden="true" />
                ) : (
                  <ArrowDownRight className="size-3" aria-hidden="true" />
                )}
                {stat.change}
              </Badge>
            </div>
            <p className="mt-2 text-2xl font-semibold tracking-tight tabular-nums">
              {stat.value}
            </p>
          </Card>
        ))}
      </div>

      <Card>
        <Card.Header
          action={
            <ToggleGroup
              variant="segmented"
              selectionMode="single"
              defaultSelectedKeys={["6m"]}
              disallowEmptySelection
              aria-label="Range"
            >
              <ToggleGroup.Item id="30d" size="sm">
                30d
              </ToggleGroup.Item>
              <ToggleGroup.Item id="6m" size="sm">
                6m
              </ToggleGroup.Item>
              <ToggleGroup.Item id="1y" size="sm">
                1y
              </ToggleGroup.Item>
            </ToggleGroup>
          }
        >
          <Card.Title className="text-sm">Revenue</Card.Title>
          <Card.Description className="text-xs">
            Monthly revenue against a $6,000 target
          </Card.Description>
        </Card.Header>
        <Card.Content>
          <Chart.Container height={220} className="w-full">
            <Chart.Bar data={revenue}>
              <Chart.Grid />
              <Chart.XAxis dataKey="month" />
              <Chart.YAxis />
              <Chart.Tooltip />
              <Bar
                dataKey="revenue"
                fill={CHART_COLORS[3]}
                radius={[6, 6, 0, 0]}
              />
              <ReferenceLine
                y={6000}
                stroke={CHART_COLORS[0]}
                strokeDasharray="4 4"
                label={{
                  value: "Target",
                  fill: CHART_COLORS[0],
                  fontSize: 11,
                  position: "insideTopRight",
                }}
              />
            </Chart.Bar>
          </Chart.Container>
        </Card.Content>
      </Card>
    </div>
  );
}
