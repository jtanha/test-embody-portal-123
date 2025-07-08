import {
  ChartTooltip,
} from "@/components/Chart";
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, XAxis, YAxis } from "recharts";

type PracticeSectionConfig = { name: string; value: number };

interface PracticeSectionProps {
  learnerPracticeSetting: PracticeSectionConfig[];
  YearsData: PracticeSectionConfig[];
}

const CustomTooltipForLearnerPracticeSetting = ({
  active,
  payload,
}: {
  active?: boolean;
  payload?: any[];
}) => {
  if (active && payload && payload.length) {
    const value = payload[0].payload.value;
    const name = payload[0].payload.name;
    return (
      <div
        style={{
          backgroundColor: "#E58C93",
          padding: "5px 10px",
          borderRadius: "5px",
        }}
      >
        <span style={{ color: "#fff", fontWeight: "bold", fontSize: 12 }}>{name} : </span>
        <span style={{ color: "#fff", fontWeight: "bold", fontSize: 12 }}>{value}</span>
      </div>
    );
  }
  return null;
};


const CustomTooltipForYearsData = ({
  active,
  payload,
}: {
  active?: boolean;
  payload?: any[];
}) => {
  if (active && payload && payload.length) {
    const value = payload[0].payload.value;
    const name = payload[0].payload.name;
    return (
      <div
        style={{
          backgroundColor: "#E58C93",
          padding: "5px 10px",
          borderRadius: "5px",
        }}
      >
        <span style={{ color: "#fff", fontSize: 12, fontWeight: "bold" }}>Category: {name}</span>
        <br />
        <span style={{ color: "#fff", fontSize: 12, fontWeight: "bold" }}>Number of Learners: {value}</span>
      </div>
    );
  }
  return null;
};



export default function PracticeSection({ learnerPracticeSetting, YearsData }: PracticeSectionProps) {
  const totalLearners = learnerPracticeSetting.reduce((acc, curr) => acc + curr.value, 0);
  const totalYears = YearsData.reduce((acc, curr) => acc + curr.value, 0);
  return (
    <>
      <section className="flex flex-col gap-4.5 rounded-lg bg-white px-10 py-7">
        <div className="grid basis-1/2">
          <div className="">
            <div className="">
              <p className="text-black">Practice Setting</p>
              <p className="text-sm text-[#C5C0CE]">n={totalLearners}</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart
              data={learnerPracticeSetting}
              layout="vertical"
              barCategoryGap={16}
            >
              <CartesianGrid
                horizontal={false}
                stroke="#E2E8F0"
                strokeDasharray="7"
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
                tick={{ fontWeight: 600, fontSize: 15}}
                tickMargin={24}
                orientation="right"
                tickLine={false}
                axisLine={false}
                width={350}
              />
              <ChartTooltip
                cursor={{ fill: `rgba(33, 82, 124, 0.1)` }}
                content={<CustomTooltipForLearnerPracticeSetting />}
              />
              <Bar
                dataKey="value"
                radius={[11, 11, 11, 11]}
                barSize={20}
              
              >
                {learnerPracticeSetting.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={`rgba(33, 82, 124, ${1 - index * (1 / learnerPracticeSetting.length)})`} // Reduce opacity for each bar
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

      </section>
      <section className="flex flex-col gap-4.5 rounded-lg bg-white px-10 py-7">
        <div className="grid basis-1/2">
          <div className="">
            <div className="">
              <p className="text-black">Years in Practice</p>
              <p className="text-sm text-[#C5C0CE]">n={totalYears}</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart
              data={YearsData}
              layout="vertical"
              barCategoryGap={16}
            >
              <CartesianGrid
                horizontal={false}
                stroke="#E2E8F0"
                strokeDasharray="7"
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
                orientation="right"
                dataKey="name"
                tick={{ fontWeight: 600, fontSize: 15 }}
                tickMargin={24}
                tickLine={false}
                axisLine={false}
                width={350}
              />
              <ChartTooltip cursor={{ fill: `rgba(33, 82, 124, 0.1)` }} content={<CustomTooltipForYearsData />} />

              <Bar
                dataKey="value"
                radius={[11, 11, 11, 11]}
                barSize={20}
              >
                {YearsData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={`rgba(33, 82, 124, ${1 - index * (1 / YearsData.length)})`}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </>
  );
} 