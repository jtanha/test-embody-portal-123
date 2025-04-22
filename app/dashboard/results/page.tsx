"use client"

import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/Chart";
import CourseCard from "@/components/CourseCard";
import SearchIcon from "@/components/icons/SearchIcon";
import { ArrowLeft2, ArrowRight2 } from "iconsax-react";
import Image from "next/image";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { format } from "date-fns";

import ArrowIcon from "@/components/icons/ArrowIcon";
import { HeartIcon } from "@/components/icons/HealthIconSet";
import neon_xray from "@/public/assets/auth/neon-xray.jpg";
import coral_hair_vr from "./coral_hair_vr.png";
import { Suspense, useEffect, useState } from "react";
import { customFetch } from "@/components/providers/customFetch";
import { useSession } from "next-auth/react";
import { Enrollments } from "@/components/models/ProgramModel";
import Link from "next/link";
import { ActivityResultModel } from "@/components/models/ActivityResultModel";
import Loading from "@/components/Loading/Loading";
import { useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import FetchUserCertificatesQueryOptions from "@/components/Fetch/FetchUserCertificatesQueryOptions";

export interface chartDataInterface { title: string, study: number, test: number }

const chartConfig = {
  study: {
    label: "Study",
    color: "#21527C",
  },
  test: {
    label: "Online Test",
    color: "#9ACBEC",
  },
} satisfies ChartConfig;

export default function ResultsPage() {
  return (
    <Suspense>
      <Results />
    </Suspense>
  )
}

const Results = () => {

  const session = useSession()
  const [courses, setCourses] = useState<Enrollments[]>([])

  const [coursesCount, setCoursesCount] = useState(0)

  const [chartData, setChartData] = useState<chartDataInterface[]>([])
  const [filteredCourses, setFilteredCourses] = useState<Enrollments[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [coursesPerPage] = useState(5);
  const [loading, setLoading] = useState(true);

  let userId: null | string;
  const userIdParams = useSearchParams().get("userId")

  if (userIdParams != null)
    userId = userIdParams
  else
    userId = session?.data?.user?.uid

  useEffect(() => {
    const getCourses = async () => {

      const coursesData = await customFetch("/user/enrollments", { userId: userId });

      if (coursesData != null) {
        setCourses(coursesData.enrollments)
        setCoursesCount(coursesData.enrollments?.length)
        setFilteredCourses(coursesData.enrollments);
        setLoading(false);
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

  const { data: finishedCourses, isPending: finishedCoursesIsPending } = useQuery(FetchUserCertificatesQueryOptions(userId))
  console.log(filteredCourses);


  useEffect(() => {
    setFilteredCourses(
      courses?.filter((course) =>
        course.program?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.activity?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
    setCurrentPage(1); // Reset to first page when searching
  }, [searchTerm, courses]);

  // Pagination logic
  const indexOfLastCourse = currentPage * coursesPerPage;
  const indexOfFirstCourse = indexOfLastCourse - coursesPerPage;
  const currentCourses = filteredCourses?.slice(indexOfFirstCourse, indexOfLastCourse);

  console.log(currentCourses);


  const totalPages = Math.ceil(filteredCourses?.length / coursesPerPage);

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const generateGoogleCalendarUrl = (course: Enrollments) => {
    if (!course.startTime || !course.endTime) return null;
    
    const startDate = new Date((course.startTime as any)._seconds * 1000);
    const endDate = new Date((course.endTime as any)._seconds * 1000);
    
    const startTimeStr = format(startDate, "yyyyMMdd'T'HHmmss");
    const endTimeStr = format(endDate, "yyyyMMdd'T'HHmmss");
    
    const title = course.activity ? `${course.activity} - ${course.program}` : course.program;
    const description = course.activityInfo?.description || course.programInfo.description;
    
    return `https://calendar.google.com/calendar/r/eventedit?action=TEMPLATE&dates=${startTimeStr}/${endTimeStr}&text=${encodeURIComponent(title)}&details=${encodeURIComponent(description)}`;
  };

  if (loading) {
    return (
      <Loading />
    );
  }

  return (
    <main className="w-full flex max-h-dvh flex-col gap-6 overflow-y-scroll px-4 pb-8 pt-6 md:p-8">
      {/* Header */}
      <section className="flex flex-col gap-0.5">
        <h1 className="font-alexandria text-2xl font-bold md:text-4xl">
          Welcome <span className="text-nowrap">{session.data?.user.name && session.data.user.name.split(" ")[0].slice(0, 1).toUpperCase() + session.data.user.name.split(" ")[0].slice(1)} 👋🏻</span>
        </h1>
        <p className="text-[#85878d] md:text-xl">
          Ready to Advance Your Medical Expertise?
          <br />
          Let&apos;s Continue Your Learning Journey!
        </p>
        {/* <h2 className="text-base text-[#85878d] md:text-xl">
          Here overview of your course.
        </h2> */}
      </section>

      {/* Overview */}
      <section className="flex w-full flex-col gap-4 md:flex-row md:gap-2 lg:gap-4">
        <div className="grow space-y-3 rounded-lg bg-white p-8 pb-6">
          <div className="flex items-center justify-between">
            <span className="text-xl font-semibold lg:text-2xl">
              Total Enrolled
            </span>
            <div className="flex size-9 items-center justify-center rounded-lg bg-sea lg:size-12">
              <svg
                viewBox="0 0 37 37"
                className="size-6 fill-none stroke-white lg:size-9"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M18.2031 8.29297C23.0652 8.29297 27.3309 11.8215 30.0578 14.7876C31.2683 16.1042 31.8735 16.7625 32.0778 18.1264C32.1278 18.4602 32.1278 19.1257 32.0778 19.4596C31.8735 20.8234 31.2683 21.4817 30.0578 22.7984C27.3309 25.7645 23.0652 29.293 18.2031 29.293C13.3411 29.293 9.07535 25.7645 6.34843 22.7984C5.13795 21.4817 4.5327 20.8234 4.32842 19.4596C4.27841 19.1257 4.27841 18.4602 4.32842 18.1264C4.5327 16.7625 5.13795 16.1042 6.34843 14.7876C9.07535 11.8215 13.3411 8.29297 18.2031 8.29297Z"
                  strokeWidth="2.25"
                  strokeLinecap="round"
                />
                <path
                  d="M22.7031 18.793C22.7031 21.2783 20.6884 23.293 18.2031 23.293C15.7178 23.293 13.7031 21.2783 13.7031 18.793C13.7031 16.3077 15.7178 14.293 18.2031 14.293C20.6884 14.293 22.7031 16.3077 22.7031 18.793Z"
                  strokeWidth="2.25"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
          <span className="text-lg text-gray-500 lg:text-xl">{coursesCount}</span>
        </div>
        <div className="grow space-y-3 rounded-lg bg-white p-8 pb-6">
          <div className="flex items-center justify-between">
            <span className="text-xl font-semibold lg:text-2xl">Completed</span>
            <div className="flex size-9 items-center justify-center rounded-lg bg-coral lg:size-12">
              <svg
                viewBox="0 0 37 37"
                className="size-6 fill-none lg:size-9"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M14.8848 18.3828L16.1355 20.0505C16.5431 20.5939 16.7469 20.8656 17.0192 20.9252C17.1063 20.9443 17.1961 20.9477 17.2845 20.9352C17.5605 20.8963 17.7841 20.6407 18.2315 20.1294L22.3848 15.3828M32.1348 18.3828C32.1348 25.8387 26.0906 31.8828 18.6348 31.8828C11.1789 31.8828 5.13477 25.8387 5.13477 18.3828C5.13477 10.927 11.1789 4.88281 18.6348 4.88281C26.0906 4.88281 32.1348 10.927 32.1348 18.3828Z"
                  stroke="white"
                  strokeWidth="2.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
          <span className="text-lg text-gray-500 lg:text-xl">{finishedCoursesIsPending ? "Loading" : finishedCourses.length}</span>
        </div>
        {/* <div className="grow space-y-3 rounded-lg bg-white p-8 pb-6">
          <div className="flex items-center justify-between">
            <span className="text-xl font-semibold lg:text-2xl">
              Score Average
            </span>
            <div className="flex size-9 items-center justify-center rounded-lg bg-sea lg:size-12">
              <svg
                viewBox="0 0 37 37"
                className="size-6 fill-none lg:size-9"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M19.793 25.5078C19.793 26.1291 19.2893 26.6328 18.668 26.6328C18.0466 26.6328 17.543 26.1291 17.543 25.5078C17.543 24.8865 18.0466 24.3828 18.668 24.3828C19.2893 24.3828 19.793 24.8865 19.793 25.5078Z"
                  fill="white"
                />
                <path
                  d="M15.293 14.8769C15.293 13.0853 16.804 11.6328 18.668 11.6328C20.5319 11.6328 22.043 13.0853 22.043 14.8769C22.043 15.9588 21.492 16.917 20.6451 17.5064C20.1755 17.8332 19.6115 18.0274 19.2147 18.4396C18.277 19.414 18.0239 20.8856 18.6945 22.1328M32.168 18.3828C32.168 25.8387 26.1238 31.8828 18.668 31.8828C11.2121 31.8828 5.16797 25.8387 5.16797 18.3828C5.16797 10.927 11.2121 4.88281 18.668 4.88281C26.1238 4.88281 32.168 10.927 32.168 18.3828Z"
                  stroke="white"
                  strokeWidth="2.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
          <span className="text-lg text-gray-500 lg:text-xl">78</span>
        </div> */}
      </section>

      <div className="flex flex-col gap-6 md:flex-row md:flex-wrap">
        {/* Courses */}
        <section className="flex w-full flex-col gap-3 rounded-lg bg-[#FDFDFD] p-4 lg:max-w-full">
          <div className="flex justify-between">
            <h2 className="text-xl font-bold">Courses</h2>
            <div className="flex items-center gap-14">
              <div className="hidden h-[38px] items-center gap-2 rounded-xl border border-[#E7E7E7] bg-white p-2 sm:flex">
                <SearchIcon className="h-6 w-6 stroke-[#7E7E7E]" />
                <input
                  type="text"
                  placeholder="Search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full text-base placeholder:text-[#8C94A3] focus:outline-none"
                />
              </div>
              <div className="flex gap-3">
                <button
                  onClick={handlePreviousPage}
                  className="flex h-6 w-6 items-center justify-center rounded-full border border-[#9E9E9E]"
                  disabled={currentPage === 1}
                >
                  <ArrowLeft2 size={12} />
                </button>
                <span className=" text-sm">{currentPage} to {totalPages}</span>
                <button
                  onClick={handleNextPage}
                  className="flex h-6 w-6 items-center justify-center rounded-full border border-[#9E9E9E]"
                  disabled={currentPage === totalPages}
                >
                  <ArrowRight2 size={12} />
                </button>
              </div>
            </div>
          </div>
          <div className="flex h-[38px] max-w-56 items-center gap-2 rounded-xl border border-[#E7E7E7] bg-white p-2 sm:hidden">
            <SearchIcon className="h-6 w-6 stroke-[#7E7E7E]" />
            <input
              type="text"
              placeholder="Search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full text-base placeholder:text-[#8C94A3] focus:outline-none"
            />
          </div>
          <ul className="flex gap-4 overflow-x-scroll px-1 py-3">
            {currentCourses?.map((k, index) => (
              <div key={index} className="relative">
                <CourseCard 
                  as="li" 
                  className="w-72 shadow-md" 
                  link={k.activity != undefined ? `/dashboard/results/course/activity~~${k.activityInfo.aid}?userId=${userId}` : `/dashboard/results/course/program~~${k.program}?userId=${userId}`}
                >
                  <CourseCard.Cover cover={"https://firebasestorage.googleapis.com/v0/b/embodyxr-7d310.appspot.com/o/temp%2Fcourse.jpg?alt=media&token=9b3567f4-0e91-4c37-beb9-965c3dacc811"} alt="xray" />
                  <div className="inline-flex gap-2.5">
                    <CourseCard.Tag>{k.activity != undefined ? "ACTIVITY" : "PROGRAM"}</CourseCard.Tag>
                    <CourseCard.Tag>{k.isSinglePlayer ? "Single Player" : "Classroom"}</CourseCard.Tag>
                  </div>
                  <CourseCard.Title className="text-sm">
                    {k.activity != undefined ? k.activity + " from " + k.program : k.program + " - Full Program"}
                  </CourseCard.Title>
                  <CourseCard.Footer
                    avatar={neon_xray}
                    title={k.activity != undefined ? k.activityInfo.facultyName : k.programInfo.facultyName}
                    description=""
                  />
                </CourseCard>
                {k.startTime && k.endTime && (
                  <a
                    href={generateGoogleCalendarUrl(k)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute top-2 left-2 z-10 flex items-center justify-center gap-2 rounded-md bg-sea drop-shadow-xl px-3 py-1 text-sm text-white hover:bg-blue-600"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                      <line x1="16" y1="2" x2="16" y2="6"></line>
                      <line x1="8" y1="2" x2="8" y2="6"></line>
                      <line x1="3" y1="10" x2="21" y2="10"></line>
                    </svg>
                    Add to Calendar
                  </a>
                )}
              </div>
            ))}
          </ul>
        </section>
        {/* Claim Certificate */}
        <section className="relative flex grow flex-col overflow-x-clip md:max-lg:w-full lg:order-6">
          <div className="grow" />
          <div className="relative flex h-fit w-full flex-col items-end gap-2 overflow-clip rounded-lg py-6 pe-8 md:gap-3 md:px-11 md:pb-4 md:pt-[3.75rem] lg:px-5">
            <div className="space-y-1 md:space-y-5">
              <h2 className="font-alexandria font-bold leading-7 text-abyss md:text-2xl/7">
                Claim Your Certificate !
              </h2>
              <p className="max-w-[11.8rem] text-xs/[1.125rem] font-medium text-fog md:max-w-72 md:text-sm/[1.125rem] lg:max-w-sm">
                Complete all course modules and pass the final assessment, then
                request and download your certificate from the course dashboard.
              </p>
            </div>
            <Link href={userIdParams != null ? `/dashboard/certificate?userId=${userIdParams}` : "/dashboard/certificate"} className="flex h-8 items-center gap-3 rounded-lg bg-abyss px-6 text-fog drop-shadow-mild md:h-12">
              <span>Claim !</span>
              <ArrowIcon direction="right" className="size-5 stroke-fog" />
            </Link>
            <div className="absolute inset-0 -z-[1] bg-[#EAECF0]">
              <svg
                className="absolute -right-10 -top-[160px] fill-none blur-3xl"
                width={992}
                height={476}
                viewBox="0 0 992 476"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M176.42 56.3719L94.5 127.5L53.0492 173.827C52.3922 174.562 52.1377 175.572 52.3683 176.53L70.9919 253.89C71.2951 255.149 72.3217 256.067 73.6128 256.173C145.679 262.053 297.574 273.084 345.5 271.5C391.448 269.981 406.784 233.493 409.218 212.689C409.42 210.962 408.03 209.517 406.292 209.52C373.869 209.592 306.874 205.857 274 190C231.5 169.5 274 161 274 150C274 141.365 260.201 111.486 252.912 96.8256C252.641 96.2806 252.214 95.8428 251.681 95.5494L179.833 56.0089C178.732 55.4027 177.369 55.5476 176.42 56.3719Z"
                  fill="#9ACBEC"
                />
                <path
                  d="M124.42 151.372L42.5 222.5L1.04925 268.827C0.392199 269.562 0.137667 270.572 0.3683 271.53L18.9919 348.89C19.2951 350.149 20.3217 351.067 21.6128 351.173C93.6787 357.053 245.574 368.084 293.5 366.5C339.448 364.981 354.784 328.493 357.218 307.689C357.42 305.962 356.03 304.517 354.292 304.52C321.869 304.592 254.874 300.857 222 285C179.5 264.5 222 256 222 245C222 236.365 208.201 206.486 200.912 191.826C200.641 191.281 200.214 190.843 199.681 190.549L127.833 151.009C126.732 150.403 125.369 150.548 124.42 151.372Z"
                  fill="#9ACBEC"
                />
                <path
                  d="M367.42 123.372L285.5 194.5L244.049 240.827C243.392 241.562 243.138 242.572 243.368 243.53L261.992 320.89C262.295 322.149 263.322 323.067 264.613 323.173C336.679 329.053 488.574 340.084 536.5 338.5C582.448 336.981 597.784 300.493 600.218 279.689C600.42 277.962 599.03 276.517 597.292 276.52C564.869 276.592 497.874 272.857 465 257C422.5 236.5 465 228 465 217C465 208.365 451.201 178.486 443.912 163.826C443.641 163.281 443.214 162.843 442.681 162.549L370.833 123.009C369.732 122.403 368.369 122.548 367.42 123.372Z"
                  fill="#9ACBEC"
                />
                <path
                  d="M515.42 151.372L433.5 222.5L392.049 268.827C391.392 269.562 391.138 270.572 391.368 271.53L409.992 348.89C410.295 350.149 411.322 351.067 412.613 351.173C484.679 357.053 636.574 368.084 684.5 366.5C730.448 364.981 745.784 328.493 748.218 307.689C748.42 305.962 747.03 304.517 745.292 304.52C712.869 304.592 645.874 300.857 613 285C570.5 264.5 613 256 613 245C613 236.365 599.201 206.486 591.912 191.826C591.641 191.281 591.214 190.843 590.681 190.549L518.833 151.009C517.732 150.403 516.369 150.548 515.42 151.372Z"
                  fill="#21527C"
                />
                <path
                  d="M758.42 218.372L676.5 289.5L635.049 335.827C634.392 336.562 634.138 337.572 634.368 338.53L652.992 415.89C653.295 417.149 654.322 418.067 655.613 418.173C727.679 424.053 879.574 435.084 927.5 433.5C973.448 431.981 988.784 395.493 991.218 374.689C991.42 372.962 990.03 371.517 988.292 371.52C955.869 371.592 888.874 367.857 856 352C813.5 331.5 856 323 856 312C856 303.365 842.201 273.486 834.912 258.826C834.641 258.281 834.214 257.843 833.681 257.549L761.833 218.009C760.732 217.403 759.369 217.548 758.42 218.372Z"
                  fill="#36BFFA"
                />
                <path
                  d="M758.42 218.372L676.5 289.5L635.049 335.827C634.392 336.562 634.138 337.572 634.368 338.53L652.992 415.89C653.295 417.149 654.322 418.067 655.613 418.173C727.679 424.053 879.574 435.084 927.5 433.5C973.448 431.981 988.784 395.493 991.218 374.689C991.42 372.962 990.03 371.517 988.292 371.52C955.869 371.592 888.874 367.857 856 352C813.5 331.5 856 323 856 312C856 303.365 842.201 273.486 834.912 258.826C834.641 258.281 834.214 257.843 833.681 257.549L761.833 218.009C760.732 217.403 759.369 217.548 758.42 218.372Z"
                  fill="black"
                  fillOpacity={0.2}
                />
                <path
                  d="M534.42 1.37189L452.5 72.5L411.049 118.827C410.392 119.562 410.138 120.572 410.368 121.53L428.992 198.89C429.295 200.149 430.322 201.067 431.613 201.173C503.679 207.053 655.574 218.084 703.5 216.5C749.448 214.981 764.784 178.493 767.218 157.689C767.42 155.962 766.03 154.517 764.292 154.52C731.869 154.592 664.874 150.857 632 135C589.5 114.5 632 106 632 95C632 86.3654 618.201 56.486 610.912 41.8256C610.641 41.2806 610.214 40.8428 609.681 40.5494L537.833 1.0089C536.732 0.402743 535.369 0.547646 534.42 1.37189Z"
                  fill="url(#paint0_linear_1038_8402)"
                />
                <path
                  d="M195.42 260.372L113.5 331.5L72.0492 377.827C71.3922 378.562 71.1377 379.572 71.3683 380.53L89.9919 457.89C90.2951 459.149 91.3217 460.067 92.6128 460.173C164.679 466.053 316.574 477.084 364.5 475.5C410.448 473.981 425.784 437.493 428.218 416.689C428.42 414.962 427.03 413.517 425.292 413.52C392.869 413.592 325.874 409.857 293 394C250.5 373.5 293 365 293 354C293 345.365 279.201 315.486 271.912 300.826C271.641 300.281 271.214 299.843 270.681 299.549L198.833 260.009C197.732 259.403 196.369 259.548 195.42 260.372Z"
                  fill="#E58C93"
                />
                <path
                  d="M495.42 200.372L413.5 271.5L372.049 317.827C371.392 318.562 371.138 319.572 371.368 320.53L389.992 397.89C390.295 399.149 391.322 400.067 392.613 400.173C464.679 406.053 616.574 417.084 664.5 415.5C710.448 413.981 725.784 377.493 728.218 356.689C728.42 354.962 727.03 353.517 725.292 353.52C692.869 353.592 625.874 349.857 593 334C550.5 313.5 593 305 593 294C593 285.365 579.201 255.486 571.912 240.826C571.641 240.281 571.214 239.843 570.681 239.549L498.833 200.009C497.732 199.403 496.369 199.548 495.42 200.372Z"
                  fill="#E58C93"
                />
                <path
                  d="M747.42 141.372L665.5 212.5L624.049 258.827C623.392 259.562 623.138 260.572 623.368 261.53L641.992 338.89C642.295 340.149 643.322 341.067 644.613 341.173C716.679 347.053 868.574 358.084 916.5 356.5C962.448 354.981 977.784 318.493 980.218 297.689C980.42 295.962 979.03 294.517 977.292 294.52C944.869 294.592 877.874 290.857 845 275C802.5 254.5 845 246 845 235C845 226.365 831.201 196.486 823.912 181.826C823.641 181.281 823.214 180.843 822.681 180.549L750.833 141.009C749.732 140.403 748.369 140.548 747.42 141.372Z"
                  fill="url(#paint1_linear_1038_8402)"
                />
                <defs>
                  <linearGradient
                    id="paint0_linear_1038_8402"
                    x1="410"
                    y1="108.28"
                    x2="767.383"
                    y2="108.28"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#E58C93" />
                    <stop offset="1" stopColor="#9ACBEC" />
                  </linearGradient>
                  <linearGradient
                    id="paint1_linear_1038_8402"
                    x1="801.75"
                    y1="140"
                    x2="801.75"
                    y2="356.654"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#9ACBEC" />
                    <stop offset="1" stopColor="#3B86A4" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
          <Image
            src={coral_hair_vr}
            alt="claim certificate"
            quality={100}
            className="absolute -left-[21px] bottom-0 h-[168px] w-[183px] md:left-2.5 md:h-[280px] md:w-[338px]"
          />
        </section>
        {/* Hours spent */}
        <section className="flex h-fit grow flex-col gap-3 rounded-lg bg-[#FDFDFD] px-6 py-4 md:order-5 md:max-lg:max-w-[calc(100%-380px)] lg:max-w-md">
          <h2 className="text-xl font-bold leading-6">Minutes Spent</h2>
          <ChartContainer config={chartConfig} className="min-h-56">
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
                tickFormatter={(value) => value}
              />
              <ChartLegend
                content={<ChartLegendContent />}
                layout="horizontal"
                verticalAlign="top"
                align="left"
                className="ps-5 [&>div>div]:size-3"
              />
              <Bar
                dataKey="study"
                stackId="hour"
                fill="var(--color-study)"
                radius={[0, 0, 8, 8]}
              />
              <Bar
                dataKey="test"
                stackId="hour"
                fill="var(--color-test)"
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ChartContainer>
        </section>
      </div>
    </main>
  );
}

const quizez = () => {
  return (
    <section className="flex h-fit flex-col gap-6 rounded-lg bg-[#FDFDFD] p-5 md:order-4 md:w-fit">
      <h2 className="text-xl font-bold leading-6">User Test Scores</h2>
      <div className="flex flex-col gap-4 ps-1">
        {/* Topic */}
        <div className="flex gap-4">
          <div className="flex size-10 min-w-10 items-center justify-center rounded-full bg-[#FAE6E7]">
            <HeartIcon className="size-5 stroke-[#E58C93]" />
          </div>
          <h3 className="max-w-64 text-wrap font-alexandria text-sm/4 font-semibold">
            Postoperative Care and Complication Management
          </h3>
        </div>
        <ul className="flex flex-col gap-2.5">
          {[1, 2, 3].map(({ }, index) => (
            <li
              key={index}
              className="flex h-18 items-center justify-between rounded-xl bg-sea px-5 font-alexandria font-semibold text-fog"
            >
              <div className="flex items-center gap-4">
                <svg
                  viewBox="0 0 42 42"
                  className="size-[42px] fill-fog"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M24.5 26.25C24.9958 26.25 25.4263 26.068 25.7915 25.704C26.1567 25.34 26.3387 24.9095 26.3375 24.4125C26.3363 23.9155 26.1543 23.4856 25.7915 23.1228C25.4287 22.7599 24.9982 22.5773 24.5 22.575C24.0018 22.5727 23.5719 22.7553 23.2102 23.1228C22.8486 23.4903 22.666 23.9202 22.6625 24.4125C22.659 24.9048 22.8416 25.3353 23.2102 25.704C23.5789 26.0727 24.0088 26.2547 24.5 26.25ZM23.1875 20.65H25.8125C25.8125 19.8042 25.9 19.1847 26.075 18.7915C26.25 18.3983 26.6583 17.8803 27.3 17.2375C28.175 16.3625 28.7583 15.6555 29.05 15.1165C29.3417 14.5775 29.4875 13.9428 29.4875 13.2125C29.4875 11.9 29.0278 10.8284 28.1085 9.99775C27.1892 9.16708 25.9863 8.75117 24.5 8.75C23.3042 8.75 22.2618 9.08542 21.3728 9.75625C20.4838 10.4271 19.8637 11.3167 19.5125 12.425L21.875 13.3875C22.1375 12.6583 22.4951 12.1117 22.9477 11.7477C23.4004 11.3837 23.9178 11.2012 24.5 11.2C25.2 11.2 25.7688 11.3972 26.2063 11.7915C26.6438 12.1858 26.8625 12.7178 26.8625 13.3875C26.8625 13.7958 26.7458 14.1826 26.5125 14.5477C26.2792 14.9129 25.8708 15.372 25.2875 15.925C24.325 16.7708 23.7347 17.4347 23.5165 17.9165C23.2983 18.3983 23.1887 19.3095 23.1875 20.65ZM14 31.5C13.0375 31.5 12.2138 31.1576 11.529 30.4728C10.8442 29.7879 10.5012 28.9637 10.5 28V7C10.5 6.0375 10.843 5.21383 11.529 4.529C12.215 3.84417 13.0387 3.50117 14 3.5H35C35.9625 3.5 36.7868 3.843 37.4728 4.529C38.1588 5.215 38.5012 6.03867 38.5 7V28C38.5 28.9625 38.1576 29.7868 37.4728 30.4728C36.7879 31.1588 35.9637 31.5012 35 31.5H14ZM7 38.5C6.0375 38.5 5.21383 38.1576 4.529 37.4728C3.84417 36.7879 3.50117 35.9637 3.5 35V10.5H7V35H31.5V38.5H7Z" />
                </svg>
                <span className="text-sm">Quiz 1</span>
              </div>
              <span className="text-xl">85</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}