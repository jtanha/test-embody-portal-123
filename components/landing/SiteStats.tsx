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
    <section className={cn("rounded-full bg-abyss sm:px-16 sm:py-13 py-5", className)}>
      <ul className="flex w-full justify-center">
        {Object.entries(statistics).map(([key, { value, suffix }], index) => (
          <React.Fragment key={key}>
            <li className="flex sm:max-h-fit justify-center">
              <div className="flex items-center sm:gap-3">
                <AnimatedCounter
                  from={0}
                  to={value}
                  className="font-alexandria ml-1 sm:ml-0 sm:text-[64px]/[78px] text-2xl font-bold text-sky"
                />
                <p className="sm:ml-0 sm:w-[141px] ml-1 sm:text-base/[19px] text-[10px] font-medium text-fog">
                  {suffix}
                </p>
              </div>
            </li>
            {index < Object.keys(statistics).length - 1 ? (
              <div className="sm:mx-14 sm:h-[88px] border border-sky" />
            ) : null}
          </React.Fragment>
        ))}
      </ul>
    </section>
  );
}
