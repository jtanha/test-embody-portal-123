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
      <h2 className="gradient-abyss-sea bg-gradient-to-t bg-clip-text font-alexandria sm:text-4xl text-xl font-bold text-transparent ease-in-out">
        Our Featured Programs
      </h2>
      <div className="flow relative mb-2">
        <div
          className={cn(
            "drop-shadow-mild absolute -z-10 sm:h-14 h-8 w-1/3 rounded-2xl bg-sea transition-transform",
            selected.translate
          )}
        />
        {TAB_BUTTONS.map(({ name, ...btn }, index) => (
          <button
            key={index}
            className={cn(
              "sm:h-14 h-full w-1/3 rounded-2xl sm:px-16 px-10 text-center sm:text-xl/[150%] text-[12px] font-semibold transition-colors",
              selected.name === name && "text-fog"
            )}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="grid grid-flow-col sm:auto-cols-[80%] cursor-pointer md:pl[3%] lg:pl-[6%] md:grid-flow-row md:grid-cols-3 lg:grid-cols-3 lg:gap-5 gap-1 w-full overflow-x-auto md:overflow-x-visible">
        {Array(3)
          .fill(programs)
          .flat()
          .map((props, i) => (
            <ProgramCard key={i} {...props} />
          ))}
      </div>

    </section>
  );
}
