import { StaticImport } from "next/dist/shared/lib/get-img-props";
import Image from "next/image";

import clock from "@/public/assets/icons/clock.svg";
import video_clip from "@/public/assets/icons/video-clip.svg";
import Link from "next/link";
import { ProgramInfoModel } from "./models/ProgramModel";

type ProgramCardProps = {
  activities: string[],
  program_info: ProgramInfoModel
};

export default function ProgramCard({
  activities,
  program_info
}: ProgramCardProps) {
  return (
    <Link href={"/courses/" + program_info?.programName} className="group h-max rounded-xl overflow-hidden w-fit max-w-[300px]">
      <div className="relative sm:h-[270px] h-[110px] w-[300px] overflow-hidden">
        <Image src={program_info?.thumbnail} alt={"title"} fill className="object-cover" />
      </div>
      <div className="flex flex-col justify-between sm:gap-10 p-4 pb-6 group-odd:bg-coral group-even:bg-abyss h-[280px]">
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <p className="text-base/[150%] font-semibold text-fog text-wrap max-w-[300px]">{program_info?.programName}</p>
            <p className="text-base/[150%] font-bold group-odd:text-abyss group-even:text-coral">
              Category: <span>{program_info?.category}</span>
            </p>
            <p className="mt-1 text-base/[150%] font-light text-fog">
              By <span>{program_info?.facultyName}</span>
            </p>
          </div>
          <div className="flex gap-6">
            <div className="flex items-center gap-1">
              <Image alt="duration" src={clock} />
              <p className="text-xs/[150%] font-bold text-fog">{program_info?.duration} Minutes</p>
            </div>
            <div className="flex items-center gap-1">
              <Image alt="duration" src={video_clip} />
              <p className="text-xs/[150%] font-bold text-fog">
              {activities?.length} {activities?.length > 1 ? "activities" : "activity"}
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between gap-6">
          <p className="ms-4 text-2xl/[150%] font-bold text-fog">
            {program_info?.credit?.toLocaleString()} Credits
          </p>
          <button className="h-11 w-fit rounded-xl px-3 text-base/[150%] font-bold text-fog drop-shadow-mild group-odd:bg-abyss group-even:bg-coral">
            Enroll Now !
          </button>
        </div>
      </div>
    </Link>
  );
}
