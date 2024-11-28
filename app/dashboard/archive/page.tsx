"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import { ChartConfig } from "@/components/Chart";
import CourseCard from "@/components/CourseCard";
import ProgressBar from "@/components/ProgressBar";

import { ActivityResultModel } from "@/components/models/ActivityResultModel";
import { Enrollments } from "@/components/models/ProgramModel";
import { customFetch } from "@/components/providers/customFetch";
import neon_xray from "@/public/assets/auth/neon-xray.jpg";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";

export default function DashboardPage() {
  const session = useSession();
  const [courses, setCourses] = useState<Enrollments[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getCourses = async () => {
      const coursesData = await customFetch("/user/finished-enrollments", {
        userId: session.data?.user.uid,
      });
      
      setCourses(coursesData.enrollments);
      setLoading(false);
    };
    getCourses();
  }, [session]);

  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <div className="w-32">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
            <circle
              fill="#21527C"
              stroke="#21527C"
              stroke-width="15"
              r="15"
              cx="40"
              cy="65"
            >
              <animate
                attributeName="cy"
                calcMode="spline"
                dur="1"
                values="65;135;65;"
                keySplines=".5 0 .5 1;.5 0 .5 1"
                repeatCount="indefinite"
                begin="-.4"
              ></animate>
            </circle>
            <circle
              fill="#21527C"
              stroke="#21527C"
              stroke-width="15"
              r="15"
              cx="100"
              cy="65"
            >
              <animate
                attributeName="cy"
                calcMode="spline"
                dur="1"
                values="65;135;65;"
                keySplines=".5 0 .5 1;.5 0 .5 1"
                repeatCount="indefinite"
                begin="-.2"
              ></animate>
            </circle>
            <circle
              fill="#21527C"
              stroke="#21527C"
              stroke-width="15"
              r="15"
              cx="160"
              cy="65"
            >
              <animate
                attributeName="cy"
                calcMode="spline"
                dur="1"
                values="65;135;65;"
                keySplines=".5 0 .5 1;.5 0 .5 1"
                repeatCount="indefinite"
                begin="0"
              ></animate>
            </circle>
          </svg>
        </div>
      </div>
    );
  }

  return (
    <main className="flex h-dvh w-full flex-col gap-6 p-10">
      <div className="flex flex-col items-start justify-between">
        <h2 className="text-[2rem] font-bold">Archive</h2>
        <ul className="flex flex-wrap gap-4 px-1 py-3">
          {courses?.map((k, index) => (
            <CourseCard
              as="li"
              key={index}
              className="w-72 shadow-md"
              link={
                k.activity != undefined
                  ? `/dashboard/results/course/activity~~${k.activity}`
                  : `/dashboard/results/course/program~~${k.program}`
              }
            >
              <CourseCard.Cover cover={k.activity != undefined ? k.activityInfo.thumbnail : k.programInfo.thumbnail} alt="xray" />
              <div className="inline-flex gap-2.5">
                <CourseCard.Tag>
                  {k.activity != undefined ? "ACTIVITY" : "PROGRAM"}
                </CourseCard.Tag>
              </div>
              <CourseCard.Title className="text-sm">
                {k.activity != undefined
                  ? k.activity + " from " + k.program
                  : k.program + " - Full Program"}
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
      </div>
    </main>
    // <Carousel asChild>
    //   <main className="flex h-dvh w-full flex-col gap-6 p-10">
    //     {/* Header */}
    //     <div className="flex justify-between">
    //       <h2 className="text-[2rem] font-bold">Archive</h2>
    //       <div className="flex items-center gap-16">
    //         <div className="flex h-[38px] items-center gap-2 rounded-xl border border-[#E7E7E7] bg-white p-2">
    //           <SearchIcon className="h-6 w-6 stroke-[#7E7E7E]" />
    //           <input
    //             type="text"
    //             placeholder="Search"
    //             className="w-full text-base placeholder:text-[#8C94A3] focus:outline-none"
    //           />
    //         </div>
    //         <div className="flex gap-3">
    //           <CarouselNext />
    //           <CarouselPrevious />
    //           <button className="flex h-6 w-6 items-center justify-center rounded-full border border-[#9E9E9E]">
    //             <ArrowLeft2 size={12} />
    //           </button>
    //           <button className="flex h-6 w-6 items-center justify-center rounded-full border border-[#9E9E9E]">
    //             <ArrowRight2 size={12} />
    //           </button>
    //         </div>
    //       </div>
    //     </div>
    //     {/* Content */}
    //     <CarouselContent>
    //       {Array.from({ length: 5 }).map((_, index) => (
    //         <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/5">
    //           <div className="p-1">
    //             <div>
    //               <div className="flex aspect-square items-center justify-center p-6">
    //                 <span className="text-3xl font-semibold">{index + 1}</span>
    //               </div>
    //             </div>
    //           </div>
    //         </CarouselItem>
    //       ))}
    //     </CarouselContent>
    //     <ul className="bas grid grid-cols-[repeat(auto-fill,minmax(264px,1fr))] gap-4">
    //     {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((k, index) => (
    //       <CourseCard key={index} as="li" className="">
    //         <CourseCard.Cover cover={neon_xray} alt="xray" />
    //         <div className="inline-flex gap-2.5">
    //           <CourseCard.Tag>Activity</CourseCard.Tag>
    //         </div>
    //         <CourseCard.Title className="text-sm">
    //           Beginner&#39;s Guide to becoming a professional frontend developer
    //         </CourseCard.Title>
    //         <ProgressBar progress={30} />
    //         <CourseCard.Footer
    //           avatar={neon_xray}
    //           title="Dr.Emily Rodriguez"
    //           description="Clinical Professor"
    //         />
    //       </CourseCard>
    //     ))}
    //   </ul>
    //   </main>
    // </Carousel>
  );
}
