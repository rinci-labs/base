import {
  Card,
  Cell,
  CHART_COLORS,
  Chart,
  PolarRadiusAxis,
  ReferenceLine,
} from "@rinci-labs/ui";
import { ComponentDoc } from "../../component-doc";

// ── Shared sample data ──────────────────────────────────────────────────────
const monthly = [
  { month: "Jan", revenue: 4200, expenses: 2800 },
  { month: "Feb", revenue: 5100, expenses: 3100 },
  { month: "Mar", revenue: 4700, expenses: 2600 },
  { month: "Apr", revenue: 6300, expenses: 3400 },
  { month: "May", revenue: 7200, expenses: 3900 },
  { month: "Jun", revenue: 6800, expenses: 3600 },
];

const stackedData = [
  { month: "Jan", design: 1200, engineering: 2400, marketing: 600 },
  { month: "Feb", design: 1400, engineering: 2800, marketing: 900 },
  { month: "Mar", design: 1100, engineering: 2200, marketing: 1400 },
  { month: "Apr", design: 1600, engineering: 3100, marketing: 1600 },
  { month: "May", design: 1900, engineering: 3600, marketing: 1700 },
  { month: "Jun", design: 1700, engineering: 3300, marketing: 1800 },
];

const weeklyVisitors = [
  { day: "Mon", sessions: 820, bounceRate: 42 },
  { day: "Tue", sessions: 932, bounceRate: 38 },
  { day: "Wed", sessions: 1140, bounceRate: 35 },
  { day: "Thu", sessions: 987, bounceRate: 40 },
  { day: "Fri", sessions: 1350, bounceRate: 33 },
  { day: "Sat", sessions: 670, bounceRate: 55 },
  { day: "Sun", sessions: 590, bounceRate: 60 },
];

const categories = [
  { name: "Design", value: 32 },
  { name: "Engineering", value: 45 },
  { name: "Marketing", value: 15 },
  { name: "Operations", value: 8 },
];

const radarData = [
  { subject: "Speed", A: 90, B: 70 },
  { subject: "Quality", A: 75, B: 85 },
  { subject: "Cost", A: 60, B: 80 },
  { subject: "Support", A: 85, B: 65 },
  { subject: "Scale", A: 70, B: 90 },
];

const scatterData = [
  { x: 10, y: 30, z: 200 },
  { x: 30, y: 20, z: 150 },
  { x: 45, y: 70, z: 300 },
  { x: 60, y: 40, z: 100 },
  { x: 75, y: 55, z: 250 },
  { x: 90, y: 80, z: 180 },
  { x: 20, y: 60, z: 220 },
  { x: 50, y: 90, z: 130 },
];

