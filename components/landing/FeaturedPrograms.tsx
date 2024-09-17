"use client";

import { cn } from "@/lib/utils";
import React, { useState } from "react";

import ProgramCard from "@/components/ProgramCard";

import brain from "@/public/assets/landing/brain.jpg";
import heart from "@/public/assets/landing/heart.jpg";
import lung from "@/public/assets/landing/lung.jpg";

type FeaturedProgramsProps = React.HTMLAttributes<HTMLElement>;

const TAB_BUTTONS = [
  { name: "Recent", translate: "translate-x-[0%]" },
  { name: "Coming", translate: "translate-x-[100%]" },
  { name: "Expiring", translate: "translate-x-[200%]" },
];

const PROGRAMS = [
  {
    cover: heart,
    title: "Body Organs",
    anatomy: "Heart",
    by: "John Sebastian",
    duration: "10hr 20m",
    activities: 13,
    price: 150.5,
  },
  {
    cover: lung,
    title: "Body Organs",
    anatomy: "Lung",
    by: "John Sebastian",
    duration: "10hr 20m",
    activities: 13,
    price: 150.5,
  },
  {
    cover: brain,
    title: "Body Organs",
    anatomy: "Brain",
    by: "John Sebastian",
    duration: "1hr 20m",
    activities: 13,
    price: 15,
  },
];

export default function FeaturedPrograms({ className }: FeaturedProgramsProps) {
  const [selected, setSelected] = useState(TAB_BUTTONS[0]);

  return (
    <section
      className={cn("flex w-full flex-col items-center gap-6", className)}
    >
      <h2 className="gradient-abyss-sea bg-gradient-to-t bg-clip-text font-alexandria text-4xl font-bold text-transparent ease-in-out">
        Our Featured Programs
      </h2>
      <div className="flow relative mb-2">
        <div
          className={cn(
            "drop-shadow-mild absolute -z-10 h-14 w-1/3 rounded-2xl bg-sea transition-transform",
            selected.translate
          )}
        />
        {TAB_BUTTONS.map(({ name, ...btn }, index) => (
          <button
            key={index}
            onClick={() => setSelected({ name, ...btn })}
            className={cn(
              "h-14 w-1/3 rounded-2xl px-16 text-center text-xl/[150%] font-semibold transition-colors",
              selected.name === name && "text-fog"
            )}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="flex h-[1092px] w-full grid-flow-col flex-row flex-wrap justify-center gap-8">
        {Array(2)
          .fill(PROGRAMS)
          .flat()
          .map((props, i) => (
            <ProgramCard key={i} {...props} />
          ))}
      </div>
    </section>
  );
}
