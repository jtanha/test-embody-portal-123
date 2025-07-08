import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/Chart";
import { Cell, Pie, PieChart, Tooltip } from "recharts";
import { PIE_COLORS } from "./utils/PIE_COLORS";
import { categoryChartConfig } from "./utils/chartConfigs";

type BorderedPieChartConfig = { name: string; value: number };

const renderCustomizedLabel1 = ({ cx, cy, midAngle, outerRadius, percent, index, length }) => {
  const RADIAN = Math.PI / 180;
  const radius = outerRadius + 30; // Distance of label from the pie
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <g>
      <line
        x1={cx + (outerRadius + 10) * Math.cos(-midAngle * RADIAN)}
        y1={cy + (outerRadius + 10) * Math.sin(-midAngle * RADIAN)}
        x2={x}
        y2={y}
        stroke={`rgba(33, 82, 124, ${1 - index * (1 / length)})`}
        strokeWidth={1}
      />
      <circle cx={x} cy={y} r={5} fill={`rgba(33, 82, 124, ${1 - index * (1 / length)})`} />
      <text x={x + 10} y={y} fill="#333" fontSize={15} textAnchor="start" className="shadow-md bg-slate-400">
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    </g>
  );
};

interface LearnerDemographicsProps {
  allUsers: number;
  learnersBasedOnDegree: BorderedPieChartConfig[];
  learnerSpecialty: BorderedPieChartConfig[];
}

export default function LearnerDemographics({ allUsers, learnersBasedOnDegree, learnerSpecialty }: LearnerDemographicsProps) {
  return (
    <section className="flex flex-col gap-4.5 rounded-lg bg-white px-10 py-7">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">Learner Demographics</h2>
      </div>

      <div className="sm:flex">
        <div className="grid basis-1/2 grid-cols-2">
          <div className="col-span-1 grid grid-rows-2">
            <div className="">
              <p className="text-black">Degree</p>
              <p className="text-sm text-[#C5C0CE]">n={allUsers}</p>
            </div>
            <div className="flex flex-col gap-4 text-[#C5C0CE]">
              {learnersBasedOnDegree.map((config, index) => {
                return (
                  <div className="flex items-center gap-2" key={index}>
                    <div 
                      style={{ backgroundColor: `rgba(33, 82, 124, ${1 - index * (1 / (learnersBasedOnDegree.length + 5))})` }} 
                      className={"size-4 rounded-sm"} 
                    />
                    <span className="text-xs font-semibold">
                      {config.name} ({(config.value / allUsers * 100).toFixed(0)}%)
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
          <ChartContainer
            config={categoryChartConfig}
            className="col-span-1 mx-0 aspect-square min-h-[200px]"
          >
            <PieChart>
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
              />
              <Pie
                data={learnersBasedOnDegree}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ cx, cy, midAngle, outerRadius, percent, index }) => renderCustomizedLabel1({ cx, cy, midAngle, outerRadius, percent, index, length: learnersBasedOnDegree.length + 5 })}
                outerRadius={80}
                fill="#fff"
                innerRadius={2}
                paddingAngle={15}
                strokeWidth={5}
                dataKey="value"
              >
                {learnersBasedOnDegree.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    stroke={`rgba(33, 82, 124, ${1 - index * (1 / (learnersBasedOnDegree.length + 5))})`}
                    radius={50}
                    aria-label=""
                    // @ts-ignore
                    cornerRadius={10}
                  />
                ))}
              </Pie>
            </PieChart>
          </ChartContainer>
        </div>
        <div className="mt-10 grid basis-1/2 grid-cols-2 sm:mt-0">
          <div className="col-span-1 grid grid-rows-2">
            <div className="">
              <p className="text-black">Speciality</p>
              <p className="text-sm text-[#C5C0CE]">n={allUsers}</p>
            </div>
            <div className="flex flex-col gap-4 text-[#C5C0CE]">
              {learnerSpecialty.map((config, index) => {
                return (
                  <div className="flex items-center gap-2" key={index}>
                    <div 
                      style={{ backgroundColor: `rgba(33, 82, 124, ${1 - index * (1 / (learnerSpecialty.length + 5))})` }} 
                      className={"size-4 rounded-sm"} 
                    />
                    <span className="text-xs font-semibold">
                      {config.name} ({(config.value / allUsers * 100).toFixed(0)}%)
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
          <ChartContainer
            config={categoryChartConfig}
            className="col-span-1 mx-0 aspect-square min-h-[200px]"
          >
            <PieChart>
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
              />
              <Pie
                data={learnerSpecialty}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ cx, cy, midAngle, outerRadius, percent, index }) => renderCustomizedLabel1({ cx, cy, midAngle, outerRadius, percent, index, length: learnerSpecialty.length + 5 })}
                outerRadius={80}
                fill="#fff"
                innerRadius={2}
                paddingAngle={15}
                strokeWidth={5}
                dataKey="value"
              >
                {learnerSpecialty.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    stroke={`rgba(33, 82, 124, ${1 - index * (1 / (learnerSpecialty.length + 5))})`}
                    radius={50}
                    aria-label=""
                    // @ts-ignore
                    cornerRadius={10}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ChartContainer>
        </div>
      </div>
    </section>
  );
} 