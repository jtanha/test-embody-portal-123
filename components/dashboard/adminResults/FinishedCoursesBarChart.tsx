import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/Chart";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { chartConfig } from "./utils/chartConfigs";

type BarChartConfig = { name: string; participated: number; finished: number };

interface FinishedCoursesBarChartProps {
  coursesOverview: BarChartConfig[];
}

export default function FinishedCoursesBarChart({ coursesOverview }: FinishedCoursesBarChartProps) {
  return (
    <section className="flex flex-col gap-4.5 rounded-lg bg-white px-10 py-7">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold">Finished Courses</h2>
        <div className="flex gap-4">
          <div className="flex items-center gap-2">
            <div className="size-4 rounded-sm bg-sea" />
            <span className="text-xs font-semibold">
              Participated in Course
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="size-4 rounded-sm bg-coral" />
            <span className="text-xs font-semibold">Finished Course</span>
          </div>
        </div>
      </div>
      <ChartContainer config={chartConfig} className="max-h-64">
        <BarChart accessibilityLayer data={coursesOverview} layout="vertical">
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
            width={100}
            tick={{ fontWeight: 600 }}
            tickMargin={15}
            tickLine={false}
            axisLine={false}
          />
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent hideLabel />}
          />
          <Bar dataKey="participated" fill="var(--color-participated)" />
          <Bar dataKey="finished" fill="var(--color-finished)" />
        </BarChart>
      </ChartContainer>
    </section>
  );
} 