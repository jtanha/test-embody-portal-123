"use server";

import CourseCard from "@/components/courses/CourseCard";
import ChevronIcon from "@/components/icons/ChevronIcon";
import SearchIcon from "@/components/icons/SearchIcon";
import SettingsIcon from "@/components/icons/SettingsIcon";
import { customFetch } from "@/components/providers/customFetch";
import { cn } from "@/lib/utils";

export default async function Page() {
  // Fetch programs data server-side
  let programs = [];
  try {
    const response = await customFetch("/programs/all/v3");
    programs = response.data.programs;
  } catch (error) {
    console.error("Failed to fetch programs:", error);
  }

  return (
    <main className="flex w-full flex-col gap-10 overflow-hidden px-4 py-12 md:px-8 md:py-11 lg:px-24 lg:py-14 xl:px-56 xl:py-16">
      {/* Filter Section */}
      <div className="flex flex-wrap gap-x-3 gap-y-8 px-5 sm:gap-x-16">
        {/* Search Input */}
        <div className="border-gradient-to-t gradient-abyss-sea flex h-12 grow basis-full items-center gap-3 rounded-2xl bg-white px-4 py-3 sm:basis-auto">
          <SearchIcon className="h-6 w-6" />
          <input
            type="text"
            placeholder="Search..."
            className="w-full leading-6 outline-none"
          />
        </div>

        {/* Sort By Dropdown */}
        <div className="flex h-12 basis-1/3 items-center gap-6 text-gray-700">
          <span className="text-sm">Sort by:</span>
          <div className="relative text-left">
            <button
              type="button"
              className="border-gradient-to-t gradient-abyss-sea relative inline-flex w-32 items-center justify-between rounded-2xl px-4 py-3 text-gray-700 shadow-sm focus:outline-none sm:w-50"
              aria-haspopup="listbox"
              aria-expanded="true"
              aria-labelledby="listbox-label"
            >
              Popular
              <ChevronIcon
                className="h-4 w-4 stroke-gray-800"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* Filter Toggle Button */}
        <button
          className={cn(
            "border-gradient-to-t gradient-abyss-sea flex h-12 w-[123px] basis-1/3 justify-center gap-3 rounded-2xl px-6 py-3 focus:outline-none"
          )}
        >
          <SettingsIcon className="h-6 w-6" />
          <span className="font-semibold">Filter</span>
        </button>

        {/* Suggestions and Results */}
        <div className="border-gradient-to-t gradient-sea-sky flex h-12 w-full items-center justify-between rounded-2xl bg-white px-6 py-4">
          <div className="flex items-center gap-3 text-sm">
            <span>Suggestion:</span>
            <span className="text-stone-400">Nothing for now...</span>
            {/* {["Nothing Yet"].map((category) => (
              <button key={category} className="text-sea">
                {category}
              </button>
            ))} */}
          </div>
          <p className="hidden whitespace-nowrap text-sm text-gray-700 sm:inline-block">
            <span className="font-medium text-midnight">{programs?.length}</span> results
          </p>
        </div>
      </div>

      {/* Courses Section */}
      <div className="flex gap-4 px-9 md:px-0 xl:gap-6">
        <div className="h-fit grow grid-cols-[repeat(auto-fill,minmax(312px,1fr))] content-start justify-start md:grid md:gap-14 xl:gap-6">
          {
            programs.map((program, index) => (
              <CourseCard
                key={index}
                program={program.program_info.programName}
                title={program.program_info.programName}
                imageUrl={program.program_info.thumbnail}
                type="Program"
                price={program.program_info.credit}
                category={program.program_info.category}
              />
            ))
          }
          {programs.map((program) =>
            program.activitiesInfo?.map((activity, index) => (
              <CourseCard
                key={index}
                program={program.program_info.programName}
                activity={activity.title}
                title={activity.title}
                imageUrl={activity.thumbnail}
                type="Activity"
                price={activity.credit}
                category={activity.category}
              />
            ))
          )}
        </div>
      </div>
    </main>
  );
}
