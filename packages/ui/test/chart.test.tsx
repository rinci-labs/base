import { describe, expect, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import { Chart } from "../src/components/chart";

const DATA = [
  { month: "Jan", desktop: 120, mobile: 80 },
  { month: "Feb", desktop: 180, mobile: 110 },
  { month: "Mar", desktop: 150, mobile: 95 },
];

describe("Chart", () => {
  test("line chart renders with data, axes, grid, tooltip and legend", () => {
    const { container } = render(
      <Chart.Line width={400} height={240} data={DATA}>
        <Chart.Grid />
        <Chart.XAxis dataKey="month" />
        <Chart.YAxis />
        <Chart.Tooltip />
        <Chart.Legend />
        <Chart.LineSeries dataKey="desktop" stroke="var(--color-chart-1)" />
        <Chart.LineSeries dataKey="mobile" stroke="var(--color-chart-2)" />
      </Chart.Line>,
    );
    expect(container.querySelector("svg")).toBeTruthy();
    expect(screen.getByText("desktop")).toBeTruthy();
    expect(screen.getByText("mobile")).toBeTruthy();
  });

  test("bar, area and pie charts render inside Chart.Container", () => {
    const { container } = render(
      <>
        <Chart.Container height={200}>
          <Chart.Bar data={DATA}>
            <Chart.BarSeries dataKey="desktop" stacked />
          </Chart.Bar>
        </Chart.Container>
        <Chart.Container height={200} className="custom">
          <Chart.Area data={DATA}>
            <Chart.AreaSeries dataKey="mobile" />
          </Chart.Area>
        </Chart.Container>
        <Chart.Pie width={200} height={200}>
          <Chart.PieSeries data={DATA} dataKey="desktop" nameKey="month" />
        </Chart.Pie>
      </>,
    );
    const wrapper = container.querySelector(".custom") as HTMLElement;
    expect(wrapper.style.height).toBe("200px");
  });

  test("tooltip content lists each series, applies the formatter and a total", () => {
    render(
      <Chart.TooltipContent
        active
        label="Feb"
        showTotal
        formatter={(value, name) => [`$${value}`, name.toUpperCase()]}
        payload={[
          { name: "desktop", value: 180, color: "red" },
          { name: "mobile", value: 110, color: "blue" },
        ]}
      />,
    );
    expect(screen.getByText("Feb")).toBeTruthy();
    expect(screen.getByText("DESKTOP")).toBeTruthy();
    expect(screen.getByText("$180")).toBeTruthy();
    expect(screen.getByText("Total")).toBeTruthy();
    expect(screen.getByText("290")).toBeTruthy();
  });

  test("tooltip content renders nothing when inactive", () => {
    const { container } = render(
      <Chart.TooltipContent active={false} payload={[{ value: 1 }]} />,
    );
    expect(container.innerHTML).toBe("");
  });
});
