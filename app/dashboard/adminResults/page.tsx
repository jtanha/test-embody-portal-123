"use client";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/Chart";
import { FinishedCoursesIcon, TotalCoursesIcon, UnfinishedCoursesIcon } from "@/components/icons/dashboard/AdminResultIcons";
import { CertificateModel } from "@/components/models/CertificateModel";
import { EventsModel } from "@/components/models/EventsModel";
import User from "@/components/models/UserModel";
import { customFetch } from "@/components/providers/customFetch";
import { cn, getRandomColor } from "@/lib/utils";
import { where } from "firebase/firestore";
import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const pie_data = [
  { name: "MD/DO", value: 60 },
  { name: "NP/PA", value: 25 },
  { name: "PHD", value: 15 },
];

// Define custom colors for each segment
const PIE_COLORS = ["#21527C", "#3B86A4", "#9ACBEC", "#E58C93", "#000000", "#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

const CustomTooltip = ({
  active,
  payload,
}: {
  active?: boolean;
  payload?: any[];
}) => {
  if (active && payload && payload.length) {
    const total = PracticeSettingData.reduce(
      (acc, item) => acc + item.participated,
      0
    );
    const value = payload[0].value;
    const percentage = ((value / total) * 100).toFixed(2);

    return (
      <div
        style={{
          backgroundColor: "#E58C93",
          padding: "5px 10px",
          borderRadius: "5px",
        }}
      >
        <span style={{ color: "#fff", fontWeight: "bold" }}>{percentage}%</span>
      </div>
    );
  }
  return null;
};

const renderCustomizedLabel1 = ({ cx, cy, midAngle, outerRadius, percent, index }) => {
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
        stroke={PIE_COLORS[index % PIE_COLORS.length]}
        strokeWidth={1}
      />
      <circle cx={x} cy={y} r={5} fill={PIE_COLORS[index % PIE_COLORS.length]} />
      <text x={x + 10} y={y} fill="#333" fontSize={15} textAnchor="start" className="shadow-md bg-slate-400">
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    </g>
  );
};

const chartData = [
  { week: "W4", participated: 186, finished: 100 },
  { week: "W3", participated: 186, finished: 100 },
  { week: "W2", participated: 186, finished: 100 },
  { week: "W1", participated: 186, finished: 100 },
];

// cartesian Date - PracticeSetting
const PracticeSettingData = [
  { week: "Private Practice", participated: 180 },
  { week: "Hospital", participated: 150 },
  { week: "Community", participated: 125 },
  { week: "Mng Care/Govt Agency", participated: 110 },
  { week: "Academic", participated: 80 },
  { week: "Other", participated: 50 },
];

// cartesian Date - Years In Practis
// const YearsData = [
//   { week: "> 40 yrs", participated: 150 },
//   { week: "31-40 yrs", participated: 50 },
//   { week: "21-30 yrs", participated: 25 },
//   { week: "11-20 yrs", participated: 110 },
//   { week: "1-10 yrs", participated: 100 },
// ];

const chartConfig = {
  participated: {
    label: "Participated in Course",
    color: "#9ACBEC",
  },
  finished: {
    label: "Finished Course",
    color: "#E58C93",
  },
} satisfies ChartConfig;

// const categoryChartData = [
//   { category: "oncology", percent: 45, fill: "var(--color-oncology)" },
//   { category: "cardiology", percent: 30, fill: "var(--color-cardiology)" },
//   { category: "neurology", percent: 25, fill: "var(--color-neurology)" },
// ];
// Degree Data
// const DegreeData = [
//   { name: "Group A", value: 400 },
//   { name: "Group B", value: 300 },
//   { name: "Group C", value: 300 },
// { name: "Group D", value: 200 },
// { name: "Group D", value: 200 },
// ];
// Speciality Data
// const SpecialityData = [
//   { name: "Group A", value: 400 },
//   { name: "Group B", value: 300 },
//   { name: "Group C", value: 300 },
// { name: "Group D", value: 200 },
// ];

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#000000"];

const categoryChartConfig = {
  percent: {
    label: "Percent",
  },
  oncology: {
    label: "Oncology",
    color: "#3B86A4",
  },
  cardiology: {
    label: "Cardiology",
    color: "#E58C93",
  },
  neurology: {
    label: "Neurology",
    color: "#9ACBEC",
  },
} satisfies ChartConfig;

const revenueData = [
  { month: "January", sale: 37, visit: 27 },
  { month: "February", sale: 20, visit: 20 },
  { month: "March", sale: 61, visit: 11 },
  { month: "April", sale: 38, visit: 14 },
  { month: "May", sale: 17, visit: 8 },
  { month: "June", sale: 37, visit: 27 },
  { month: "July", sale: 37, visit: 27 },
  { month: "August", sale: 20, visit: 20 },
  { month: "September", sale: 61, visit: 11 },
  { month: "October", sale: 38, visit: 14 },
  { month: "November", sale: 17, visit: 8 },
  { month: "December", sale: 37, visit: 27 },
];

