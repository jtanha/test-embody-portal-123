"use client";

import CourseCard from "@/components/courses/CourseCard";
import { ProgramModel } from "@/components/models/ProgramModel";
import { customFetch } from "@/components/providers/customFetch";

import { cn } from "@/lib/utils";

import ChevronIcon from "@/components/icons/ChevronIcon";
import SearchIcon from "@/components/icons/SearchIcon";
import SettingsIcon from "@/components/icons/SettingsIcon";
import { useState, useEffect } from "react";

export default function Page() {
  const [filtering, setFiltering] = useState(false);
  const [dropDown, setDropDown] = useState(false);
  const [sortBy, setSortBy] = useState("Popular");
  const [currentPage, setCurrentPage] = useState("01");
  const toggleFilter = () => setFiltering((isFiltering) => !isFiltering);
  const toggleDropDown = () => setDropDown((isDropped) => !isDropped);
  const [programs, setPrograms] = useState<ProgramModel[]>([]);
  const [priceFilter, setPriceFilter] = useState({
    range: [0, 500],
    paid: true,
    free: true,
  });
  let test = 0;

  // const response = await customFetch("/programs/all");
  // const programs = response.programs as ProgramModel[];

  useEffect(() => {
    const fetchPrograms = async () => {
      try {
        const response = await customFetch("/programs/all");
        setPrograms(response.programs as ProgramModel[]);
      } catch (error) {
        console.error("Failed to fetch programs:", error);
      }
    };

    fetchPrograms();
  }, []); // Runs only once after the component mounts

  return (
    <main className="flex flex-col w-full gap-10 overflow-hidden px-4 py-12 md:px-8 md:py-11 lg:px-24 lg:py-14 xl:px-56 xl:py-16">
      {/* Filter */}
      <div className="flex flex-wrap sm:gap-x-16 gap-x-3 gap-y-8 px-5">
        {/* Search */}
        <div className="border-gradient-to-t gradient-abyss-sea flex h-12 grow basis-full sm:basis-auto items-center gap-3 rounded-2xl bg-white px-4 py-3">
          <SearchIcon className="h-6 w-6" />
          <input
            type="text"
            placeholder="Type Something here..."
            className="w-full leading-6 outline-none"
          />
        </div>

        {/* Sort by */}
        <div className="flex h-12 basis-1/3 items-center gap-6 text-gray-700">
          <span className="text-sm">Sort by:</span>
          <div className="relative text-left">
            <button
              type="button"
              onClick={toggleDropDown}
              className="border-gradient-to-t gradient-abyss-sea relative inline-flex sm:w-50 w-32 items-center justify-between rounded-2xl px-4 py-3 text-gray-700 shadow-sm focus:outline-none"
              aria-haspopup="listbox"
              aria-expanded="true"
              aria-labelledby="listbox-label"
            >
              {sortBy}
              <ChevronIcon
                aria-hidden="true"
                className="h-4 w-4 stroke-gray-800"
              />
            </button>
            {dropDown && (
              <ul
                className="divide-y-1 absolute z-10 mt-1 max-h-56 w-full overflow-auto rounded-2xl bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm"
                tabIndex={-1}
                role="listbox"
                aria-labelledby="listbox-label"
                aria-activedescendant="listbox-option-3"
              >
                {Object.entries({
                  popularity: "Popular",
                  newest: "Newest",
                  oldest: "Oldest",
                  highestPrice: "Highest price",
                  lowestPrice: "Lowest price",
                }).map(([key, by]) => (
                  <li
                    key={key}
                    className={cn(
                      "relative cursor-default select-none px-4 py-2",
                      "hover:bg-sea/60 active:bg-sea active:text-fog",
                      sortBy === by && "bg-sea text-fog hover:bg-sea"
                    )}
                    id={`option-${key}`}
                    role="option"
                    onClick={() => {
                      setSortBy(by);
                      toggleDropDown();
                    }}
                    aria-selected={sortBy === by}
                  >
                    <div className="flex items-center">
                      <span
                        className={cn(
                          "block truncate font-normal",
                          sortBy === by && "font-semibold"
                        )}
                      >
                        {by}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Filter Toggle */}
        <button
          className={cn(
            "border-gradient-to-t gradient-abyss-sea flex h-12 w-[123px] basis-1/3 justify-center gap-3 rounded-2xl px-6 py-3 focus:outline-none",
            filtering && "bg-sea"
          )}
          onClick={toggleFilter}
        >
          <SettingsIcon className={cn("h-6 w-6", filtering && "stroke-fog")} />
          <span className={cn("font-semibold", filtering && "text-fog")}>
            Filter
          </span>
        </button>

        {/* Suggestions & Results */}
        <div className="border-gradient-to-t gradient-sea-sky flex h-12 w-full items-center justify-between rounded-2xl bg-white px-6 py-4">
          <div className="flex items-center gap-3 text-sm">
            <span>Suggestion:</span>
            {["Brain", "Kidney", "Heart", "Lungs", "Liver"].map(
              (category, index) => (
                <button key={index} className="text-sea">
                  {category}
                </button>
              )
            )}
          </div>
          <p className="text whitespace-nowrap text-left text-sm text-gray-700 sm:inline-block hidden">
            <span className="font-medium text-midnight ">3,145,684</span> results
            find for “ui/ux design”
          </p>
        </div>
      </div>
      {/* Courses */}
      <div className="flex gap-4 px-9 md:px-0 xl:gap-6">
        <div className="h-fit grow grid-cols-[repeat(auto-fill,minmax(312px,1fr))] content-start justify-start md:grid md:gap-14 xl:gap-6">
          {programs.map((program) =>
            program.activities?.map((activity) => (
              <CourseCard
                program={program.program_info.programName}
                activity={activity}
                key={test++}
                title={activity}
                imageUrl={
                  "https://firebasestorage.googleapis.com/v0/b/embodyxr-7d310.appspot.com/o/Frame%20125938.png?alt=media&token=1137243a-01b3-4f6f-b111-046b0269ea95"
                }
                studentCount={Math.floor(Math.random() * 1000)}
                avrageScore={Math.floor(Math.random() * 5).toString()}
                type={"Activity"}
                price={program.program_info.price}
              />
            ))
          )}
          {/* {programs.map((program) => (
            <CourseCard 
            key={test++} 
            title={program.program_info.programName + " - Full course"} 
            program={program.program_info.programName} 
            imageUrl={"/assets/auth/vr-man.jpg"} 
            studentCount={Math.floor(Math.random() * 1000)} 
            avrageScore={Math.floor(Math.random() * 5).toString()} 
            type={"Program"} 
            price={program.program_info.price} />

          ))} */}
        </div>
      </div>
    </main>
  );
}
