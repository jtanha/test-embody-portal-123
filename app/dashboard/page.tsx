"use client";

import CourseCard from "@/components/CourseCard";
import ProgressBar from "@/components/ProgressBar";

import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/Chart";
import {
  BonesIcon,
  BrainIcon,
  HeartIcon,
  HexagonCellIcon,
} from "@/components/icons/HealthIconSet";
import { Enrollments } from "@/components/models/ProgramModel";
import { customFetch } from "@/components/providers/customFetch";
import neon_xray from "@/public/assets/auth/neon-xray.jpg";
import { ArrowLeft2, ArrowRight2 } from "iconsax-react";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { ApplicationAPI } from "./EmbodyXRapps/page";
import { chartDataInterface } from "./results/page";
import { ActivityResultModel } from "@/components/models/ActivityResultModel";

const chartData = [
  { month: "January", average: 37, progress: 27 },
  { month: "February", average: 20, progress: 20 },
  { month: "March", average: 61, progress: 11 },
  { month: "April", average: 38, progress: 14 },
  { month: "May", average: 17, progress: 8 },
  { month: "June", average: 37, progress: 12 },
  { month: "July", average: 15, progress: 8 },
  { month: "August", average: 37, progress: 27 },
  { month: "September", average: 20, progress: 16 },
  { month: "October", average: 17, progress: 27 },
  { month: "November", average: 11, progress: 9 },
  { month: "December", average: 37, progress: 10 },
];

const chartConfig = {
  average: {
    label: "study",
    color: "#21527C",
  },
  progress: {
    label: "test",
    color: "#9ACBEC",
  },
} satisfies ChartConfig;

// interface smallCoursesType { icon: JSX.Element, object: string, progress: number }

