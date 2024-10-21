import AnimatedCounter from "@/components/AnimatedCounter";
import { cn } from "@/lib/utils";
import React from "react";

const statistics: Record<string, { value: number; suffix: string }> = {
  courses: { value: 100, suffix: "Programs" },
  mentors: { value: 144, suffix: "Faculty Members" },
  students: { value: 5_910, suffix: "Learners" },
};

type SiteStatsProps = React.HTMLAttributes<HTMLElement>;

export default function SiteStats({ className }: SiteStatsProps) {
  return (
    <section
      className={cn(
        "rounded-full bg-abyss sm:px-12 px-2 lg:py-8 md:4 py-3", 
        "flex flex-col items-center",
        className
      )}
    >
      <ul className="flex w-full justify-center items-center gap-4 sm:gap-6">
        {Object.entries(statistics).map(([key, { value, suffix }], index) => (
          <React.Fragment key={key}>
            <li className="flex items-center justify-center">
              <div className="flex items-center sm:gap-2 gap-1">
                <AnimatedCounter
                  from={0}
                  to={value}
                  className="font-alexandria lg:text-[64px]/[78px] md:text-[20px] text-[16px] font-bold text-sky"
                />
                <p className="sm:w-[110px] w-full lg:text-base md:text-[10px] text-[8px] font-medium text-fog text-center"> {/* Adjusted width */}
                  {suffix}
                </p>
              </div>
            </li>
            {index < Object.keys(statistics).length - 1 ? (
              <div className="lg:mx-8 md:mx-4 mx-2 sm:h-[88px] h-[44px] border border-sky" /> 
            ) : null}
          </React.Fragment>
        ))}
      </ul>
    </section>
  );
}