const revenueConfig = {
  sale: {
    label: "Overall Course Sale",
    color: "#21527C",
  },
  visit: {
    label: "Overall Course Visit",
    color: "#9ACBEC",
  },
} satisfies ChartConfig;

// degree chart
const RADIAN = Math.PI / 180;
const renderCustomizedLabel = ({
  cx,
  cy,
  midAngle,
  innerRadius,
  outerRadius,
  percent,
  index,
}) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text
      x={x}
      y={y}
      fill="white"
      textAnchor={x > cx ? "start" : "end"}
      dominantBaseline="central"
    >
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

type FinishedCoursesChartConfig = { category: string; percent: number, fill: string };
type BorderedPieChartConfig = { name: string, value: number };
type BarChartConfig = { name: string, participated: number, finished: number };

export default function AdminResultsPage() {

  const [totalCourses, setTotalCourses] = useState<number>(0);
  const [finishedCourses, setFinishedCourses] = useState<number>(0);
  const [finishedCoursesChartConfig, setFinishedCoursesChartConfig] = useState<FinishedCoursesChartConfig[]>([]);
  const [allUsers, setAllUsers] = useState<number>(0);
  const [learnersBasedOnDegree, setLearnersBasedOnDegree] = useState<BorderedPieChartConfig[]>([]);
  const [learnerSpecialty, setLearnerSpecialty] = useState<BorderedPieChartConfig[]>([]);
  const [learnerPracticeSetting, setLearnerPracticeSetting] = useState<BorderedPieChartConfig[]>([]);
  const [coursesOverview, setCoursesOverview] = useState<BarChartConfig[]>([]);
  const [YearsData, setYearsData] = useState<BorderedPieChartConfig[]>([]);

  useEffect(() => {

    const getResults = async () => {

      // Get Total Courses
      const events = (await customFetch("/event/list")).events as EventsModel[];
      let tempEnrolled = 0;
      let tempBarChartConfigs: BarChartConfig[] = [];

      // Add Programs and participants to bar chart temp
      for (const event of events) {
        if (event.program != undefined) {
          let attendeesLength = Object.values(event.attendees).length
          let doesEventExist = false;

          for (const tempBarChartConfig of tempBarChartConfigs) {
            if (tempBarChartConfig.name === event.program) {
              doesEventExist = true;
              tempBarChartConfig.participated += attendeesLength;
            }
          }
          if (!doesEventExist) {
            tempBarChartConfigs.push({ name: event.program, participated: attendeesLength, finished: 0 });
          }

          tempEnrolled += attendeesLength;
        }
      }

      setTotalCourses(tempEnrolled);

      // Get Finished Courses
      const certificates = (await customFetch("/certificates"))
      const videoActivityCertificates = certificates.video_activity_certificates as CertificateModel[];
      const activityCertificates = certificates.activity_certificates as CertificateModel[];
      setFinishedCourses(videoActivityCertificates.length + activityCertificates.length);

      // Get Finished Courses Chart Config
      const tempfinishedCourses: CertificateModel[] = [].concat(activityCertificates).concat(videoActivityCertificates);
      let tempfinishedCoursesChartConfigs: FinishedCoursesChartConfig[] = [];
      for (const tempFinishedCourse of tempfinishedCourses) {
        let doesExist = false;
        tempfinishedCoursesChartConfigs.forEach((tempfinishedCoursesChartConfig) => {
          if (tempfinishedCoursesChartConfig.category === tempFinishedCourse.program_name) {
            tempfinishedCoursesChartConfig.percent++;
            doesExist = true;
          }
        })
        if (!doesExist) {
          tempfinishedCoursesChartConfigs.push({ category: tempFinishedCourse.program_name, percent: 1, fill: getRandomColor() });
        }
      }

      let counter = 1;
      for (const tempfinishedCoursesChartConfig of tempfinishedCoursesChartConfigs) {
        tempBarChartConfigs.forEach((tempBarChartConfig) => {
          if (tempBarChartConfig.name == tempfinishedCoursesChartConfig.category) {
            tempBarChartConfig.finished = tempfinishedCoursesChartConfig.percent;
          }
        })
        tempfinishedCoursesChartConfig.percent = (tempfinishedCoursesChartConfig.percent / tempfinishedCourses.length) * 100;
      }

      setCoursesOverview(tempBarChartConfigs);
      setFinishedCoursesChartConfig(tempfinishedCoursesChartConfigs);

      // Get Learners Based on Degree
      const users = await User.query(where("role", "==", "user"));
      setAllUsers(users.size)

      let tempLearnersBasedOnDegree: BorderedPieChartConfig[] = [];
      let tempLearnersSpecialty: BorderedPieChartConfig[] = [];
      let tempPracticeSettings: BorderedPieChartConfig[] = [];
      let tempYearsInPractice: BorderedPieChartConfig[] = [];

      for (const [id, user] of users) {
        let doesDegreeExist = false;
        for (const degree of tempLearnersBasedOnDegree) {
          if (degree.name == user.credentials) {
            degree.value++;
            doesDegreeExist = true;
          }
        }
        if (!doesDegreeExist)
          tempLearnersBasedOnDegree.push({ name: user.credentials, value: 1 });


        let doesSpecialtyExist = false;
        for (const specialty of tempLearnersSpecialty) {
          if (specialty.name == user.medicalspecialties) {
            specialty.value++;
            doesSpecialtyExist = true;
          }
        }
        if (!doesSpecialtyExist)
          tempLearnersSpecialty.push({ name: user.medicalspecialties, value: 1 });

        let doesPracticeExist = false;
        for (const practice of tempPracticeSettings) {
          if (practice.name == user.practicesetting) {
            practice.value++;
            doesPracticeExist = true;
          }
        }
        if (!doesPracticeExist)
          tempPracticeSettings.push({ name: user.practicesetting, value: 1 });


        let doesYearsInPracticeExist = false;
        for (const year of tempYearsInPractice) {
          if (year.name == user.ypractice) {
            year.value++;
            doesYearsInPracticeExist = true;
          }
        }
        if (!doesYearsInPracticeExist)
          tempYearsInPractice.push({ name: user.ypractice, value: 1 });

      }
      
      console.log(tempYearsInPractice);
      
      setYearsData(tempYearsInPractice);
      setLearnersBasedOnDegree(tempLearnersBasedOnDegree);
      setLearnerSpecialty(tempLearnersSpecialty);
      setLearnerPracticeSetting(tempPracticeSettings);

    }

    getResults();
  }, [])

  const totalParticipants = PracticeSettingData.reduce(
    (acc, item) => acc + item.participated,
    0
  );
  return (
    <main className="xm:px-16 w-full flex max-h-dvh flex-col gap-6 overflow-y-scroll px-5 py-8">
      <div className="flex flex-wrap gap-4 sm:flex-nowrap">
        <div className="flex w-full flex-col gap-6">
          {/* Stats */}
          <section className="flex w-full flex-wrap gap-4.5 sm:flex-nowrap">
            <div className="flex grow items-center gap-6 rounded-lg bg-sea px-8 py-5">
              <TotalCoursesIcon />
              <div className="space-y-2 font-semibold text-fog">
                <p className="text-sm">{totalCourses}</p>
                <p className="text-xs">Total Courses</p>
              </div>
            </div>

            <div className="flex grow items-center gap-6 rounded-lg bg-coral px-8 py-5">
              <FinishedCoursesIcon />
              <div className="space-y-2 font-semibold text-fog">
                <p className="text-sm">{finishedCourses}</p>
                <p className="text-xs">Finished Courses</p>
              </div>
            </div>

            <div className="flex grow items-center gap-6 rounded-lg bg-sea px-8 py-5">
              <UnfinishedCoursesIcon />
              <div className="space-y-2 font-semibold text-fog">
                <p className="text-sm">{totalCourses - finishedCourses}</p>
                <p className="text-xs">Unfinished Courses</p>
              </div>
            </div>
          </section>

          {/* Finished Courses */}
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
        </div>
        {/* Popular Category */}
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
            {
              finishedCoursesChartConfig.map((config, index) => {
                return (
                  <div key={index} className="flex items-center gap-2">
                    <div
                      style={{ backgroundColor: config.fill }}
                      className={cn(`size-4 rounded-sm`)} />
                    <span className="text-xs font-semibold">{config.category.slice(0, 1).toLocaleUpperCase() + config.category.slice(1)} ({config.percent.toFixed(0)}%)</span>
                  </div>
                )
              })
            }
          </div>
        </section>
      </div>

      {/* Pie Plot - Degree Plot - Speciality Plot */}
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
                {
                  learnersBasedOnDegree.map((config, index) => {
                    return (
                      <div className="flex items-center gap-2" key={index}>
                        <div className={"size-4 rounded-sm bg-[" + PIE_COLORS[index % PIE_COLORS.length] + "]"} />
                        <span className="text-xs font-semibold">{config.name} ({(config.value / allUsers * 100).toFixed(0)}%)</span>
                      </div>
                    )
                  })
                }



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
                  label={renderCustomizedLabel1}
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
                      stroke={PIE_COLORS[index % PIE_COLORS.length]}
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
                {
                  learnerSpecialty.map((config, index) => {
                    return (
                      <div className="flex items-center gap-2" key={index}>
                        <div className={"size-4 rounded-sm bg-[" + PIE_COLORS[index % PIE_COLORS.length] + "]"} />
                        <span className="text-xs font-semibold">
                          {config.name} ({(config.value / allUsers * 100).toFixed(0)}%)
                        </span>
                      </div>
                    )
                  })
                }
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
                  label={renderCustomizedLabel1}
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
                      stroke={PIE_COLORS[index % PIE_COLORS.length]}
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

      {/* Cartesian Chart - Practice Setting - Years in Practice  */}
      <section className="flex flex-col gap-4.5 rounded-lg bg-white px-10 py-7">
        <div className="sm:flex">
          <div className="grid basis-1/2">
            <div className="">
              <div className="">
                <p className="text-black">Practice Setting</p>
                <p className="text-sm text-[#C5C0CE]">n=435</p>
              </div>
            </div>
            <ChartContainer config={chartConfig} className="mx-5 max-h-64">
              <BarChart
                width={500}
                height={300}
                data={learnerPracticeSetting}
                layout="vertical"
                barCategoryGap="20%"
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
                  tick={{ fontWeight: 600 }}
                  tickMargin={0}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  cursor={{ fill: "transparent" }}
                  content={<CustomTooltip />}
                />
                <Bar
                  dataKey="value"
                  radius={[11, 11, 11, 11]}
                  barSize={20}
                >
                  {PracticeSettingData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={`rgba(33, 82, 124, ${1 - index * 0.15})`} // Reduce opacity for each bar
                    />
                  ))}
                </Bar>
              </BarChart>
            </ChartContainer>
          </div>
          <div className="grid basis-1/2">
            <div className="">
              <div className="">
                <p className="text-black">Years in Practice</p>
                <p className="text-sm text-[#C5C0CE]">n=435</p>
              </div>
            </div>
            <ChartContainer config={chartConfig} className="mx-5 max-h-64">
              <BarChart accessibilityLayer data={YearsData} layout="vertical">
                <CartesianGrid
                  horizontal={false}
                  strokeWidth={10}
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
                  tick={{ fontWeight: 600 }}
                  tickMargin={0}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip cursor={false} content={<CustomTooltip />} />

                <Bar
                  dataKey="value"
                  radius={[11, 11, 11, 11]}
                  barSize={20}
                >
                  {YearsData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={`rgba(33, 82, 124, ${1 - index * 0.2})`} // Reduce opacity for each bar
                    />
                  ))}
                </Bar>
              </BarChart>
            </ChartContainer>
          </div>
        </div>
      </section>

      {/* Revenue */}
      <section className="flex flex-col gap-4.5 rounded-lg bg-white px-10 py-7">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">Visits and Enrollments</h2>
          <div className="flex gap-4">
            {/* <div className="flex items-center gap-2">
              <div className="gradient-sea-sky size-4 rounded-sm bg-gradient-to-t" />
              <span className="text-xs font-semibold">
                Overall Course Visit
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="gradient-midnight-abyss size-4 rounded-sm bg-gradient-to-t" />
              <span className="text-xs font-semibold">Overall Course Enrolled</span>
            </div> */}
          </div>
        </div>

        <div className="w-full flex items-center justify-center h-32">
          <h2 className="text-2xl text-stone-300 font-bold">Coming Soon!</h2>
        </div>

        {/* <ChartContainer config={revenueConfig} className="max-h-64">
          <BarChart accessibilityLayer data={revenueData}>
            <ChartTooltip
              content={<ChartTooltipContent hideLabel color="black" />}
            />
            <CartesianGrid
              vertical={false}
              strokeDashoffset={3.27}
              strokeDasharray={7}
              strokeLinecap="round"
            />
            <YAxis tickLine={false} axisLine={false} tickMargin={16} />
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={5}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <Bar
              z={2}
              dataKey="sale"
              fill="url(#fillSale)"
              radius={[999, 999, 0, 0]}
            />
            <Bar
              dataKey="visit"
              fill="url(#fillVisit)"
              transform="translate(-15)"
              radius={[999, 999, 0, 0]}
            />
            <defs>
              <linearGradient id="fillSale" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-sale)" />
                <stop offset="95%" stopColor="#232323" />
              </linearGradient>
              <linearGradient id="fillVisit" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-visit)" />
                <stop offset="95%" stopColor="#3B86A4" />
              </linearGradient>
            </defs>
          </BarChart>
        </ChartContainer> */}
      </section>
      <div className="h-fit w-full bg-white"></div>
    </main>
  );
}