// ── Chart doc page ──────────────────────────────────────────────────────────
export function ChartPage() {
  return (
    <ComponentDoc
      name="Chart"
      description="Line, bar, area, pie, radar, and scatter charts themed with CSS variables."
      examples={[
        {
          title: "Line chart",
          description: "Multiple series with a grid, axes, and tooltip.",
          centered: false,
          preview: (
            <Chart.Container height={240} className="w-full">
              <Chart.Line data={monthly}>
                <Chart.Grid />
                <Chart.XAxis dataKey="month" />
                <Chart.YAxis />
                <Chart.Tooltip />
                <Chart.Legend />
                <Chart.LineSeries dataKey="revenue" stroke={CHART_COLORS[0]} />
                <Chart.LineSeries dataKey="expenses" stroke={CHART_COLORS[3]} />
              </Chart.Line>
            </Chart.Container>
          ),
          code: `import { Chart, CHART_COLORS } from "@rinci-labs/ui";

<Chart.Container height={240}>
  <Chart.Line data={data}>
    <Chart.Grid />
    <Chart.XAxis dataKey="month" />
    <Chart.YAxis />
    <Chart.Tooltip />
    <Chart.Legend />
    <Chart.LineSeries dataKey="revenue" stroke={CHART_COLORS[0]} />
    <Chart.LineSeries dataKey="expenses" stroke={CHART_COLORS[3]} />
  </Chart.Line>
</Chart.Container>`,
        },
        {
          title: "Step line chart",
          description:
            "Step interpolation, for discrete state changes over time.",
          centered: false,
          preview: (
            <Chart.Container height={240} className="w-full">
              <Chart.Line data={monthly}>
                <Chart.Grid />
                <Chart.XAxis dataKey="month" />
                <Chart.YAxis />
                <Chart.Tooltip />
                <Chart.LineSeries
                  dataKey="revenue"
                  stroke={CHART_COLORS[0]}
                  type="stepAfter"
                />
                <Chart.LineSeries
                  dataKey="expenses"
                  stroke={CHART_COLORS[2]}
                  type="stepAfter"
                  strokeDasharray="4 4"
                />
              </Chart.Line>
            </Chart.Container>
          ),
          code: `import { Chart, CHART_COLORS } from "@rinci-labs/ui";

<Chart.Container height={240}>
  <Chart.Line data={data}>
    <Chart.Grid />
    <Chart.XAxis dataKey="month" />
    <Chart.YAxis />
    <Chart.Tooltip />
    <Chart.LineSeries dataKey="revenue" stroke={CHART_COLORS[0]} type="stepAfter" />
    <Chart.LineSeries dataKey="expenses" stroke={CHART_COLORS[2]} type="stepAfter" strokeDasharray="4 4" />
  </Chart.Line>
</Chart.Container>`,
        },
        {
          title: "Bar chart",
          description: "Grouped bars for multiple series.",
          centered: false,
          preview: (
            <Chart.Container height={240} className="w-full">
              <Chart.Bar data={monthly}>
                <Chart.Grid />
                <Chart.XAxis dataKey="month" />
                <Chart.YAxis />
                <Chart.Tooltip />
                <Chart.Legend />
                <Chart.BarSeries
                  dataKey="revenue"
                  fill={CHART_COLORS[0]}
                  radius={[4, 4, 0, 0]}
                />
                <Chart.BarSeries
                  dataKey="expenses"
                  fill={CHART_COLORS[3]}
                  radius={[4, 4, 0, 0]}
                />
              </Chart.Bar>
            </Chart.Container>
          ),
          code: `import { Chart, CHART_COLORS } from "@rinci-labs/ui";

<Chart.Container height={240}>
  <Chart.Bar data={data}>
    <Chart.Grid />
    <Chart.XAxis dataKey="month" />
    <Chart.YAxis />
    <Chart.Tooltip />
    <Chart.Legend />
    <Chart.BarSeries dataKey="revenue" fill={CHART_COLORS[0]} radius={[4, 4, 0, 0]} />
    <Chart.BarSeries dataKey="expenses" fill={CHART_COLORS[3]} radius={[4, 4, 0, 0]} />
  </Chart.Bar>
</Chart.Container>`,
        },
        {
          title: "Stacked bar chart",
          description: "Stacked series that show parts of a whole.",
          centered: false,
          preview: (
            <Chart.Container height={240} className="w-full">
              <Chart.Bar data={stackedData}>
                <Chart.Grid />
                <Chart.XAxis dataKey="month" />
                <Chart.YAxis />
                <Chart.Tooltip />
                <Chart.Legend />
                <Chart.BarSeries
                  dataKey="engineering"
                  stackId="a"
                  fill={CHART_COLORS[0]}
                  radius={[0, 0, 0, 0]}
                />
                <Chart.BarSeries
                  dataKey="design"
                  stackId="a"
                  fill={CHART_COLORS[1]}
                  radius={[0, 0, 0, 0]}
                />
                <Chart.BarSeries
                  dataKey="marketing"
                  stackId="a"
                  fill={CHART_COLORS[2]}
                  radius={[4, 4, 0, 0]}
                />
              </Chart.Bar>
            </Chart.Container>
          ),
          code: `import { Chart, CHART_COLORS } from "@rinci-labs/ui";

<Chart.Container height={240}>
  <Chart.Bar data={data}>
    <Chart.Grid />
    <Chart.XAxis dataKey="month" />
    <Chart.YAxis />
    <Chart.Tooltip />
    <Chart.Legend />
    <Chart.BarSeries dataKey="engineering" stackId="a" fill={CHART_COLORS[0]} />
    <Chart.BarSeries dataKey="design" stackId="a" fill={CHART_COLORS[1]} />
    <Chart.BarSeries dataKey="marketing" stackId="a" fill={CHART_COLORS[2]} radius={[4, 4, 0, 0]} />
  </Chart.Bar>
</Chart.Container>`,
        },
        {
          title: "Horizontal bar chart",
          description: "Horizontal bars, for ranking named categories.",
          centered: false,
          preview: (
            <Chart.Container height={240} className="w-full">
              <Chart.Bar data={stackedData} layout="vertical">
                <Chart.Grid horizontal={false} />
                <Chart.XAxis type="number" />
                <Chart.YAxis type="category" dataKey="month" width={36} />
                <Chart.Tooltip />
                <Chart.BarSeries
                  dataKey="engineering"
                  fill={CHART_COLORS[0]}
                  radius={[0, 4, 4, 0]}
                />
              </Chart.Bar>
            </Chart.Container>
          ),
          code: `import { Chart, CHART_COLORS } from "@rinci-labs/ui";

<Chart.Container height={240}>
  <Chart.Bar data={data} layout="vertical">
    <Chart.Grid horizontal={false} />
    <Chart.XAxis type="number" />
    <Chart.YAxis type="category" dataKey="month" width={36} />
    <Chart.Tooltip />
    <Chart.BarSeries dataKey="engineering" fill={CHART_COLORS[0]} radius={[0, 4, 4, 0]} />
  </Chart.Bar>
</Chart.Container>`,
        },
        {
          title: "Two measures",
          description:
            "Measures on different scales get separate charts, not two y-axes.",
          centered: false,
          preview: (
            <div className="flex w-full flex-col gap-4">
              <div className="flex flex-col gap-1">
                <p className="text-xs font-medium text-muted-foreground">
                  Sessions
                </p>
                <Chart.Container height={150} className="w-full">
                  <Chart.Bar data={weeklyVisitors}>
                    <Chart.Grid />
                    <Chart.XAxis dataKey="day" />
                    <Chart.YAxis />
                    <Chart.Tooltip cursor="band" />
                    <Chart.BarSeries
                      dataKey="sessions"
                      fill={CHART_COLORS[0]}
                    />
                  </Chart.Bar>
                </Chart.Container>
              </div>

              <div className="flex flex-col gap-1">
                <p className="text-xs font-medium text-muted-foreground">
                  Bounce rate (%)
                </p>
                <Chart.Container height={130} className="w-full">
                  <Chart.Line data={weeklyVisitors}>
                    <Chart.Grid />
                    <Chart.XAxis dataKey="day" />
                    <Chart.YAxis domain={[0, 100]} />
                    <Chart.Tooltip />
                    <ReferenceLine
                      y={45}
                      stroke={CHART_COLORS[4]}
                      strokeDasharray="4 4"
                      label={{
                        value: "Target",
                        fill: CHART_COLORS[4],
                        fontSize: 11,
                      }}
                    />
                    <Chart.LineSeries
                      dataKey="bounceRate"
                      stroke={CHART_COLORS[3]}
                      type="monotone"
                    />
                  </Chart.Line>
                </Chart.Container>
              </div>
            </div>
          ),
          code: `import { Chart, CHART_COLORS, ReferenceLine } from "@rinci-labs/ui";

// Two scales never share one plot. Each measure gets its own chart, and the
// shared x-axis still lets the eye read them together.
<Chart.Container height={150}>
  <Chart.Bar data={data}>
    <Chart.Grid />
    <Chart.XAxis dataKey="day" />
    <Chart.YAxis />
    <Chart.Tooltip cursor="band" />
    <Chart.BarSeries dataKey="sessions" fill={CHART_COLORS[0]} />
  </Chart.Bar>
</Chart.Container>

<Chart.Container height={130}>
  <Chart.Line data={data}>
    <Chart.Grid />
    <Chart.XAxis dataKey="day" />
    <Chart.YAxis domain={[0, 100]} />
    <Chart.Tooltip />
    <ReferenceLine y={45} stroke={CHART_COLORS[4]} strokeDasharray="4 4" />
    <Chart.LineSeries dataKey="bounceRate" stroke={CHART_COLORS[3]} type="monotone" />
  </Chart.Line>
</Chart.Container>`,
        },
        {
          title: "Area chart",
          description: "One series with a gradient fill.",
          centered: false,
          preview: (
            <Chart.Container height={240} className="w-full">
              <Chart.Area data={monthly}>
                <defs>
                  <linearGradient id="fillRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="5%"
                      stopColor={CHART_COLORS[0]}
                      stopOpacity={0.3}
                    />
                    <stop
                      offset="95%"
                      stopColor={CHART_COLORS[0]}
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>
                <Chart.Grid />
                <Chart.XAxis dataKey="month" />
                <Chart.YAxis />
                <Chart.Tooltip />
                <Chart.AreaSeries
                  dataKey="revenue"
                  stroke={CHART_COLORS[0]}
                  fill="url(#fillRevenue)"
                />
              </Chart.Area>
            </Chart.Container>
          ),
          code: `import { Chart, CHART_COLORS } from "@rinci-labs/ui";

<Chart.Container height={240}>
  <Chart.Area data={data}>
    <defs>
      <linearGradient id="fillRevenue" x1="0" y1="0" x2="0" y2="1">
        <stop offset="5%" stopColor={CHART_COLORS[0]} stopOpacity={0.3} />
        <stop offset="95%" stopColor={CHART_COLORS[0]} stopOpacity={0} />
      </linearGradient>
    </defs>
    <Chart.Grid />
    <Chart.XAxis dataKey="month" />
    <Chart.YAxis />
    <Chart.Tooltip />
    <Chart.AreaSeries dataKey="revenue" stroke={CHART_COLORS[0]} fill="url(#fillRevenue)" />
  </Chart.Area>
</Chart.Container>`,
        },
        {
          title: "Multi-series area",
          description: "Two overlapping series, each with a gradient fill.",
          centered: false,
          preview: (
            <Chart.Container height={240} className="w-full">
              <Chart.Area data={monthly}>
                <defs>
                  <linearGradient id="fillRev2" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="5%"
                      stopColor={CHART_COLORS[0]}
                      stopOpacity={0.25}
                    />
                    <stop
                      offset="95%"
                      stopColor={CHART_COLORS[0]}
                      stopOpacity={0}
                    />
                  </linearGradient>
                  <linearGradient id="fillExp2" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="5%"
                      stopColor={CHART_COLORS[3]}
                      stopOpacity={0.25}
                    />
                    <stop
                      offset="95%"
                      stopColor={CHART_COLORS[3]}
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>
                <Chart.Grid />
                <Chart.XAxis dataKey="month" />
                <Chart.YAxis />
                <Chart.Tooltip />
                <Chart.Legend />
                <Chart.AreaSeries
                  dataKey="revenue"
                  stroke={CHART_COLORS[0]}
                  fill="url(#fillRev2)"
                />
                <Chart.AreaSeries
                  dataKey="expenses"
                  stroke={CHART_COLORS[3]}
                  fill="url(#fillExp2)"
                />
              </Chart.Area>
            </Chart.Container>
          ),
          code: `import { Chart, CHART_COLORS } from "@rinci-labs/ui";

<Chart.Container height={240}>
  <Chart.Area data={data}>
    <defs>
      <linearGradient id="fillRevenue" x1="0" y1="0" x2="0" y2="1">
        <stop offset="5%" stopColor={CHART_COLORS[0]} stopOpacity={0.25} />
        <stop offset="95%" stopColor={CHART_COLORS[0]} stopOpacity={0} />
      </linearGradient>
      <linearGradient id="fillExpenses" x1="0" y1="0" x2="0" y2="1">
        <stop offset="5%" stopColor={CHART_COLORS[3]} stopOpacity={0.25} />
        <stop offset="95%" stopColor={CHART_COLORS[3]} stopOpacity={0} />
      </linearGradient>
    </defs>
    <Chart.Grid />
    <Chart.XAxis dataKey="month" />
    <Chart.YAxis />
    <Chart.Tooltip />
    <Chart.Legend />
    <Chart.AreaSeries dataKey="revenue" stroke={CHART_COLORS[0]} fill="url(#fillRevenue)" />
    <Chart.AreaSeries dataKey="expenses" stroke={CHART_COLORS[3]} fill="url(#fillExpenses)" />
  </Chart.Area>
</Chart.Container>`,
        },
        {
          title: "Pie chart",
          description: "Labeled segments in theme colors.",
          preview: (
            <Chart.Container height={240} className="w-full">
              <Chart.Pie>
                <Chart.PieSeries
                  data={categories}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                  label={({ name, percent }) =>
                    `${name} ${((percent ?? 0) * 100).toFixed(0)}%`
                  }
                  labelLine={false}
                >
                  {categories.map((_, i) => (
                    <Cell key={i} fill={CHART_COLORS[i] ?? "currentColor"} />
                  ))}
                </Chart.PieSeries>
                <Chart.Tooltip />
              </Chart.Pie>
            </Chart.Container>
          ),
          code: `import { Chart, CHART_COLORS, Cell } from "@rinci-labs/ui";

<Chart.Container height={240}>
  <Chart.Pie>
    <Chart.PieSeries data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90}
      label={({ name, percent }) => \`\${name} \${(percent * 100).toFixed(0)}%\`}
      labelLine={false}
    >
      {data.map((_, i) => (
        <Cell key={i} fill={CHART_COLORS[i] ?? "currentColor"} />
      ))}
    </Chart.PieSeries>
    <Chart.Tooltip />
  </Chart.Pie>
</Chart.Container>`,
        },
        {
          title: "Donut chart",
          description: "A pie chart with an inner radius.",
          preview: (
            <Chart.Container height={240} className="w-full">
              <Chart.Pie>
                <Chart.PieSeries
                  data={categories}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={90}
                >
                  {categories.map((_, i) => (
                    <Cell key={i} fill={CHART_COLORS[i] ?? "currentColor"} />
                  ))}
                </Chart.PieSeries>
                <Chart.Tooltip />
                <Chart.Legend />
              </Chart.Pie>
            </Chart.Container>
          ),
          code: `import { Chart, CHART_COLORS, Cell } from "@rinci-labs/ui";

<Chart.Container height={240}>
  <Chart.Pie>
    <Chart.PieSeries data={data} dataKey="value" nameKey="name"
      cx="50%" cy="50%" innerRadius={55} outerRadius={90}
    >
      {data.map((_, i) => (
        <Cell key={i} fill={CHART_COLORS[i] ?? "currentColor"} />
      ))}
    </Chart.PieSeries>
    <Chart.Tooltip />
    <Chart.Legend />
  </Chart.Pie>
</Chart.Container>`,
        },
        {
          title: "Radar chart",
          description: "Compares several entities across dimensions.",
          preview: (
            <Chart.Container height={260} className="w-full">
              <Chart.Radar data={radarData}>
                <Chart.PolarGrid />
                <Chart.PolarAxis dataKey="subject" />
                <PolarRadiusAxis
                  angle={90}
                  domain={[0, 100]}
                  tick={false}
                  axisLine={false}
                />
                <Chart.RadarSeries
                  dataKey="A"
                  stroke={CHART_COLORS[0]}
                  fill={CHART_COLORS[0]}
                  fillOpacity={0.25}
                />
                <Chart.RadarSeries
                  dataKey="B"
                  stroke={CHART_COLORS[1]}
                  fill={CHART_COLORS[1]}
                  fillOpacity={0.25}
                />
                <Chart.Legend />
              </Chart.Radar>
            </Chart.Container>
          ),
          code: `import { Chart, CHART_COLORS, PolarRadiusAxis } from "@rinci-labs/ui";

<Chart.Container height={260}>
  <Chart.Radar data={data}>
    <Chart.PolarGrid />
    <Chart.PolarAxis dataKey="subject" />
    <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} axisLine={false} />
    <Chart.RadarSeries dataKey="A" stroke={CHART_COLORS[0]} fill={CHART_COLORS[0]} fillOpacity={0.25} />
    <Chart.RadarSeries dataKey="B" stroke={CHART_COLORS[1]} fill={CHART_COLORS[1]} fillOpacity={0.25} />
    <Chart.Legend />
  </Chart.Radar>
</Chart.Container>`,
        },
        {
          title: "Scatter chart",
          description: "Shows how two numeric variables relate.",
          preview: (
            <Chart.Container height={240} className="w-full">
              <Chart.Scatter>
                <Chart.Grid />
                <Chart.XAxis dataKey="x" type="number" name="Effort" unit="h" />
                <Chart.YAxis dataKey="y" type="number" name="Impact" unit="%" />
                <Chart.Tooltip cursor="line" />
                <Chart.ScatterSeries
                  data={scatterData}
                  fill={CHART_COLORS[0]}
                  fillOpacity={0.8}
                />
              </Chart.Scatter>
            </Chart.Container>
          ),
          code: `import { Chart, CHART_COLORS } from "@rinci-labs/ui";

const data = [
  { x: 10, y: 30 }, { x: 30, y: 20 }, { x: 45, y: 70 },
  { x: 60, y: 40 }, { x: 75, y: 55 }, { x: 90, y: 80 },
];

<Chart.Container height={240}>
  <Chart.Scatter>
    <Chart.Grid />
    <Chart.XAxis dataKey="x" type="number" name="Effort" unit="h" />
    <Chart.YAxis dataKey="y" type="number" name="Impact" unit="%" />
    <Chart.Tooltip cursor="line" />
    <Chart.ScatterSeries data={data} fill={CHART_COLORS[0]} fillOpacity={0.8} />
  </Chart.Scatter>
</Chart.Container>`,
        },
        {
          title: "Sparkline",
          description: "An area series with no axes, inside a stat card.",
          preview: (
            <Card className="w-full max-w-xs">
              <Card.Content className="flex flex-col gap-3">
                <div>
                  <p className="text-sm text-muted-foreground">
                    Sessions this week
                  </p>
                  <p className="text-2xl font-semibold">6,489</p>
                </div>
                <Chart.Container height={56}>
                  <Chart.Area
                    data={weeklyVisitors}
                    margin={{ top: 4, right: 0, bottom: 0, left: 0 }}
                  >
                    <Chart.AreaSeries
                      dataKey="sessions"
                      type="monotone"
                      stroke={CHART_COLORS[0]}
                      fill={CHART_COLORS[0]}
                    />
                  </Chart.Area>
                </Chart.Container>
              </Card.Content>
            </Card>
          ),
          code: `import { Card, Chart, CHART_COLORS } from "@rinci-labs/ui";

<Card>
  <Card.Content className="flex flex-col gap-3">
    <div>
      <p className="text-sm text-muted-foreground">Sessions this week</p>
      <p className="text-2xl font-semibold">6,489</p>
    </div>
    <Chart.Container height={56}>
      <Chart.Area data={data} margin={{ top: 4, right: 0, bottom: 0, left: 0 }}>
        <Chart.AreaSeries
          dataKey="sessions"
          type="monotone"
          stroke={CHART_COLORS[0]}
          fill={CHART_COLORS[0]}
        />
      </Chart.Area>
    </Chart.Container>
  </Card.Content>
</Card>`,
        },
      ]}
      props={[
        {
          name: "Chart.Container › height",
          type: "number | string",
          default: "300",
          description: "Wrapper height in px, or a CSS value.",
        },
        {
          name: "Chart.Container › className",
          type: "string",
          description: "Extra classes for the wrapper div.",
        },
        {
          name: "CHART_COLORS",
          type: "readonly string[]",
          description:
            "Five palette tokens mapped to the --chart-1…5 CSS variables.",
        },
        {
          name: "Chart.Grid",
          type: "CartesianGridProps",
          description:
            "Pre-styled CartesianGrid. Accepts all its recharts props.",
        },
        {
          name: "Chart.XAxis / YAxis",
          type: "XAxisProps / YAxisProps",
          description:
            "Pre-styled axes in muted-foreground. Accept all recharts props.",
        },
        {
          name: "Chart.Tooltip",
          type: "TooltipProps",
          description: "Themed tooltip with popover background and color dots.",
        },
        {
          name: "Chart.Legend",
          type: "LegendProps",
          description: "Pre-styled legend in muted-foreground text.",
        },
        {
          name: "Chart.PolarGrid / PolarAxis",
          type: "PolarGridProps / PolarAngleAxisProps",
          description: "Pre-styled polar primitives for radar charts.",
        },
      ]}
    />
  );
}
