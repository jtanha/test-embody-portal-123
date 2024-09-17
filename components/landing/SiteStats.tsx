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
    <section className={cn("rounded-full bg-abyss px-16 py-13", className)}>
      <ul className="flex w-full justify-center">
        {Object.entries(statistics).map(([key, { value, suffix }], index) => (
          <React.Fragment key={key}>
            <li className="flex max-h-fit justify-center">
              <div className="flex items-center gap-3">
                <AnimatedCounter
                  from={0}
                  to={value}
                  className="font-alexandria text-[64px]/[78px] font-bold text-sky"
                />
                <p className="w-[141px] text-base/[19px] font-medium text-fog">
                  {suffix}
                </p>
              </div>
            </li>
            {index < Object.keys(statistics).length - 1 ? (
              <div className="mx-14 h-[88px] border border-sky" />
            ) : null}
          </React.Fragment>
        ))}
      </ul>
    </section>
  );
}
