'use client';

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"

const chartData = [
  { month: "January", consultations: 186 },
  { month: "February", consultations: 305 },
  { month: "March", consultations: 237 },
  { month: "April", consultations: 73 },
  { month: "May", consultations: 209 },
  { month: "June", consultations: 214 },
]

const chartConfig = {
  consultations: {
    label: "Consultations",
    color: "hsl(var(--primary))",
  },
}

export function ConsultationChart() {
  return (
     <ChartContainer config={chartConfig} className="h-[250px] w-full">
      <BarChart accessibilityLayer data={chartData}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="month"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          tickFormatter={(value) => value.slice(0, 3)}
        />
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent indicator="dashed" />}
        />
        <Bar dataKey="consultations" fill="var(--color-consultations)" radius={4} />
      </BarChart>
    </ChartContainer>
  )
}
