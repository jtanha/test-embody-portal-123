"use client";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/Chart";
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
const YearsData = [
  { week: "> 40 yrs", participated: 150 },
  { week: "31-40 yrs", participated: 50 },
  { week: "21-30 yrs", participated: 25 },
  { week: "11-20 yrs", participated: 110 },
  { week: "1-10 yrs", participated: 100 },
];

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

      }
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
              <svg
                width="42"
                height="42"
                viewBox="0 0 42 42"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M37.2061 26.928H21.7771C23.5277 26.7721 25.151 25.9476 26.3097 24.626C27.4683 23.3044 28.0732 21.5872 27.9987 19.8311C27.9241 18.0751 27.1759 16.4153 25.9094 15.1966C24.643 13.9779 22.9557 13.294 21.1981 13.287H16.1581C16.9116 12.2738 17.4505 11.1176 17.7419 9.88903C18.0333 8.66046 18.0711 7.38536 17.8529 6.1417C17.6347 4.89803 17.1652 3.71194 16.473 2.65593C15.7808 1.59992 14.8805 0.696193 13.8271 0L37.2061 0C38.2792 0.00158976 39.3078 0.428987 40.066 1.18834C40.8242 1.94769 41.2501 2.97691 41.2501 4.05V22.887C41.2501 25.119 39.4381 26.931 37.2061 26.931V26.928ZM8.69407 13.293C9.43277 13.3102 10.1675 13.1795 10.8549 12.9087C11.5424 12.6379 12.1688 12.2324 12.6974 11.716C13.2259 11.1997 13.6459 10.5828 13.9326 9.90185C14.2193 9.22085 14.367 8.4894 14.367 7.7505C14.367 7.0116 14.2193 6.28015 13.9326 5.59915C13.6459 4.91815 13.2259 4.30134 12.6974 3.78497C12.1688 3.2686 11.5424 2.86309 10.8549 2.59228C10.1675 2.32147 9.43277 2.19081 8.69407 2.208C7.24643 2.24168 5.86943 2.84041 4.8575 3.87616C3.84556 4.91191 3.27903 6.30247 3.27903 7.7505C3.27903 9.19853 3.84556 10.5891 4.8575 11.6248C5.86943 12.6606 7.24643 13.2593 8.69407 13.293ZM24.2791 20.121C24.2791 18.417 22.8991 17.037 21.1981 17.037H8.69707C7.65295 17.0366 6.61899 17.242 5.65427 17.6414C4.68955 18.0407 3.813 18.6263 3.07469 19.3646C2.33639 20.1029 1.75081 20.9795 1.35143 21.9442C0.95204 22.9089 0.746677 23.9429 0.747071 24.987V28.602C0.747071 30.198 2.04307 31.491 3.63907 31.491H4.15507L5.00107 39.321C5.08019 40.0562 5.42802 40.7362 5.97782 41.2307C6.52762 41.7251 7.24065 41.9991 7.98007 42H9.48607C10.2098 41.9997 10.909 41.7378 11.4548 41.2625C12.0006 40.7873 12.3562 40.1308 12.4561 39.414L14.7151 23.202H21.1951C22.8961 23.202 24.2761 21.822 24.2761 20.121H24.2791Z"
                  fill="#F2F8FD"
                />
              </svg>
              <div className="space-y-2 font-semibold text-fog">
                <p className="text-sm">{totalCourses}</p>
                <p className="text-xs">Total Courses</p>
              </div>
            </div>

            <div className="flex grow items-center gap-6 rounded-lg bg-coral px-8 py-5">
              <svg
                width="42"
                height="42"
                viewBox="0 0 42 42"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M23.6252 35C23.6252 35 25.3752 35 27.1252 38.5C27.1252 38.5 32.6849 29.75 37.6252 28M12.2502 28H19.2502M12.2502 19.25H26.2502M11.3752 6.125C8.65216 6.20725 7.02991 6.51 5.90641 7.6335C4.36816 9.1735 4.36816 11.6497 4.36816 16.604V27.9895C4.36816 32.9455 4.36816 35.4218 5.90641 36.9618C7.44291 38.5 9.91916 38.5 14.8682 38.5H19.2432M27.1112 6.125C29.8342 6.20725 31.4582 6.51 32.5799 7.6335C34.1199 9.1735 34.1199 11.6497 34.1199 16.604V23.625"
                  stroke="#F2F8FD"
                  strokeWidth="2.625"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M11.3682 6.5625C11.3682 4.872 12.7402 3.5 14.4307 3.5H24.0557C24.8679 3.5 25.6468 3.82266 26.2212 4.39699C26.7955 4.97132 27.1182 5.75027 27.1182 6.5625C27.1182 7.37473 26.7955 8.15368 26.2212 8.72801C25.6468 9.30234 24.8679 9.625 24.0557 9.625H14.4307C13.6184 9.625 12.8395 9.30234 12.2651 8.72801C11.6908 8.15368 11.3682 7.37473 11.3682 6.5625Z"
                  stroke="#F2F8FD"
                  strokeWidth="2.625"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div className="space-y-2 font-semibold text-fog">
                <p className="text-sm">{finishedCourses}</p>
                <p className="text-xs">Finished Courses</p>
              </div>
            </div>

            <div className="flex grow items-center gap-6 rounded-lg bg-sea px-8 py-5">
              <svg
                width="42"
                height="42"
                viewBox="0 0 42 42"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M39.375 28.1006L37.5244 26.25L32.8125 30.9619L28.1006 26.25L26.25 28.1006L30.9619 32.8125L26.25 37.5244L28.1006 39.375L32.8125 34.6631L37.5244 39.375L39.375 37.5244L34.6631 32.8125L39.375 28.1006ZM18.375 34.125C14.1978 34.125 10.1918 32.4656 7.23807 29.5119C4.28437 26.5582 2.625 22.5522 2.625 18.375C2.625 14.1978 4.28437 10.1918 7.23807 7.23807C10.1918 4.28437 14.1978 2.625 18.375 2.625V34.125ZM23.3966 6.25275C24.988 6.91279 26.4339 7.87967 27.6518 9.09825L29.505 7.245C28.0438 5.78257 26.3089 4.62213 24.3994 3.82987L23.3966 6.25275ZM34.125 18.375C34.1266 16.307 33.7175 14.2593 32.9214 12.3506L30.4972 13.3534C31.1613 14.9442 31.5022 16.6512 31.5 18.375H34.125Z"
                  fill="white"
                />
              </svg>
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
                  <div key={index}  className="flex items-center gap-2">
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
                  dataKey="week"
                  tick={{ fontWeight: 600 }}
                  tickMargin={0}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip cursor={false} content={<CustomTooltip />} />

                <Bar
                  dataKey="participated"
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
