import { Area, Card, Cell, CHART_COLORS, Chart, Pie } from "@rinci-labs/ui";

const sessions = [
  { day: "Mon", sessions: 820 },
  { day: "Tue", sessions: 932 },
  { day: "Wed", sessions: 1140 },
  { day: "Thu", sessions: 987 },
  { day: "Fri", sessions: 1350 },
  { day: "Sat", sessions: 670 },
  { day: "Sun", sessions: 590 },
];

const budget = [
  { name: "Engineering", value: 45 },
  { name: "Design", value: 32 },
  { name: "Marketing", value: 15 },
  { name: "Operations", value: 8 },
];

export function AnalyticsPanel() {
  return (
    <div className="grid gap-4 md:grid-cols-5">
      <Card className="md:col-span-3">
        <Card.Header>
          <Card.Description className="text-xs">
            Sessions this week
          </Card.Description>
          <Card.Title className="text-2xl tabular-nums">6,489</Card.Title>
        </Card.Header>
        <Card.Content>
          <Chart.Container height={200} className="w-full">
            <Chart.Area data={sessions}>
              <defs>
                <linearGradient id="sessions-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="0%"
                    stopColor={CHART_COLORS[3]}
                    stopOpacity={0.28}
                  />
                  <stop
                    offset="100%"
                    stopColor={CHART_COLORS[3]}
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>
              <Chart.Grid />
              <Chart.XAxis dataKey="day" />
              <Chart.YAxis />
              <Chart.Tooltip />
              <Area
                dataKey="sessions"
                type="monotone"
                stroke={CHART_COLORS[3]}
                fill="url(#sessions-fill)"
                strokeWidth={2}
              />
            </Chart.Area>
          </Chart.Container>
        </Card.Content>
      </Card>

      <Card className="md:col-span-2">
        <Card.Header>
          <Card.Title className="text-sm">Budget</Card.Title>
          <Card.Description className="text-xs">
            Share of spend by team
          </Card.Description>
        </Card.Header>
        <Card.Content>
          <Chart.Container height={160} className="w-full">
            <Chart.Pie>
              <Pie
                data={budget}
                dataKey="value"
                nameKey="name"
                innerRadius={48}
                outerRadius={72}
                paddingAngle={2}
              >
                {budget.map((item, i) => (
                  <Cell
                    key={item.name}
                    fill={
                      CHART_COLORS[i % CHART_COLORS.length] ?? "currentColor"
                    }
                  />
                ))}
              </Pie>
              <Chart.Tooltip />
            </Chart.Pie>
          </Chart.Container>
          <ul className="mt-3 space-y-1.5 text-xs">
            {budget.map((item, i) => (
              <li key={item.name} className="flex items-center gap-2">
                <span
                  className="size-2 rounded-full"
                  style={{
                    backgroundColor: CHART_COLORS[i % CHART_COLORS.length],
                  }}
                />
                <span className="text-muted-foreground">{item.name}</span>
                <span className="ml-auto font-medium tabular-nums">
                  {item.value}%
                </span>
              </li>
            ))}
          </ul>
        </Card.Content>
      </Card>
    </div>
  );
}
