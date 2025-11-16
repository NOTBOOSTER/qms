"use client";

import { TrendingUp } from "lucide-react";
import { Pie, PieChart } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

export default function ChannelPieChart({ data }) {
  const processed = data.map((d, i) => ({
    ...d,
    fill: `var(--chart-${(i % 10) + 1})`,
  }));

  const chartConfig = {
    count: { label: "Count" },
    ...processed.reduce((acc, cur, i) => {
      acc[cur.channel] = { label: cur.channel, color: `var(--chart-${(i % 10) + 1})` };
      return acc;
    }, {}),
  };

  return (
    <Card className="flex flex-col">
      <CardHeader className="items-center pb-0">
        <CardTitle>Messages by Channel</CardTitle>
      </CardHeader>

      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="[&_.recharts-pie-label-text]:fill-foreground mx-auto aspect-square max-h-[250px] pb-0"
        >
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent hideLabel />} />
            <Pie data={processed} dataKey="count" nameKey="channel" label />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
