"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

const chartData = [
  { day: "Mon", reviews: 5 },
  { day: "Tue", reviews: 12 },
  { day: "Wed", reviews: 8 },
  { day: "Thu", reviews: 20 },
  { day: "Fri", reviews: 15 },
  { day: "Sat", reviews: 30 },
  { day: "Sun", reviews: 25 },
];

const chartConfig = {
  reviews: {
    label: "Reviews",
    color: "hsl(var(--primary))",
  },
};

export function ActivityChart() {
  return (
    <ChartContainer config={chartConfig} className="h-[200px] w-full">
      <BarChart accessibilityLayer data={chartData}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="day"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          tickFormatter={(value) => value.slice(0, 3)}
        />
        <YAxis />
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent indicator="dot" />}
        />
        <Bar dataKey="reviews" fill="var(--color-reviews)" radius={4} />
      </BarChart>
    </ChartContainer>
  );
}
