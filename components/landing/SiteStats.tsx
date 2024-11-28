import AnimatedCounter from "@/components/AnimatedCounter";
import { cn } from "@/lib/utils";
import React from "react";



type SiteStatsProps = {
  className: React.HTMLAttributes<HTMLElement>["className"];
  programsCount: number;
  activitiesCount: number;
  learnersCount: number;
};

export default function SiteStats({ className, programsCount, activitiesCount, learnersCount }: SiteStatsProps) {

  const statistics: Record<string, { value: number; suffix: string }> = {
    courses: { value: programsCount, suffix: "Programs" },
    mentors: { value: activitiesCount, suffix: "Activities" },
    students: { value: learnersCount, suffix: "Learners" },
  };

  return (
    <section className={cn("rounded-full bg-abyss lg:px-16 px-40 lg:py-13 py-5", className)}>
      <ul className="flex w-full justify-center">
        {Object.entries(statistics).map(([key, { value, suffix }], index) => (
          <React.Fragment key={key}>
            <li className="flex lg:max-h-fit justify-center">
              <div className="flex items-center lg:gap-3">
                <AnimatedCounter
                  from={0}
                  to={value}
                  className="font-alexandria ml-1 lg:ml-0 lg:text-[64px]/[78px] text-2xl font-bold text-sky"
                />
                <p className="lg:ml-0 xl:w-[141px] sm:w-[41px] ml-1 lg:text-base/[19px] text-[10px] font-medium text-fog">
                  {suffix}
                </p>
              </div>
            </li>
            {index < Object.keys(statistics).length - 1 ? (
              <div className="lg:mx-14 sm:mx-0 lg:h-[88px] border border-sky" />
            ) : null}
          </React.Fragment>
        ))}
      </ul>
    </section>
  );
}
