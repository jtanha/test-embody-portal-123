"use server";

import { cn } from "@/lib/utils";

import ProgramCard from "@/components/ProgramCard";
import { customFetch } from "../providers/customFetch";
import { ProgramModel } from "../models/ProgramModel";

type FeaturedProgramsProps = React.HTMLAttributes<HTMLElement>;

const TAB_BUTTONS = [
  { name: "Recent", translate: "translate-x-[0%]" },
  { name: "Coming", translate: "translate-x-[100%]" },
  { name: "Expiring", translate: "translate-x-[200%]" },
];

export default async function FeaturedPrograms
  ({ className }: FeaturedProgramsProps) {


  const selected = TAB_BUTTONS[0];

  const response = await customFetch("/programs/all")
  const programs = response.programs as ProgramModel[]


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
        {Array(1)
          .fill(programs)
          .flat()
          .map((props, i) => (
            <ProgramCard key={i} {...props} />
          ))}
      </div>
    </section>
  );
}
