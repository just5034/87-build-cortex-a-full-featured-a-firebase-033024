"use client";

import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

const chartData = [
  { month: "January", mastery: 82 },
  { month: "February", mastery: 85 },
  { month: "March", mastery: 87 },
  { month: "April", mastery: 86 },
  { month: "May", mastery: 90 },
  { month: "June", mastery: 92 },
];

const chartConfig = {
  mastery: {
    label: "Mastery",
    color: "hsl(var(--accent))",
  },
};

export function ProgressChart() {
  return (
    <ChartContainer config={chartConfig} className="h-[200px] w-full">
      <AreaChart
        accessibilityLayer
        data={chartData}
        margin={{
          left: 12,
          right: 12,
        }}
      >
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="month"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(value) => value.slice(0, 3)}
        />
        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
        <defs>
          <linearGradient id="fillMastery" x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="5%"
              stopColor="var(--color-mastery)"
              stopOpacity={0.8}
            />
            <stop
              offset="95%"
              stopColor="var(--color-mastery)"
              stopOpacity={0.1}
            />
          </linearGradient>
        </defs>
        <Area
          dataKey="mastery"
          type="natural"
          fill="url(#fillMastery)"
          stroke="var(--color-mastery)"
          stackId="a"
        />
      </AreaChart>
    </ChartContainer>
  );
}