export default function DashboardPage() {
  let session = useSession();
  const [courses, setCourses] = useState<Enrollments[]>([]);
  const [coursesCount, setCoursesCount] = useState(0);
  const [coursesCompleted, setCoursesCompleted] = useState(0);
  const [chartData, setChartData] = useState<chartDataInterface[]>([])
  const [programNames, setProgramNames] = useState<Array<string>>()

  let userId = session?.data?.user?.uid

  useEffect(() => {
    const getCourses = async () => {

      const coursesData = await customFetch("/user/enrollments", { userId: userId });

      if (coursesData != null) {
        setCourses(coursesData.enrollments)

        let userProgramNames = new Array<string>()
        for (const course of coursesData.enrollments)
          if (!userProgramNames.includes(course.program))
            userProgramNames.push(course.program)

        setProgramNames(userProgramNames)

        setCoursesCount(coursesData.enrollments?.length)
      }

      // Activity and quiz data
      const chartDataArray: chartDataInterface[] = []
      const activityResults = await customFetch("/user/activity-results", { userId: userId });

      if (activityResults !== null && activityResults?.results !== undefined) {

        for (const activityResult of activityResults?.results) {
          const d = activityResult as ActivityResultModel

          let timeSpentOnQuiz = 0;

          const quizResultsArray = Object.values(d.quiz_result)
          quizResultsArray.forEach((quizResult) => {
            timeSpentOnQuiz += parseInt(quizResult.spentTime)
          })

          if (d.activity_total_spent_time !== "" && d.activity_total_spent_time !== null && d.activity_total_spent_time !== undefined) {
            const dd: chartDataInterface = {
              title: d.activity_name,
              study: Math.ceil(parseInt(d.activity_total_spent_time) / 60),
              test: Math.ceil(timeSpentOnQuiz / 60)
            }
            chartDataArray.push(dd)
          }
        }
      }

      setChartData(chartDataArray)
    }
    getCourses()
  }, [session])


  useEffect(() => {
    const getCourses = async () => {
      const coursesData = await customFetch("/user/enrollments", {
        userId: session.data?.user.uid,
      });

      if (coursesData != null) {
        setCourses(coursesData.enrollments.slice(0, 4));
        setCoursesCount(coursesData.enrollments.length);
      }
    };
    getCourses();

  }, [session, session.data]);

  const [windowsLink, setWindowsLink] = useState<string>("#");
  const [macLink, setMacLink] = useState<string>("#");
  const [vrLink, setVrLink] = useState<string>("#");
  const [simulationLink, setSimulationLink] = useState<string>("#");

  useEffect(() => {
    const setData = async () => {
      const applicationAPI = await customFetch("/application");
      const apps = applicationAPI.applications as ApplicationAPI;
      console.log(apps);

      if (apps.mac.length != 0) {
        setMacLink(apps.mac[0].link);
      }
      if (apps.windows.length != 0) {
        setWindowsLink(apps.windows[0].link);
      }
      if (apps.vr.length != 0) {
        setVrLink(apps.vr[0].link);
      }
      if (apps.simulation.length != 0) {
        setSimulationLink(apps.simulation[0].link);
      }
    };
    setData();
  }, []);


  return (
    <main className="flex max-h-dvh w-full flex-col gap-6 overflow-y-scroll overflow-hidden p-10">
      <div className="flex gap-4.5">
        <div className="flex grow flex-col items-start justify-between gap-4 overflow-x-scroll xl:overflow-auto">
          {/* Header */}
          <section className="flex flex-col gap-0.5">
            <h1 className="font-alexandria text-4xl font-bold">
              Hello{" "}
              {session.data?.user.name &&
                session.data?.user.name.split(" ")[0].slice(0, 1).toUpperCase() + session.data?.user.name.split(" ")[0].slice(1)}
              👋🏻
            </h1>
            <h2 className="text-xl text-[#85878d]">
              Let&#39;s Learn something new today!
            </h2>
          </section>
          {/* Continue courses */}
          <section className="flex w-full flex-col gap-5">
            {/* Header */}
            <div className="flex justify-between">
              <h3 className="font-bold">Continue Your Progress</h3>
              {/* Move Left/Right */}
              <div className="flex gap-4">
                <button className="flex h-6 w-6 items-center justify-center rounded-full border border-[#9E9E9E]">
                  <ArrowLeft2 size={12} />
                </button>
                <button className="flex h-6 w-6 items-center justify-center rounded-full border border-[#9E9E9E]">
                  <ArrowRight2 size={12} />
                </button>
              </div>
            </div>
            <ul className="flex gap-6 ">
              {courses.map((k, index) => (
                <CourseCard
                  as="li"
                  key={index}
                  className="w-[22rem] shadow-md"
                  link={
                    k.activity != undefined
                      ? `/dashboard/results/course/activity~~${k.activity}`
                      : `/dashboard/results/course/program~~${k.program}`
                  }
                >
                  {/* <CourseCard.Cover cover={k.activity != undefined ? k.activityInfo.thumbnail : k.programInfo.thumbnail} alt="xray" /> */}
                  <CourseCard.Cover cover={"https://firebasestorage.googleapis.com/v0/b/embodyxr-7d310.appspot.com/o/temp%2Fcourse.jpg?alt=media&token=9b3567f4-0e91-4c37-beb9-965c3dacc811"} alt="xray" />
                  <div className="inline-flex gap-2.5">
                    <CourseCard.Tag>
                      {k.activity != undefined ? "ACTIVITY" : "PROGRAM"}
                    </CourseCard.Tag>
                  </div>
                  <CourseCard.Title>
                    {k.activity != undefined ? k.activity + " from " + k.program : k.program + " - Full Program"}
                  </CourseCard.Title>
                  <ProgressBar progress={30} />
                  <CourseCard.Footer
                    avatar={neon_xray}
                    title={
                      k.activityInfo?.activityName != undefined
                        ? k.programInfo.instructorName
                        : k.activityInfo?.instructorName + ""
                    }
                    description="Clinical Professor"
                  />
                </CourseCard>
              ))}
            </ul>
          </section>
        </div>
        {/* Downloads */}
        {/* <section className="flex flex-col gap-5 self-end rounded-lg bg-white p-4 pt-6 shadow-sm"> */}
        {/* Header */}
        {/* <h2 className="text-lg font-bold">Download Section</h2> */}
        {/* Platforms */}
        {/* <ul className="flex flex-col gap-5"> */}
        {/* {[ */}
        {/* {
                Icon: WindowsIcon,
                platform: "Windows",
                link: windowsLink,
              },
              {
                Icon: VRIcon,
                platform: "VR",
                link: vrLink,
              },
              {
                Icon: VRIcon,
                platform: "Simulation",
                link: simulationLink,
              },
              {
                Icon: MacIcon,
                platform: "Mac",
                link: macLink,
              }, */}
        {/* ].map(({ Icon, platform, link }, index) => ( */}
        {/* <li */}
        {/* key={index} */}
        {/* className="flex max-h-[66px] min-w-96 items-center justify-between gap-8 rounded-lg bg-sea p-7 drop-shadow-md" */}
        {/* > */}
        {/* <div className="inline-flex items-center gap-8">
                  <Icon className="fill-white" />
                  <span className="whitespace-nowrap font-medium text-fog">
                    Download for {platform}
                  </span>
                </div>
                <Link href={link}>
                  <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-coral drop-shadow-mild">
                    <DownloadIcon className="h-6 w-6 fill-white" />
                  </button>
                </Link>
              </li> */}
        {/* ))} */}
        {/* </ul> */}
        {/* </section> */}
      </div>
      {/* Charts */}
      <div className="flex flex-wrap sm:flex-nowrap h-full grow gap-2">
        <section className="flex h-full grow flex-col gap-6 rounded-lg bg-white p-6 shadow-sm">
          {/* Header */}
          <div className="flex flex-col gap-1">
            <h2 className="font-bold">Learning Overview</h2>
            <h3 className="text-sm text-gray-500">
              Here is an overview of your learning activity.
            </h3>
          </div>
          {/* Chart */}
          <ChartContainer config={chartConfig} className="max-h-80">
            <BarChart accessibilityLayer data={chartData}>
              <ChartTooltip content={<ChartTooltipContent hideLabel />} />
              <CartesianGrid
                vertical={false}
                strokeDashoffset={3.27}
                strokeDasharray={7}
                strokeLinecap="round"
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tickMargin={16}
                tickCount={5}
              />
              <XAxis
                dataKey="title"
                tickLine={false}
                tickMargin={5}
                axisLine={false}
                tickFormatter={(value) => value.slice(0, 3)}
              />
              <ChartLegend
                content={<ChartLegendContent />}
                layout="horizontal"
                verticalAlign="top"
                align="right"
                className="ps-5 [&>div>div]:size-3"
              />
              <Bar
                dataKey="study"
                stackId="minutes"
                fill="var(--color-average)"
                radius={[0, 0, 8, 8]}
              />
              <Bar
                dataKey="test"
                stackId="minutes"
                fill="var(--color-progress)"
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ChartContainer>
        </section>
        <section className="flex h-full min-w-80 flex-col gap-8 rounded-lg bg-white px-6 py-4 shadow-sm">
          {/* Header */}
          <h2 className="text-lg font-bold">My Programs</h2>
          {/* Content */}
          <div className="flex flex-col gap-4">
            {programNames?.map((object, index) => (
              <div
                key={index}
                className="group flex h-fit w-full gap-4.5 rounded-lg p-4 odd:bg-[#FCF4F5] even:bg-[#F1F9FA]"
              >
                <div className="flex h-fit w-full flex-col justify-between gap-2">
                  <div className="flex justify-between text-sm group-odd:text-coral group-even:text-abyss">
                    <span className="font-medium">{object}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
