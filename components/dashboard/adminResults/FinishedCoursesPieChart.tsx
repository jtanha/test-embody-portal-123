import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/Chart";
import { cn } from "@/lib/utils";
import { Pie, PieChart } from "recharts";
import { categoryChartConfig } from "./utils/chartConfigs";

type FinishedCoursesChartConfig = { category: string; percent: number; fill: string };

interface FinishedCoursesPieChartProps {
  finishedCoursesChartConfig: FinishedCoursesChartConfig[];
}

export default function FinishedCoursesPieChart({ finishedCoursesChartConfig }: FinishedCoursesPieChartProps) {
  return (
    <section className="flex h-fit grow flex-col gap-6 rounded-lg bg-white p-6">
      <h2 className="font-semibold">Finished Courses</h2>
      <ChartContainer
        config={categoryChartConfig}
        className="mx-5 aspect-square min-h-[200px]"
      >
        <PieChart>
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent hideLabel />}
          />
          <Pie
            data={finishedCoursesChartConfig}
            dataKey="percent"
            nameKey="program"
          />
        </PieChart>
      </ChartContainer>
      <div className="flex flex-col gap-4 text-[#C5C0CE]">
        {finishedCoursesChartConfig.map((config, index) => {
          return (
            <div key={index} className="flex items-center gap-2">
              <div
                style={{ backgroundColor: config.fill }}
                className={cn(`size-4 rounded-sm`)} />
              <span className="text-xs font-semibold">
                {config.category.slice(0, 1).toLocaleUpperCase() + config.category.slice(1)} ({config.percent.toFixed(0)}%)
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
} 