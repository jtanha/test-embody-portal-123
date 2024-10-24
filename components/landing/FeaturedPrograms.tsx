"use server";

import { cn } from "@/lib/utils";

import ProgramCard from "@/components/ProgramCard";
import { ProgramModel } from "../models/ProgramModel";
import { customFetch } from "../providers/customFetch";

type FeaturedProgramsProps = React.HTMLAttributes<HTMLElement>;

const TAB_BUTTONS = [
  { name: "Recent", translate: "translate-x-[0%]" },
  { name: "Coming", translate: "translate-x-[100%]" },
  { name: "Expiring", translate: "translate-x-[200%]" },
];

export default async function FeaturedPrograms({
  className,
}: FeaturedProgramsProps) {
  const selected = TAB_BUTTONS[0];

  const response = await customFetch("/programs/all");
  const programs = response.programs as ProgramModel[];

  return (
    <section
      className={cn("px-2 flex w-full flex-col items-center sm:gap-6", className)}
    >
      <h2 className="gradient-abyss-sea hidden bg-gradient-to-t bg-clip-text font-alexandria text-4xl font-bold text-transparent ease-in-out sm:inline-block">
        Featured Programs
      </h2>
      <h2 className="sm:hidden gradient-abyss-sea inline-block bg-gradient-to-t bg-clip-text font-alexandria text-2xl font-bold text-transparent ease-in-out">
        Our Featured Programs
      </h2>
      <div className="flow relative my-2">
        <div
          className={cn(
            "absolute -z-10 mx-0 h-14 w-1/3 sm:rounded-2xl rounded-full bg-sea drop-shadow-mild transition-transform",
            selected.translate
          )}
        />
        {TAB_BUTTONS.map(({ name, ...btn }, index) => (
          <button
            key={index}
            className={cn(
              "h-14 w-1/3 rounded-2xl px-5 text-center sm:text-xl/[150%] font-semibold transition-colors",
              selected.name === name && "text-fog"
            )}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="flex overflow-x-auto sm:h-[1092px] sm:w-full w-[300] grid-flow-col gap-x-1 flex-row justify-center sm:gap-8">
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
