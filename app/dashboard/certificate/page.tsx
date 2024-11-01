"use client";

import CourseCard from "@/components/CourseCard";
import ArrowIcon from "@/components/icons/ArrowIcon";
import SearchIcon from "@/components/icons/SearchIcon";
import { CertificateModel } from "@/components/models/CertificateModel";
import ProgressBar from "@/components/ProgressBar";
import { customFetch } from "@/components/providers/customFetch";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import neon_xray from "@/public/assets/auth/neon-xray.jpg";
import { ArrowLeft2, ArrowRight2 } from "iconsax-react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";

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

  const [videoActivityCertificates, setVideoActivityCertificates] = useState<CertificateModel[] | null>(null);
  const [activityCertificates, setActivityCertificates] = useState<CertificateModel[] | null>(null);

  const [userId, setUserId] = useState(null);

  // Get the session
  const session = useSession();

  useEffect(() => {
    const getCertificates = async () => {
      const fetchResult = await customFetch("/certificates/user", { userId: userId })
      console.log(fetchResult);

      const activityCertificates = fetchResult.activity_certificates as CertificateModel[];
      const videoActivityCertificates = fetchResult.video_activity_certificates as CertificateModel[];
      setVideoActivityCertificates(videoActivityCertificates);
      setActivityCertificates(activityCertificates);
    }
    userId !== null && getCertificates();
  }, [userId])

  useEffect(() => {
    if (session != null) {
      setUserId(session.data?.user.uid as string)
    }
  }, [session]);




  return (
    <main className="flex h-dvh w-full flex-col gap-6 p-10">
      {/* Header */}
      <div className="flex flex-wrap sm:flex-nowrap justify-between">
        <h2 className="text-[2rem] font-bold">Download Certificate ! ✨</h2>
        <div className="flex items-center gap-16">
          <div className="flex h-[38px] items-center gap-2 rounded-xl border border-[#E7E7E7] bg-white p-2">
            <SearchIcon className="h-6 w-6 stroke-[#7E7E7E]" />
            <input
              type="text"
              placeholder="Search"
              className="w-full text-base placeholder:text-[#8C94A3] focus:outline-none"
            />
          </div>
          <div className="flex gap-3">
            {/* <CarouselNext />
              <CarouselPrevious /> */}
            <button className="flex h-6 w-6 items-center justify-center rounded-full border border-[#9E9E9E]">
              <ArrowLeft2 size={12} />
            </button>
            <button className="flex h-6 w-6 items-center justify-center rounded-full border border-[#9E9E9E]">
              <ArrowRight2 size={12} />
            </button>
          </div>
        </div>
      </div>
      {/* Content */}
      {/* <CarouselContent>
          {Array.from({ length: 5 }).map((_, index) => (
            <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/5">
              <div className="p-1">
                <div>
                  <div className="flex aspect-square items-center justify-center p-6">
                    <span className="text-3xl font-semibold">{index + 1}</span>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent> */}
      <ul className="bas grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-4">
        {activityCertificates && activityCertificates.slice(0, 10).map((k, index) => (
          <div key={index} className="bg-white p-4 rounded-xl shadow-xl space-y-2 border-2 border-pink-300">

            <p className="">{k.activity_name != "All" ? k.activity_name : k.program_name}</p>
            <p className="text-xs text-stone-600">ID: {k.certificate_number}</p>
            <hr />
            <div className="flex justify-between items-center">
              <p className="text-sm"><b>Type:</b> {k.activity_name != "All" ? "Activity" : "Program"}</p>
              <button className="flex px-4 max-h-8 items-center gap-3 rounded-lg bg-abyss text-fog drop-shadow-mild md:h-12">
                <Link className="flex items-center w-full" href={"/dashboard/certificate/" + "activity" + "~~" + k.certificate_number}>
                  <span className="text-nowrap text-sm font-semibold">
                    View
                  </span>
                </Link>
              </button>
            </div>

          </div>
        ))}
      </ul>
    </main>
  );
}
