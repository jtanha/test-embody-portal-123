"use client";

import { HeartIcon } from "@/components/icons/HealthIconSet";
import Image from "next/image";
import doctor_desk from "./doctor-desk.png";
import Link from "next/link";
import { useEffect, useState } from "react";
import { customFetch } from "@/components/providers/customFetch";
import { useSession } from "next-auth/react";
import { ProgramInfoModel } from "@/components/models/ProgramModel";
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/Chart";
import { Label, PolarRadiusAxis, RadialBar, RadialBarChart } from "recharts";
import { ActivityResultModel } from "@/components/models/ActivityResultModel";
import { ActivityInfoModel } from "@/components/models/ActivityInfoModel";
import { useSearchParams } from "next/navigation";
import { QuizResultModel } from "@/components/models/QuizResultModel";


interface ChartInterface {
  title: string
  learning: number
  quizes: number
}

const chartData: ChartInterface[] = [{ title: "Time Spent", learning: 2, quizes: 5 }]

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



export default function CourseResultsPage({ params }: { params: { courseId: string } }) {

  const session = useSession()

  const courseType = params.courseId.split("~~")[0]
  const courseName = params.courseId.split("~~")[1]
  const testType = params.courseId.split("~~")[2]


  const [title, setTitle] = useState<string | undefined>(undefined);
  const [instructor, setInstructor] = useState<string | undefined>(undefined);
  const [description, setDescription] = useState<string | undefined>(undefined);

  const [chartData, setChartData] = useState<ChartInterface[] | undefined>(undefined);
  const [quizes, setQuizes] = useState<QuizResultModel[] | undefined>(undefined);
  const [quizes1, setQuizes1] = useState<QuizResultModel[] | undefined>(undefined);


  // get the user id eather from session or search params
  let userId: null | string;
  const userIdParams = useSearchParams().get("userId")
  
  if (userIdParams != null)
    userId = userIdParams
  else
    userId = session?.data?.user?.uid

  useEffect(() => {
    const setActivityDetail = async () => {
      try {
        let body: {};

        if (courseType == "activity") {
          body = {
            userId: userId,
            name: courseName,
            type: "activity"
          }
        } else {
          body = {
            userId: userId,
            name: courseName,
            type: "program"
          }
        }

        const activityResults = await customFetch("/user/single-activity-results", body);
        const chartDataArray: ChartInterface[] = [];

        if (courseType == "program") {
          setTitle(courseName);

          const programInfo = activityResults?.programInfo as ProgramInfoModel

          setInstructor(programInfo.instructorName);
          setDescription(programInfo.description)
          // console.log(programInfo);


        } else {
          setTitle(courseName)

          const activityInfo = activityResults?.activityInfo as ActivityInfoModel


          setInstructor(activityInfo.instructorName)
          setDescription(activityInfo.description)
        }


        let timeSpentOnQuizez = 0;
        let timeSpentOnActivity = 0;

        if (activityResults != undefined) {
          for (const activityResult of activityResults?.results) {
            const d = activityResult as ActivityResultModel

            const quizResultsArray = Object.values(d.quiz_result)
            quizResultsArray.forEach((quizResult) => {
              timeSpentOnQuizez += parseInt(quizResult.spentTime)
            })

            if (d.activity_total_spent_time !== "" && d.activity_total_spent_time !== null && d.activity_total_spent_time !== undefined)
              timeSpentOnActivity += parseInt(d.activity_total_spent_time)

            // console.log(d);
            // console.log(timeSpentOnActivity);


          }
        }

        const dd: ChartInterface = {
          title: "time",
          learning: Math.ceil(timeSpentOnActivity / 60),
          quizes: Math.ceil(timeSpentOnQuizez / 60)
        }

        chartDataArray.push(dd)
        // console.log(chartDataArray);

        setChartData(chartDataArray)
      } catch (error) {
        console.log(error)
      }
    }

    setActivityDetail();


  }, [session.data?.user.id, courseType, courseName])

  useEffect(() => {

    const setQuizez = async () => {

      let link = "";
      let link1 = "";
      let body = {};
      let body1 = {};

      body = {
        userId: userId,
        testType: "pretest",
        activityName: courseName,
      }
      console.log(body);
      
      link = "/user/activity-test-and-results"
      
      body1 = {
        userId: userId,
        testType: "PostTest",
        programName: courseName,
      }
      link1 = "/user/activity-test-and-results"

      const qs = (await customFetch(link, body))
      const qs1 = (await customFetch(link1, body1))
      console.log(qs);
      console.log(qs1);
      

      if (qs != null && qs1 != null) {
        if ((qs.quizes as QuizResultModel[]).length > 0 && (qs1.quizes as QuizResultModel[]).length > 0) {
          setQuizes(qs?.quizes as QuizResultModel[])
          setQuizes1(qs1?.quizes as QuizResultModel[])
        }
      }

    }

    setQuizez()
  }, [session.data?.user])

  return (
    <main className="flex max-h-dvh w-full flex-col gap-6 overflow-y-scroll px-4 pb-8 pt-6 md:p-8 lg:flex-row lg:flex-wrap lg:p-10">
      {/* Course */}
      <section className="rounded-lg border border-[#E4E4E4] bg-white shadow-sm lg:order-none lg:w-[calc(100%-382px)]">
        <Image
          src={doctor_desk}
          alt="alt"
          height={450}
          className="max-h-[450px] min-h-[450px] w-full rounded-t-lg object-cover"
        />
        <div className="flex flex-col gap-6 px-8 pb-6 pt-4">
          <div className="flex items-center justify-between">
            <div className="space-y-3">
              <h2 className="font-alexandria text-xl font-bold">
                {title}
              </h2>
              <div className="flex items-center gap-2">
                <span className="font-bold text-[#696974]">{instructor}</span>
                <div className="size-1.5 rounded-full bg-[#E2E2EA]" />
                <span className="text-sm text-[#7B8392]">
                  Sr. Clinic Doctor
                </span>
              </div>
            </div>
            <div className="flex size-10 min-w-10 items-center justify-center rounded-full bg-[#FAE6E7]">
              <HeartIcon className="size-5 stroke-[#E58C93]" />
            </div>
          </div>
          <p className="text-sm">
            {description}
          </p>
        </div>
      </section>
      {/* <section className="flex w-full flex-col gap-6 rounded-lg border border-[#E4E4E4] bg-white px-12 py-6 shadow-sm lg:order-2">
        <h2 className="text-xl font-bold leading-6">Your Resources</h2>
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-6">
            <svg
              width="32"
              height="42"
              viewBox="0 0 32 42"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5.91811 0H19.5386C20.2211 0.000145746 20.8755 0.271357 21.358 0.75398L30.8972 10.2932C31.3799 10.7757 31.6511 11.4301 31.6512 12.1126V36.0264C31.6512 37.3913 31.109 38.7004 30.1438 39.6656C29.1786 40.6307 27.8696 41.173 26.5046 41.173H5.91811C4.55314 41.173 3.24407 40.6307 2.2789 39.6656C1.31372 38.7004 0.771484 37.3913 0.771484 36.0264V5.14662C0.771484 3.78165 1.31372 2.47259 2.2789 1.50741C3.24407 0.542232 4.55314 0 5.91811 0V0ZM20.0713 3.85997V9.00659C20.0713 9.68907 20.3424 10.3436 20.825 10.8262C21.3076 11.3088 21.9621 11.5799 22.6446 11.5799H27.7913L20.0713 3.85997Z"
                fill="#F1351B"
              />
              <path
                d="M8.0435 27.9065C7.8119 27.9065 7.62147 27.8396 7.47222 27.7058C7.32812 27.5668 7.25606 27.397 7.25606 27.1963C7.25606 26.9904 7.32812 26.818 7.47222 26.679C7.62147 26.5401 7.8119 26.4706 8.0435 26.4706C8.26995 26.4706 8.45523 26.5401 8.59933 26.679C8.74858 26.818 8.82321 26.9904 8.82321 27.1963C8.82321 27.397 8.74858 27.5668 8.59933 27.7058C8.45523 27.8396 8.26995 27.9065 8.0435 27.9065ZM14.1208 24.17C14.1208 24.484 14.0488 24.7722 13.9047 25.0347C13.7606 25.292 13.5393 25.5004 13.2408 25.66C12.9423 25.8195 12.5717 25.8993 12.1291 25.8993H11.3108V27.8447H9.99067V22.4253H12.1291C12.5614 22.4253 12.9268 22.5 13.2253 22.6492C13.5238 22.7985 13.7477 23.0043 13.897 23.2668C14.0462 23.5293 14.1208 23.8304 14.1208 24.17ZM12.0287 24.8494C12.2809 24.8494 12.4688 24.7902 12.5923 24.6718C12.7158 24.5535 12.7776 24.3862 12.7776 24.17C12.7776 23.9539 12.7158 23.7866 12.5923 23.6682C12.4688 23.5499 12.2809 23.4907 12.0287 23.4907H11.3108V24.8494H12.0287ZM17.2244 22.4253C17.7957 22.4253 18.2949 22.5386 18.7221 22.765C19.1493 22.9915 19.4786 23.3106 19.7102 23.7223C19.947 24.1289 20.0654 24.5998 20.0654 25.135C20.0654 25.6651 19.947 26.136 19.7102 26.5478C19.4786 26.9595 19.1467 27.2786 18.7144 27.505C18.2872 27.7315 17.7906 27.8447 17.2244 27.8447H15.1941V22.4253H17.2244ZM17.1395 26.7022C17.6387 26.7022 18.0273 26.5658 18.3052 26.293C18.5831 26.0202 18.7221 25.6343 18.7221 25.135C18.7221 24.6358 18.5831 24.2472 18.3052 23.9693C18.0273 23.6914 17.6387 23.5524 17.1395 23.5524H16.5142V26.7022H17.1395ZM24.7171 22.4253V23.483H22.5092V24.6255H24.1613V25.6523H22.5092V27.8447H21.1891V22.4253H24.7171Z"
                fill="white"
              />
            </svg>
            <div className="flex grow flex-col gap-2">
              <div className="flex max-w-72 justify-between">
                <span className="font-medium">Auto-layout.pdf</span>
                <span>8.5 MB</span>
              </div>
              <span className="hidden text-xs text-[#121212]/50">
                Let&#39;s quickly create some realistic and shiny metal @figma✨
              </span>
              <Progress value={40} className="block h-1 [&>div]:bg-abyss" />
            </div>
            <button className="h-fit self-start text-[#121212]/50">
              Cancel
            </button>
          </div>
          <div className="flex items-center gap-6">
            <svg
              width="31"
              height="42"
              viewBox="0 0 31 42"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5.14662 0.496094H18.7672C19.4496 0.496239 20.104 0.767451 20.5865 1.25007L30.1258 10.7893C30.6084 11.2718 30.8796 11.9262 30.8797 12.6087V36.5225C30.8797 37.8874 30.3375 39.1965 29.3723 40.1617C28.4071 41.1268 27.0981 41.6691 25.7331 41.6691H5.14662C3.78165 41.6691 2.47259 41.1268 1.50741 40.1617C0.542232 39.1965 0 37.8874 0 36.5225V5.64272C0 4.27775 0.542232 2.96868 1.50741 2.0035C2.47259 1.03833 3.78165 0.496094 5.14662 0.496094V0.496094ZM19.2998 4.35606V9.50268C19.2998 10.1852 19.571 10.8397 20.0535 11.3223C20.5361 11.8049 21.1907 12.076 21.8731 12.076H27.0198L19.2998 4.35606Z"
                fill="#27AE60"
              />
              <path
                d="M6.5435 27.1223C6.3119 27.1223 6.12147 27.0554 5.97222 26.9216C5.82812 26.7826 5.75606 26.6128 5.75606 26.4121C5.75606 26.2062 5.82812 26.0338 5.97222 25.8948C6.12147 25.7559 6.3119 25.6864 6.5435 25.6864C6.76995 25.6864 6.95523 25.7559 7.09933 25.8948C7.24858 26.0338 7.32321 26.2062 7.32321 26.4121C7.32321 26.6128 7.24858 26.7826 7.09933 26.9216C6.95523 27.0554 6.76995 27.1223 6.5435 27.1223ZM9.81078 23.3627C9.93944 23.162 10.117 22.9999 10.3435 22.8763C10.5699 22.7528 10.835 22.6911 11.1386 22.6911C11.4937 22.6911 11.8154 22.7811 12.1036 22.9613C12.3918 23.1414 12.6183 23.3987 12.783 23.7333C12.9528 24.0678 13.0377 24.4564 13.0377 24.899C13.0377 25.3416 12.9528 25.7327 12.783 26.0724C12.6183 26.4069 12.3918 26.6668 12.1036 26.8521C11.8154 27.0322 11.4937 27.1223 11.1386 27.1223C10.8401 27.1223 10.5751 27.0605 10.3435 26.937C10.117 26.8135 9.93944 26.654 9.81078 26.4584V29.114H8.49067V22.7528H9.81078V23.3627ZM11.6944 24.899C11.6944 24.5696 11.6018 24.3123 11.4165 24.127C11.2364 23.9365 11.0125 23.8413 10.7449 23.8413C10.4824 23.8413 10.2585 23.9365 10.0733 24.127C9.89312 24.3174 9.80306 24.5773 9.80306 24.9067C9.80306 25.2361 9.89312 25.496 10.0733 25.6864C10.2585 25.8768 10.4824 25.972 10.7449 25.972C11.0074 25.972 11.2312 25.8768 11.4165 25.6864C11.6018 25.4908 11.6944 25.2283 11.6944 24.899ZM16.741 22.7065C17.2454 22.7065 17.6469 22.8712 17.9454 23.2006C18.249 23.5248 18.4008 23.9726 18.4008 24.5438V27.0605H17.0884V24.7214C17.0884 24.4332 17.0138 24.2093 16.8646 24.0498C16.7153 23.8902 16.5146 23.8105 16.2624 23.8105C16.0102 23.8105 15.8095 23.8902 15.6603 24.0498C15.511 24.2093 15.4364 24.4332 15.4364 24.7214V27.0605H14.1163V22.7528H15.4364V23.3241C15.5702 23.1337 15.7503 22.9844 15.9768 22.8763C16.2032 22.7631 16.458 22.7065 16.741 22.7065ZM21.3408 22.6911C21.6445 22.6911 21.9095 22.7528 22.136 22.8763C22.3676 22.9999 22.5451 23.162 22.6686 23.3627V22.7528H23.9887V27.0528C23.9887 27.4491 23.909 27.8068 23.7494 28.1259C23.595 28.4501 23.3557 28.7075 23.0315 28.8979C22.7124 29.0883 22.3135 29.1835 21.8349 29.1835C21.1967 29.1835 20.6795 29.0317 20.2832 28.7281C19.8869 28.4295 19.6604 28.023 19.6038 27.5083H20.9085C20.9497 27.673 21.0474 27.8017 21.2018 27.8943C21.3562 27.9921 21.5467 28.041 21.7731 28.041C22.0459 28.041 22.262 27.9612 22.4216 27.8017C22.5863 27.6473 22.6686 27.3977 22.6686 27.0528V26.443C22.54 26.6437 22.3624 26.8084 22.136 26.937C21.9095 27.0605 21.6445 27.1223 21.3408 27.1223C20.9857 27.1223 20.664 27.0322 20.3758 26.8521C20.0876 26.6668 19.8586 26.4069 19.6887 26.0724C19.524 25.7327 19.4417 25.3416 19.4417 24.899C19.4417 24.4564 19.524 24.0678 19.6887 23.7333C19.8586 23.3987 20.0876 23.1414 20.3758 22.9613C20.664 22.7811 20.9857 22.6911 21.3408 22.6911ZM22.6686 24.9067C22.6686 24.5773 22.576 24.3174 22.3907 24.127C22.2106 23.9365 21.9893 23.8413 21.7268 23.8413C21.4643 23.8413 21.2404 23.9365 21.0552 24.127C20.875 24.3123 20.785 24.5696 20.785 24.899C20.785 25.2283 20.875 25.4908 21.0552 25.6864C21.2404 25.8768 21.4643 25.972 21.7268 25.972C21.9893 25.972 22.2106 25.8768 22.3907 25.6864C22.576 25.496 22.6686 25.2361 22.6686 24.9067Z"
                fill="white"
              />
            </svg>
            <div className="flex grow flex-col gap-2">
              <div className="flex max-w-72 justify-between">
                <span className="font-medium">Design_Tips.png</span>
                <span>576 KB</span>
              </div>
              <span className="block text-xs text-[#121212]/50">
                Let&#39;s quickly create some realistic and shiny metal @figma✨
              </span>
              <Progress value={40} className="hidden h-1 [&>div]:bg-abyss" />
            </div>
            <button className="h-fit self-start text-sea">Download</button>
          </div>
          <div className="flex items-center gap-6">
            <svg
              width="31"
              height="42"
              viewBox="0 0 31 42"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5.14662 0.0820312H18.7672C19.4496 0.082177 20.104 0.353389 20.5865 0.836012L30.1258 10.3753C30.6084 10.8578 30.8796 11.5122 30.8797 12.1946V36.1084C30.8797 37.4734 30.3375 38.7824 29.3723 39.7476C28.4071 40.7128 27.0981 41.255 25.7331 41.255H5.14662C3.78165 41.255 2.47259 40.7128 1.50741 39.7476C0.542232 38.7824 0 37.4734 0 36.1084V5.22865C0 3.86368 0.542232 2.55462 1.50741 1.58944C2.47259 0.624263 3.78165 0.0820313 5.14662 0.0820313V0.0820312ZM19.2998 3.942V9.08862C19.2998 9.77111 19.571 10.4256 20.0535 10.9082C20.5361 11.3908 21.1907 11.6619 21.8731 11.6619H27.0198L19.2998 3.942Z"
                fill="#1294F2"
              />
              <path
                d="M9.03568 27.9885C8.80409 27.9885 8.61366 27.9216 8.46441 27.7878C8.3203 27.6488 8.24825 27.479 8.24825 27.2783C8.24825 27.0724 8.3203 26.9 8.46441 26.761C8.61366 26.6221 8.80409 26.5526 9.03568 26.5526C9.26214 26.5526 9.44741 26.6221 9.59152 26.761C9.74077 26.9 9.8154 27.0724 9.8154 27.2783C9.8154 27.479 9.74077 27.6488 9.59152 27.7878C9.44741 27.9216 9.26214 27.9885 9.03568 27.9885ZM10.7204 25.7652C10.7204 25.3226 10.8027 24.934 10.9674 24.5995C11.1373 24.2649 11.3663 24.0076 11.6545 23.8275C11.9427 23.6473 12.2644 23.5573 12.6195 23.5573C12.9025 23.5573 13.1599 23.6165 13.3915 23.7348C13.6282 23.8532 13.8135 24.0128 13.9473 24.2135V22.214H15.2674V27.9268H13.9473V27.3092C13.8238 27.515 13.6462 27.6797 13.4146 27.8032C13.1882 27.9268 12.9231 27.9885 12.6195 27.9885C12.2644 27.9885 11.9427 27.8985 11.6545 27.7183C11.3663 27.533 11.1373 27.2731 10.9674 26.9386C10.8027 26.5989 10.7204 26.2078 10.7204 25.7652ZM13.9473 25.7729C13.9473 25.4435 13.8547 25.1836 13.6694 24.9932C13.4893 24.8028 13.268 24.7075 13.0055 24.7075C12.743 24.7075 12.5191 24.8028 12.3338 24.9932C12.1537 25.1785 12.0636 25.4358 12.0636 25.7652C12.0636 26.0946 12.1537 26.357 12.3338 26.5526C12.5191 26.743 12.743 26.8382 13.0055 26.8382C13.268 26.8382 13.4893 26.743 13.6694 26.5526C13.8547 26.3622 13.9473 26.1023 13.9473 25.7729ZM18.5693 27.9885C18.1473 27.9885 17.7664 27.8985 17.4268 27.7183C17.0922 27.5382 16.8272 27.2809 16.6316 26.9463C16.4412 26.6118 16.346 26.2207 16.346 25.7729C16.346 25.3303 16.4438 24.9417 16.6393 24.6072C16.8349 24.2675 17.1025 24.0076 17.4422 23.8275C17.7819 23.6473 18.1627 23.5573 18.5848 23.5573C19.0068 23.5573 19.3876 23.6473 19.7273 23.8275C20.067 24.0076 20.3346 24.2675 20.5302 24.6072C20.7258 24.9417 20.8235 25.3303 20.8235 25.7729C20.8235 26.2155 20.7232 26.6066 20.5225 26.9463C20.3269 27.2809 20.0567 27.5382 19.7119 27.7183C19.3722 27.8985 18.9913 27.9885 18.5693 27.9885ZM18.5693 26.846C18.8215 26.846 19.0351 26.7533 19.2101 26.568C19.3902 26.3828 19.4803 26.1177 19.4803 25.7729C19.4803 25.4281 19.3928 25.163 19.2178 24.9777C19.048 24.7925 18.8369 24.6998 18.5848 24.6998C18.3274 24.6998 18.1138 24.7925 17.944 24.9777C17.7742 25.1579 17.6892 25.4229 17.6892 25.7729C17.6892 26.1177 17.7716 26.3828 17.9363 26.568C18.1061 26.7533 18.3171 26.846 18.5693 26.846ZM21.6474 25.7729C21.6474 25.3251 21.7375 24.934 21.9176 24.5995C22.1029 24.2649 22.3576 24.0076 22.6819 23.8275C23.0113 23.6473 23.387 23.5573 23.809 23.5573C24.3494 23.5573 24.7997 23.6988 25.16 23.9819C25.5254 24.2649 25.7647 24.6638 25.8779 25.1785H24.4729C24.3545 24.8491 24.1255 24.6844 23.7858 24.6844C23.5439 24.6844 23.3509 24.7796 23.2068 24.97C23.0627 25.1553 22.9907 25.4229 22.9907 25.7729C22.9907 26.1229 23.0627 26.3931 23.2068 26.5835C23.3509 26.7688 23.5439 26.8614 23.7858 26.8614C24.1255 26.8614 24.3545 26.6967 24.4729 26.3673H25.8779C25.7647 26.8717 25.5254 27.268 25.16 27.5562C24.7946 27.8444 24.3442 27.9885 23.809 27.9885C23.387 27.9885 23.0113 27.8985 22.6819 27.7183C22.3576 27.5382 22.1029 27.2809 21.9176 26.9463C21.7375 26.6118 21.6474 26.2207 21.6474 25.7729Z"
                fill="white"
              />
            </svg>
            <div className="flex grow flex-col gap-2">
              <div className="flex max-w-72 justify-between">
                <span className="font-medium">Basics_Of_UX.fig</span>
                <span>2.5 MB</span>
              </div>
              <span className="block text-xs text-[#121212]/50">
                An introductory guide to the fundamental principles and
                practices of User Experience (UX) design.
              </span>
              <Progress value={40} className="hidden h-1 [&>div]:bg-abyss" />
            </div>
            <button className="h-fit self-start text-sea">Download</button>
          </div>
        </div>
      </section> */}
      <div className="flex flex-col gap-4 md:max-lg:flex-row lg:order-1">
        <section className="flex flex-col gap-3 rounded-lg border border-[#E4E4E4] bg-white px-6 py-3 md:order-last">
          <h2 className="text-xl font-bold leading-6">Minutes Spent</h2>
          <div className="flex flex-col gap-3 ">
            {chartData && (
              <RadialChart chartData={chartData} />
            )}
          </div>
        </section>
        <section className="flex flex-col gap-3 rounded-lg border border-[#E4E4E4] bg-white px-6 py-3 md:order-last">
          <h2 className="text-xl font-bold leading-6">Avarage Score</h2>
          <div className="flex flex-col gap-3 ">
            {chartData && (
              <RadialChart chartData={chartData} />
            )}
          </div>
        </section>
        {/* Scores */}
        <section className="flex h-fit w-full flex-col gap-6 rounded-lg border border-[#E4E4E4] bg-[#FDFDFD] p-5 md:order-4">
          <h2 className="text-xl font-bold leading-6">User Test Scores</h2>
          <div className="flex flex-col gap-4 ps-1">
            {/* Topic */}
            <div className="flex gap-4">
              <div className="flex size-10 min-w-10 items-center justify-center rounded-full bg-[#FAE6E7]">
                <HeartIcon className="size-5 stroke-[#E58C93]" />
              </div>
              <h3 className="max-w-64 text-wrap font-alexandria text-sm/4 font-semibold flex items-center">
                {courseName}
              </h3>
            </div>
            <ul className="flex flex-col gap-2.5">
              {["PreTest", "MidTest", "PostTest"].map((title, index) => (
                <Link
                  key={index}
                  className="flex h-18 items-center justify-between rounded-xl bg-sea px-5 font-alexandria font-semibold text-fog"
                  href={`/dashboard/results/quiz/${params.courseId}~~${title}?userId=${userId}`}>
                  <div className="flex items-center gap-4">
                    <svg
                      viewBox="0 0 42 42"
                      className="size-[42px] fill-fog"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M24.5 26.25C24.9958 26.25 25.4263 26.068 25.7915 25.704C26.1567 25.34 26.3387 24.9095 26.3375 24.4125C26.3363 23.9155 26.1543 23.4856 25.7915 23.1228C25.4287 22.7599 24.9982 22.5773 24.5 22.575C24.0018 22.5727 23.5719 22.7553 23.2102 23.1228C22.8486 23.4903 22.666 23.9202 22.6625 24.4125C22.659 24.9048 22.8416 25.3353 23.2102 25.704C23.5789 26.0727 24.0088 26.2547 24.5 26.25ZM23.1875 20.65H25.8125C25.8125 19.8042 25.9 19.1847 26.075 18.7915C26.25 18.3983 26.6583 17.8803 27.3 17.2375C28.175 16.3625 28.7583 15.6555 29.05 15.1165C29.3417 14.5775 29.4875 13.9428 29.4875 13.2125C29.4875 11.9 29.0278 10.8284 28.1085 9.99775C27.1892 9.16708 25.9863 8.75117 24.5 8.75C23.3042 8.75 22.2618 9.08542 21.3728 9.75625C20.4838 10.4271 19.8637 11.3167 19.5125 12.425L21.875 13.3875C22.1375 12.6583 22.4951 12.1117 22.9477 11.7477C23.4004 11.3837 23.9178 11.2012 24.5 11.2C25.2 11.2 25.7688 11.3972 26.2063 11.7915C26.6438 12.1858 26.8625 12.7178 26.8625 13.3875C26.8625 13.7958 26.7458 14.1826 26.5125 14.5477C26.2792 14.9129 25.8708 15.372 25.2875 15.925C24.325 16.7708 23.7347 17.4347 23.5165 17.9165C23.2983 18.3983 23.1887 19.3095 23.1875 20.65ZM14 31.5C13.0375 31.5 12.2138 31.1576 11.529 30.4728C10.8442 29.7879 10.5012 28.9637 10.5 28V7C10.5 6.0375 10.843 5.21383 11.529 4.529C12.215 3.84417 13.0387 3.50117 14 3.5H35C35.9625 3.5 36.7868 3.843 37.4728 4.529C38.1588 5.215 38.5012 6.03867 38.5 7V28C38.5 28.9625 38.1576 29.7868 37.4728 30.4728C36.7879 31.1588 35.9637 31.5012 35 31.5H14ZM7 38.5C6.0375 38.5 5.21383 38.1576 4.529 37.4728C3.84417 36.7879 3.50117 35.9637 3.5 35V10.5H7V35H31.5V38.5H7Z" />
                    </svg>
                    <span className="text-sm">{title}</span>
                  </div>
                  <svg
                    viewBox="0 0 24 24"
                    className="size-6 fill-white"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M8.4007 1.2002L6.7207 3.0002L15.6007 12.0002L6.7207 21.0002L8.4007 22.8002L19.2007 12.0002L8.4007 1.2002Z" />
                  </svg>
                </Link>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}


function RadialChart({ chartData }: { chartData: ChartInterface[] }) {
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