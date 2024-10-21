"use client";

import SearchIcon from "@/components/icons/SearchIcon";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";
import archve from "@/public/assets/pictures/archive/archive.png"

function CarouselSize() {
  return (
    <Carousel
      opts={{
        align: "start",
      }}
      className="w-full max-w-sm"
    >
      <CarouselContent>
        {Array.from({ length: 5 }).map((_, index) => (
          <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
            <div className="p-1">
              <div>
                <div className="flex aspect-square items-center justify-center p-6">
                  <span className="text-3xl font-semibold">{index + 1}</span>
                </div>
              </div>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}

export default function DashboardPage() {
  return (
    <main className="flex h-dvh w-full flex-col gap-6 p-10">
      <div className="flex flex-col items-start justify-between">
        <h2 className="text-[2rem] font-bold">Archive</h2>
        <Image alt="" src={archve} className="w-full h-full object-cover" />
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
