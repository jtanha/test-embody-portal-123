
import Image from "next/image";

import clock from "@/public/assets/icons/clock.svg";
import video_clip from "@/public/assets/icons/video-clip.svg";
import heartImg from "@/public/assets/auth/heart.png"

type ProgramCardProps = {
  activities: string[],
  program_info: {
    audience: string,
    courseDifficulty: string,
    description: string,
    instructorName: string,
    programName: string,
    price: string,
    requirements: string
  }
};

export default function ProgramCard({
  activities,
  program_info
}: ProgramCardProps) {
  return (
    <div className="group h-fit w-[210px] md:w-[210px] lg:w-[402px]  overflow-hidden rounded-xl">
      <div className="relative h-[150px] md:h-[150px] lg:h-[270px] w-full overflow-auto sm:overflow-hidden">
        <Image src={heartImg} alt={"title"} fill className="object-cover" />
      </div>
      <div className="flex flex-col h-[160px] md:h-[160px] lg:h-[270px] gap-1 md:gap-1 lg:gap-10 p-4 pb-3 lg:pb-6 group-odd:bg-coral group-even:bg-abyss">
        <div className="flex flex-col gap-2 md:gap-2 lg:gap-5">
          <div className="flex flex-col gap-2">
            <p className="text-[12px] md:text-[12px] lg:text-base/[150%] font-semibold text-fog">{program_info.programName}</p>
            <p className=" text-[10px] md:text-[10px] lg:text-base/[150%] font-bold group-odd:text-abyss group-even:text-coral">
              Body Anatomy: <span>{"anatomy"}</span>
            </p>
            <p className="mt-1 text-[8px] md:text-[8px] lg:text-base/[150%] font-light text-fog">
              By <span>{program_info.instructorName}</span>
            </p>
          </div>
          <div className="flex gap-6">
            <div className="flex items-center gap-1">
              <Image alt="duration" src={clock} />
              <p className=" text-[8px] md:text-[8px] lg:text-xs/[150%] font-bold text-fog">{"duration"}</p>
            </div>
            <div className="flex items-center gap-1">
              <Image alt="duration" src={video_clip} />
              <p className="text-[8px] md:text-[8px] lg:text-xs/[150%] font-bold text-fog">
                {activities} {activities?.length > 1 ? "activities" : "activity"}
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between gap-6">
          <p className="ms-4 text-[10px] md:text-[10px] lg:text-2xl/[150%] font-bold text-fog">
            ${program_info.price.toLocaleString()}
          </p>
          <button className="md:h-7 lg:h-11 w-fit rounded-xl px-3 text-[10px] md:text-[10px] lg:text-base/[150%] font-bold text-fog drop-shadow-mild group-odd:bg-abyss group-even:bg-coral">
            Enroll Now !
          </button>
        </div>
      </div>
    </div>
  );
}
