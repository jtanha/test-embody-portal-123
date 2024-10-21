import { cn } from "@/lib/utils";
import Image from "next/image";

import testimony from "@/public/assets/landing/testimony.svg";

type SiteStatsProps = React.HTMLAttributes<HTMLElement>;

export default function Testimony({ className }: SiteStatsProps) {
  return (
    <section className={cn("flex sm:flex-row flex-col items-center gap-6", className)}>
      <div className="relative h-[400px] w-[200px] sm:w-[301px] lg:w-[35vw]">
        <div className="gradient-abyss-sea absolute bottom-0 left-[10px] md:left-[10] lg:left-[67px] h-[275px] sm:h-[325px] w-[218px] md:w-[251px] lg:w-[318px] rounded-b-[100px] rounded-t-[40px] bg-gradient-to-t px-2 pt-24 sm:pt-32">
          <p className="text-center font-alexandria text-[18px] sm:text-[24px] lg:text-4xl font-bold text-fog">
            What Those Who Join <span className="text-coral">Embody</span>
            <span className="text-sea">.</span>
            <br />
            Say
          </p>
        </div>
        <Image
          src={testimony}
          alt="testimony"
          draggable={false}
          className="absolute bottom-[186px] md:bottom-[210px] lg:bottom-[183.96px] left-[10px] md:left-[8px] lg:left-[47.85px] w-[319px] md:w-[270px] lg:w-[340px]"
        />
        <div className="gradient-sky-coral border-gradient-to-b absolute left-[5px] md:left-[-9px] lg:left-[22px] top-[30px] sm:top-[-25px] h-[180px] sm:h-[207px] w-[245px] md:w-[319px] lg:w-[398px] md:lg-[-7rem] lg:mt-[0rem] rotate-[164.36deg] drop-shadow-[0px_-2px_2px_#D783FF] before:rounded-[100%] before:border" />
      </div>
      <div className="sm:mt-40 w-full mt-16 flex flex-col gap-4 sm:gap-6">
        <div className="flex flex-col gap-4 sm:gap-5">
          <h2 className="text-[18px] sm:text-[24px] lg:text-[32px]/[150%] font-semibold">
            “The material is of high quality”
          </h2>
          <p className="max-w-4xl text-sm sm:text-base/[150%] font-medium">
            I absolutely loved this online course! The instructor was incredibly
            knowledgeable and engaging, and the material was presented in a way
            that was easy to understand. I especially appreciated the
            interactive elements, which allowed me to apply what I was learning
            in real-world scenarios.
          </p>
        </div>
        <div className="w-full rounded border-[0.25px] border-sea" />
        <div className="mt-4 flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <h2 className="text-xl sm:text-2xl/[150%] font-semibold">Annette Walson, MD</h2>
            <p className="text-sm sm:text-base/[150%] font-light">Neuroradiologist</p>
          </div>
          <div className="flex gap-5">
            <button className="flex h-10 w-10 sm:h-13 sm:w-13 items-center justify-center rounded-full bg-abyss drop-shadow-[0px_4px_4px_#00000040]">
              <svg width="24" height="24" className="fill-coral">
                <path d="M12.869 5.50594C12.9504 5.5872 13.0149 5.68371 13.0589 5.78993C13.103 5.89615 13.1256 6.01001 13.1256 6.125C13.1256 6.23999 13.103 6.35385 13.0589 6.46008C13.0149 6.5663 12.9504 6.6628 12.869 6.74406L6.48699 13.125L23.625 13.125C23.857 13.125 24.0796 13.2172 24.2437 13.3813C24.4078 13.5454 24.5 13.7679 24.5 14C24.5 14.2321 24.4078 14.4546 24.2437 14.6187C24.0796 14.7828 23.857 14.875 23.625 14.875H6.48699L12.869 21.2559C13.0332 21.4201 13.1254 21.6428 13.1254 21.875C13.1254 22.1072 13.0332 22.3299 12.869 22.4941C12.7048 22.6582 12.4822 22.7505 12.25 22.7505C12.0178 22.7505 11.7951 22.6582 11.6309 22.4941L3.75589 14.6191C3.67454 14.5378 3.61 14.4413 3.56597 14.3351C3.52193 14.2289 3.49927 14.115 3.49927 14C3.49927 13.885 3.52193 13.7712 3.56597 13.6649C3.61 13.5587 3.67454 13.4622 3.75589 13.3809L11.6309 5.50594C11.7122 5.42458 11.8087 5.36004 11.9149 5.31601C12.0211 5.27198 12.135 5.24931 12.25 5.24931C12.3649 5.24931 12.4788 5.27198 12.585 5.31601C12.6913 5.36004 12.7878 5.42458 12.869 5.50594Z" />
              </svg>
            </button>
            <button className="flex h-10 w-10 sm:h-13 sm:w-13 items-center justify-center rounded-full bg-coral drop-shadow-[0px_4px_4px_#00000040]">
              <svg width="24" height="24" className="rotate-180 fill-abyss">
                <path d="M12.869 5.50594C12.9504 5.5872 13.0149 5.68371 13.0589 5.78993C13.103 5.89615 13.1256 6.01001 13.1256 6.125C13.1256 6.23999 13.103 6.35385 13.0589 6.46008C13.0149 6.5663 12.9504 6.6628 12.869 6.74406L6.48699 13.125L23.625 13.125C23.857 13.125 24.0796 13.2172 24.2437 13.3813C24.4078 13.5454 24.5 13.7679 24.5 14C24.5 14.2321 24.4078 14.4546 24.2437 14.6187C24.0796 14.7828 23.857 14.875 23.625 14.875H6.48699L12.869 21.2559C13.0332 21.4201 13.1254 21.6428 13.1254 21.875C13.1254 22.1072 13.0332 22.3299 12.869 22.4941C12.7048 22.6582 12.4822 22.7505 12.25 22.7505C12.0178 22.7505 11.7951 22.6582 11.6309 22.4941L3.75589 14.6191C3.67454 14.5378 3.61 14.4413 3.56597 14.3351C3.52193 14.2289 3.49927 14.115 3.49927 14C3.49927 13.885 3.52193 13.7712 3.56597 13.6649C3.61 13.5587 3.67454 13.4622 3.75589 13.3809L11.6309 5.50594C11.7122 5.42458 11.8087 5.36004 11.9149 5.31601C12.0211 5.27198 12.135 5.24931 12.25 5.24931C12.3649 5.24931 12.4788 5.27198 12.585 5.31601C12.6913 5.36004 12.7878 5.42458 12.869 5.50594Z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
