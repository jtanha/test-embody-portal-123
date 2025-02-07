import { ChartColors, ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/Chart";
import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";

export interface OveralQuizScoresHorizentalBarChartData { name: string, correct: number, wrong: number }

export default function OveralQuizScoresHorizentalBarChart({ isPending, chartData }: { isPending: boolean, chartData?: OveralQuizScoresHorizentalBarChartData[] }) {

  const chartConfig = {
    correct: {
      label: "Correct",
      color: ChartColors.correct,
    },
    wrong: {
      label: "Wrong",
      color: ChartColors.wrong,
    },
  } satisfies ChartConfig

  console.log(isPending, chartData);
  

  if (isPending === true && chartData === undefined) {
    return (
      <div className="flex flex-col aspect-square items-center justify-center">
        <p className=" text-sm font-bold text-stone-600">Loading Data!</p>
      </div>
    )
  }

  if (isPending === false && chartData === undefined) {
    return (
      <div className="flex flex-col aspect-square items-center justify-center">
        <p className=" text-sm font-bold text-stone-600">No Data!</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col  ">
      <ChartContainer config={chartConfig} className="max-h-64">
        <BarChart accessibilityLayer data={chartData} layout="vertical">
          <CartesianGrid
            horizontal={false}
            strokeWidth={2}
            strokeDashoffset={3.27}
            strokeDasharray={7}
            strokeLinecap="round"
          />
          <XAxis
            type="number"
            tickLine={false}
            axisLine={false}
            tick={{ fontWeight: 600 }}
          />
          <YAxis
            type="category"
            dataKey="name"
            width={64}
            tick={{ fontWeight: 600 }}
            tickMargin={8}
            tickLine={false}
            axisLine={false}
          />
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent hideLabel />}
          />
          <Bar dataKey="correct" fill="var(--color-correct)" radius={4} />
          <Bar dataKey="wrong" fill="var(--color-wrong)" radius={4} />
        </BarChart>
      </ChartContainer>
    </div>
  )
}