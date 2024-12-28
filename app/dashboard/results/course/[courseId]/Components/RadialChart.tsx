import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/Chart"
import { Label, PolarRadiusAxis, RadialBar, RadialBarChart } from "recharts"

export interface RadialChartInterface {
    title: string
    learning: number
    quizes: number
}

const chartConfig = {
    desktop: {
      label: "Learning",
      color: "#3b86a4",
    },
    mobile: {
      label: "Quizes",
      color: "#9acbec",
    },
  } satisfies ChartConfig



export default function RadialChart({ chartData }: { chartData: RadialChartInterface[] }) {
    if (chartData[0] == undefined) {

    } else {

        const totleTimeSpent = chartData[0].learning + chartData[0].quizes
        return (
            <ChartContainer
                config={chartConfig}
                className=" aspect-square -mb-20 w-full"
            >
                <RadialBarChart
                    data={chartData}
                    endAngle={180}
                    innerRadius={80}
                    outerRadius={130}
                >
                    <ChartTooltip
                        cursor={false}
                        content={<ChartTooltipContent hideLabel />}
                    />
                    <PolarRadiusAxis tick={false} tickLine={false} axisLine={false}>
                        <Label
                            content={({ viewBox }) => {
                                if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                                    return (
                                        <text x={viewBox.cx} y={viewBox.cy} textAnchor="middle">
                                            <tspan
                                                x={viewBox.cx}
                                                y={(viewBox.cy || 0) - 16}
                                                className="fill-foreground text-2xl font-bold"
                                            >
                                                {totleTimeSpent}
                                            </tspan>
                                            <tspan
                                                x={viewBox.cx}
                                                y={(viewBox.cy || 0) + 4}
                                                className="fill-muted-foreground"
                                            >
                                                Totle Time Spent
                                            </tspan>
                                        </text>
                                    )
                                }
                            }}
                        />
                    </PolarRadiusAxis>
                    <RadialBar
                        dataKey="learning"
                        stackId="a"
                        cornerRadius={5}
                        fill="var(--color-desktop)"
                        className="stroke-transparent stroke-2"
                    />
                    <RadialBar
                        dataKey="quizes"
                        fill="var(--color-mobile)"
                        stackId="a"
                        cornerRadius={5}
                        className="stroke-transparent stroke-2"
                    />
                </RadialBarChart>
            </ChartContainer>
        )
    }
}