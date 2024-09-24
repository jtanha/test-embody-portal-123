"use client";

import { cn } from "@/lib/utils";
import { useState } from "react";

import Image from "next/image";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/Collapsible";
import { DualSlider } from "@/components/DualSlider";
import ArrowIcon from "@/components/icons/ArrowIcon";
import ChevronIcon from "@/components/icons/ChevronIcon";
import {
  BodyIcon,
  BoneIcon,
  BonesIcon,
  BrainIcon,
  CellIcon,
  HeartIcon,
  HexagonCellIcon,
  HotMealIcon,
  ManWithMaskIcon,
  PillIcon,
  StethoscopeIcon,
  WaistIcon,
} from "@/components/icons/HealthIconSet";
import SearchIcon from "@/components/icons/SearchIcon";
import SettingsIcon from "@/components/icons/SettingsIcon";
import StarIcon from "@/components/icons/StartIcon";
import UserIcon from "@/components/icons/UserIcon";
import Link from "next/link";

export default function Page() {
  const [filtering, setFiltering] = useState(false);
  const [dropDown, setDropDown] = useState(false);
  const [sortBy, setSortBy] = useState("Popular");
  const [currentPage, setCurrentPage] = useState("01");
  const toggleFilter = () => setFiltering((isFiltering) => !isFiltering);
  const toggleDropDown = () => setDropDown((isDropped) => !isDropped);
  const [priceFilter, setPriceFilter] = useState({
    range: [0, 500],
    paid: true,
    free: true,
  });

  return (
    <main className="flex flex-col gap-10 px-4 py-12 md:px-8 md:py-11 lg:px-24 lg:py-14 xl:px-56 xl:py-16">
      {/* Filter */}
      <div className="flex flex-wrap justify-between gap-y-6 md:gap-x-19 md:gap-y-6 xl:gap-x-16 xl:gap-y-8">
        {/* Search */}
        <div className="border-gradient-to-t gradient-abyss-sea flex h-12 w-full grow items-center gap-3 rounded-2xl bg-white px-4 py-3 md:w-auto">
          <SearchIcon className="h-6 w-6" />
          <input
            type="text"
            placeholder="Type Something here..."
            className="w-full leading-6 outline-none"
          />
        </div>

        {/* Sort by */}
        <div className="flex h-12 items-center gap-4 text-gray-700 xl:gap-6">
          <span className="text-sm">Sort by:</span>
          <div className="relative text-left">
            <button
              type="button"
              onClick={toggleDropDown}
              className="border-gradient-to-t gradient-abyss-sea relative inline-flex w-28 items-center justify-between rounded-2xl px-4 py-3 text-gray-700 shadow-sm focus:outline-none md:w-50"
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
            "border-gradient-to-t gradient-abyss-sea flex h-12 w-[123px] justify-center gap-3 rounded-2xl px-6 py-3 focus:outline-none",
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
          <p className="text hidden whitespace-nowrap text-left text-sm text-gray-700 md:block">
            <span className="font-medium text-midnight">3,145,684</span> results
            find for “ui/ux design”
          </p>
        </div>
      </div>

      {/* Courses */}
      <div className="flex gap-4 px-9 md:px-0 xl:gap-6">
        <div className="h-fit grow grid-cols-[repeat(auto-fill,minmax(312px,1fr))] content-start justify-start md:grid md:gap-14 xl:gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => (
            <Link
              href={`/courses/${i}`}
              key={i}
              className="flex h-[370px] grow flex-col divide-y divide-gray-200 overflow-hidden rounded-2xl border border-gray-200 bg-white md:h-[388px]"
            >
              <div className="relative grow">
                <Image
                  src="/assets/auth/vr-man.jpg"
                  alt="alt"
                  fill
                  objectFit="contain"
                  className="top-0 w-full"
                />
              </div>
              {/* <div
                className="relative w-full"
                style={{ paddingBottom: "56.25%" }}
              >
                <Image
                  src="/assets/auth/vr-man.jpg"
                  alt="alt"
                  layout="fill" // Fills the parent container while maintaining the aspect ratio
                  objectFit="contain" // Makes sure the image covers the container
                  className="object-cover"
                />
              </div> */}

              <div className="flex flex-col gap-2 px-4.5 py-3.5">
                <div className="flex h-6 w-full items-center justify-between text-center">
                  {/* Tags */}
                  <div className="flex gap-2">
                    <div className="rounded-full bg-sky/30 px-1.5 py-1 text-[0.625rem] font-medium uppercase text-sea">
                      Cardiology
                    </div>

                    <div className="rounded-full bg-sky/30 px-1.5 py-1 text-[0.625rem] font-medium uppercase text-coral">
                      Program
                    </div>
                  </div>
                  <span className="text-lg font-medium text-abyss">$89</span>
                </div>
                <h3 className="text-base/ font-medium">
                  Advanced Cardiac Life Support (ACLS) Certification
                </h3>
              </div>
              <div className="flex justify-between px-4.5 py-3.5">
                <div className="flex gap-1.5">
                  <StarIcon className="h-5 w-5" />
                  <span className="text font-medium">4.2</span>
                </div>
                <div className="flex gap-1.5">
                  <UserIcon className="h-5 w-5" />
                  <p className="text-gray-500">
                    <span className="font-medium text-gray-700">2,711</span>{" "}
                    students
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Filter Side-bar */}
        <aside
          className={cn(
            "flex h-fit min-w-[312px] flex-col gap-6 rounded-2xl bg-white pb-6 shadow-sm",
            !filtering && "hidden"
          )}
        >
          {/* Category */}
          <Collapsible className="flex flex-col divide-y rounded-2xl border border-slate-200 data-[state=open]:pb-4">
            {/* Heading */}
            <CollapsibleTrigger className="group flex items-center justify-between p-5">
              <h3 className="text-lg font-medium uppercase">Category</h3>
              <ChevronIcon className="h-6 w-6 transition-transform group-data-[state=open]:rotate-180" />
            </CollapsibleTrigger>
            {/* Sub-categories */}
            <CollapsibleContent className="flex flex-col divide-y">
              {/* Emergency Medicine */}
              <Collapsible className="flex flex-col gap-4 px-5 pt-3 data-[state=open]:pb-3">
                {/* Heading */}
                <CollapsibleTrigger className="group flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <PillIcon className="group-data-[state=open]:stroke-abyss" />
                    <h4 className="text-sm font-medium">Emergency Medicine</h4>
                  </div>
                  <ChevronIcon className="h-4 w-4 transition-transform group-data-[state=open]:rotate-180 group-data-[state=open]:stroke-abyss" />
                </CollapsibleTrigger>
                <CollapsibleContent className="flex w-full flex-col gap-3">
                  {[
                    { name: "Comprehensive Emergency", count: 574 },
                    { name: "Acute Care", count: 568 },
                    { name: "Pediatric Emergencies", count: 1345 },
                    { name: "Cardiovascular Emergencies", count: 317 },
                    { name: "Respiratory Emergencies", count: 31 },
                    { name: "Advanced Airway", count: 558 },
                    { name: "Sepsis and Septic Shock", count: 37 },
                  ].map(({ name, count }, index) => (
                    <div
                      key={index}
                      className="group flex items-center justify-between"
                    >
                      <label
                        htmlFor={`category-emergency-${index}`}
                        className="flex cursor-pointer gap-3 text-sm/4 text-gray-700"
                      >
                        <input
                          id={`category-emergency-${index}`}
                          type="checkbox"
                          name="category-emergency"
                          className="peer h-4.5 w-4.5 appearance-none border-2 border-[#CED1D9] checked:bg-sea"
                        />
                        <span className="peer-checked:font-medium peer-checked:text-sea">
                          {name}
                        </span>
                      </label>
                      <span
                        className={cn(
                          "text-xs/none text-gray-500",
                          "group-has-[:checked]:font-medium group-has-[:checked]:text-gray-700"
                        )}
                      >
                        {count.toLocaleString()}
                      </span>
                    </div>
                  ))}
                </CollapsibleContent>
              </Collapsible>

              {/* Others */}
              {[
                { icon: ManWithMaskIcon, heading: "Surgery" },
                { icon: BodyIcon, heading: "Mental Health" },
                { icon: HeartIcon, heading: "Cardiology" },
                { icon: BrainIcon, heading: "Neurology" },
                { icon: HexagonCellIcon, heading: "Oncology" },
                { icon: StethoscopeIcon, heading: "Dermatology" },
                { icon: BonesIcon, heading: "Orthopedics" },
                { icon: CellIcon, heading: "Endocrinology" },
                { icon: BoneIcon, heading: "Rheumatology" },
                { icon: WaistIcon, heading: "Gastroenterology" },
                { icon: HotMealIcon, heading: "Pediatrics" },
              ].map(({ icon: Icon, heading }, index) => (
                <Collapsible
                  className="flex flex-col gap-4 px-5 py-3"
                  key={index}
                >
                  {/* Heading */}
                  <CollapsibleTrigger className="group flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Icon className="group-data-[state=open]:stroke-abyss" />
                      <h4 className="text-sm font-medium">{heading}</h4>
                    </div>
                    <ChevronIcon className="h-4 w-4 transition-transform group-data-[state=open]:rotate-180" />
                  </CollapsibleTrigger>
                  {/* Content */}
                  <CollapsibleContent className="hidden h-56 w-full bg-black" />
                </Collapsible>
              ))}
            </CollapsibleContent>
          </Collapsible>

          {/* Type */}
          <Collapsible className="flex flex-col divide-y rounded-2xl border border-slate-200 data-[state=open]:pb-4">
            {/* Heading */}
            <CollapsibleTrigger className="group flex items-center justify-between p-5">
              <h3 className="text-lg font-medium uppercase">Type</h3>
              <ChevronIcon className="h-6 w-6 transition-transform group-data-[state=open]:rotate-180" />
            </CollapsibleTrigger>
            <CollapsibleContent className="flex flex-col divide-y">
              <form className="flex w-full flex-col gap-3 px-5 py-3">
                {[
                  { id: "program", name: "Programs", count: 1345 },
                  { id: "activities", name: "Activities", count: 12736 },
                  { id: "live", name: "Live", count: 1345 },
                ].map(({ id, name, count }, index) => (
                  <div
                    key={index}
                    className="group flex items-center justify-between"
                  >
                    <label
                      htmlFor={`type-${id}`}
                      className="flex cursor-pointer gap-3 text-sm/4 text-gray-700"
                    >
                      <input
                        id={`type-${id}`}
                        type="radio"
                        name="type"
                        className="peer h-4.5 w-4.5 appearance-none border-2 border-[#CED1D9] checked:bg-sea"
                      />
                      <span className="peer-checked:font-medium peer-checked:text-sea">
                        {name}
                      </span>
                    </label>
                    <span
                      className={cn(
                        "text-xs/none text-gray-500",
                        "group-has-[:checked]:font-medium group-has-[:checked]:text-gray-700"
                      )}
                    >
                      {count.toLocaleString()}
                    </span>
                  </div>
                ))}
              </form>
            </CollapsibleContent>
          </Collapsible>

          {/* Modality */}
          <Collapsible className="flex flex-col divide-y rounded-2xl border border-slate-200 data-[state=open]:pb-4">
            {/* Heading */}
            <CollapsibleTrigger className="group flex items-center justify-between p-5">
              <h3 className="text-lg font-medium uppercase">Modality</h3>
              <ChevronIcon className="h-6 w-6 transition-transform group-data-[state=open]:rotate-180" />
            </CollapsibleTrigger>
            <CollapsibleContent className="flex flex-col divide-y">
              <form className="flex w-full flex-col gap-3 px-5 py-3">
                {[
                  { id: "vr", name: "Virtual Reality", count: 1345 },
                  { id: "video", name: "Video", count: 12736 },
                ].map(({ id, name, count }, index) => (
                  <div
                    key={index}
                    className="group flex items-center justify-between"
                  >
                    <label
                      htmlFor={`modality-${id}`}
                      className="flex cursor-pointer gap-3 text-sm/4 text-gray-700"
                    >
                      <input
                        id={`modality-${id}`}
                        type="checkbox"
                        name="modality"
                        className="peer h-4.5 w-4.5 appearance-none border-2 border-[#CED1D9] checked:bg-sea"
                      />
                      <span className="peer-checked:font-medium peer-checked:text-sea">
                        {name}
                      </span>
                    </label>
                    <span
                      className={cn(
                        "text-xs/none text-gray-500",
                        "group-has-[:checked]:font-medium group-has-[:checked]:text-gray-700"
                      )}
                    >
                      {count.toLocaleString()}
                    </span>
                  </div>
                ))}
              </form>
            </CollapsibleContent>
          </Collapsible>

          {/* Rating */}
          <Collapsible className="flex flex-col divide-y rounded-2xl border border-slate-200 data-[state=open]:pb-4">
            {/* Heading */}
            <CollapsibleTrigger className="group flex items-center justify-between p-5">
              <h3 className="text-lg font-medium uppercase">Rating</h3>
              <ChevronIcon className="h-6 w-6 transition-transform group-data-[state=open]:rotate-180" />
            </CollapsibleTrigger>
            <CollapsibleContent className="flex flex-col divide-y">
              <form className="flex w-full flex-col gap-3 px-5 py-3">
                {[
                  { name: "5 Star", count: 1345, id: "5" },
                  { name: "4 Star & Up", count: 1345, id: "4" },
                  { name: "3 Star & Up", count: 1345, id: "3" },
                  { name: "2 Star & Up", count: 1345, id: "2" },
                  { name: "1 Star & Up", count: 1345, id: "1" },
                ].map(({ id, name, count }, index) => (
                  <div
                    key={index}
                    className="group flex items-center justify-between"
                  >
                    <label
                      htmlFor={`rating-${id}`}
                      className="flex cursor-pointer gap-3 text-sm/4 text-gray-700"
                    >
                      <input
                        id={`rating-${id}`}
                        type="radio"
                        name="rating"
                        className="peer h-4.5 w-4.5 appearance-none border-2 border-[#CED1D9] checked:bg-sea"
                      />
                      <StarIcon className="h-4 w-4" />
                      <span className="peer-checked:font-medium peer-checked:text-sea">
                        {name}
                      </span>
                    </label>
                    <span
                      className={cn(
                        "text-xs/none text-gray-500",
                        "group-has-[:checked]:font-medium group-has-[:checked]:text-gray-700"
                      )}
                    >
                      {count.toLocaleString()}
                    </span>
                  </div>
                ))}
              </form>
            </CollapsibleContent>
          </Collapsible>

          {/* Course Level */}
          <Collapsible className="flex flex-col divide-y rounded-2xl border border-slate-200 data-[state=open]:pb-4">
            {/* Heading */}
            <CollapsibleTrigger className="group flex items-center justify-between p-5">
              <h3 className="text-lg font-medium uppercase">Course Level</h3>
              <ChevronIcon
                direction={"bottom"}
                className="h-6 w-6 transition-transform group-data-[state=open]:rotate-180"
              />
            </CollapsibleTrigger>
            <CollapsibleContent className="flex flex-col divide-y">
              <form className="flex w-full flex-col gap-3 px-5 py-3">
                {[
                  { id: "beginner", name: "Beginner", count: 1345 },
                  { id: "intermediate", name: "Intermediate", count: 1345 },
                  { id: "expert", name: "Expert", count: 1345 },
                ].map(({ id, name, count }, index) => (
                  <div
                    key={index}
                    className="group flex items-center justify-between"
                  >
                    <label
                      htmlFor={`level-${id}`}
                      className="flex cursor-pointer gap-3 text-sm/4 text-gray-700"
                    >
                      <input
                        id={`level-${id}`}
                        type="checkbox"
                        name="level"
                        className="peer h-4.5 w-4.5 appearance-none border-2 border-[#CED1D9] checked:bg-sea"
                      />
                      <span className="peer-checked:font-medium peer-checked:text-sea">
                        {name}
                      </span>
                    </label>
                    <span
                      className={cn(
                        "text-xs/none text-gray-500",
                        "group-has-[:checked]:font-medium group-has-[:checked]:text-gray-700"
                      )}
                    >
                      {count.toLocaleString()}
                    </span>
                  </div>
                ))}
              </form>
            </CollapsibleContent>
          </Collapsible>

          {/* Price */}
          <Collapsible className="flex flex-col divide-y rounded-2xl border border-slate-200">
            {/* Heading */}
            <CollapsibleTrigger className="group flex items-center justify-between p-5">
              <h3 className="text-lg font-medium uppercase">Price</h3>
              <ChevronIcon
                direction={"bottom"}
                className="h-6 w-6 transition-transform group-data-[state=open]:rotate-180"
              />
            </CollapsibleTrigger>
            <CollapsibleContent className="flex flex-col gap-6 px-5 data-[state=open]:pb-4 data-[state=open]:pt-6">
              <DualSlider
                defaultValue={[priceFilter.range[0], priceFilter.range[1]]}
                className="mx-1"
                step={1}
                min={0}
                max={500}
                minStepsBetweenThumbs={50}
                onValueChange={(range) =>
                  setPriceFilter((filter) => ({ ...filter, range }))
                }
              />
              <div className="flex gap-2">
                <div className="flex h-12 grow gap-1 border border-black py-3 pe-1 ps-4.5 text-base/6">
                  <span>$</span>
                  <input
                    min={0}
                    max={450}
                    value={priceFilter.range[0]}
                    type="number"
                    placeholder="min"
                    className="w-px grow"
                  />
                </div>
                <div className="flex h-12 grow gap-1 border border-black py-3 pe-1 ps-4.5 text-base/6">
                  <span>$</span>
                  <input
                    min={50}
                    max={500}
                    value={priceFilter.range[1]}
                    type="number"
                    placeholder="max"
                    className="w-px grow"
                  />
                </div>
              </div>
              <form className="flex w-full flex-col gap-3">
                {[
                  { id: "paid", name: "Paid", count: 1345 },
                  { id: "free", name: "Free", count: 1345 },
                ].map(({ id, name, count }, index) => (
                  <div
                    key={index}
                    className="group flex items-center justify-between"
                  >
                    <label
                      htmlFor={`price-${id}`}
                      className="flex cursor-pointer gap-3 text-sm/4 text-gray-700"
                    >
                      <input
                        id={`price-${id}`}
                        type="checkbox"
                        name="price"
                        checked={priceFilter[id as "free" | "paid"]}
                        onClick={(e) =>
                          setPriceFilter((filter) => ({
                            ...filter,
                            [id]: (e.target as HTMLInputElement).checked,
                          }))
                        }
                        className="peer h-4.5 w-4.5 appearance-none border-2 border-[#CED1D9] checked:bg-sea"
                      />
                      <span className="peer-checked:font-medium peer-checked:text-sea">
                        {name}
                      </span>
                    </label>
                    <span
                      className={cn(
                        "text-xs/none text-gray-500",
                        "group-has-[:checked]:font-medium group-has-[:checked]:text-gray-700"
                      )}
                    >
                      {count.toLocaleString()}
                    </span>
                  </div>
                ))}
              </form>
            </CollapsibleContent>
          </Collapsible>

          {/* Instructors */}
          <Collapsible className="flex flex-col divide-y rounded-2xl border border-slate-200 data-[state=open]:pb-4">
            {/* Heading */}
            <CollapsibleTrigger className="group flex items-center justify-between p-5">
              <h3 className="text-lg font-medium uppercase">Instructors</h3>
              <ChevronIcon
                direction="up"
                className="h-6 w-6 transition-transform group-data-[state=open]:rotate-180"
              />
            </CollapsibleTrigger>
            <CollapsibleContent className="flex flex-col divide-y">
              <form className="flex w-full flex-col gap-3 px-5 py-3">
                {[
                  { name: "Dr. Emily Carter", count: 1345 },
                  { name: "Dr. Michael Reynolds", count: 1345 },
                  { name: "Dr. Sarah Johnson", count: 1345 },
                  { name: "Dr. David Patel", count: 1345 },
                  { name: "Dr. Rachel Lee", count: 1345 },
                ].map(({ name, count }, index) => (
                  <div
                    key={index}
                    className="group flex items-center justify-between"
                  >
                    <label
                      htmlFor={`instructor-${index}`}
                      className="flex cursor-pointer gap-3 text-sm/4 text-gray-700"
                    >
                      <input
                        id={`instructor-${index}`}
                        type="checkbox"
                        name="instructor"
                        className="peer h-4.5 w-4.5 appearance-none border-2 border-[#CED1D9] checked:bg-sea"
                      />
                      <span className="peer-checked:font-medium peer-checked:text-sea">
                        {name}
                      </span>
                    </label>
                    <span
                      className={cn(
                        "text-xs/none text-gray-500",
                        "group-has-[:checked]:font-medium group-has-[:checked]:text-gray-700"
                      )}
                    >
                      {count.toLocaleString()}
                    </span>
                  </div>
                ))}
              </form>
            </CollapsibleContent>
          </Collapsible>

          <button className="gradient-abyss-sea w-fit min-w-44 self-center rounded-2xl border border-fog bg-gradient-to-t py-5 text-lg/none font-medium uppercase text-fog drop-shadow-mild">
            Apply
          </button>
        </aside>
      </div>

      {/* Pagination */}
      <div className="flex justify-center gap-4">
        <button className="group flex h-12 w-12 items-center justify-center rounded-full hover:bg-sea/60 active:bg-sea active:text-fog">
          <ArrowIcon
            direction="left"
            className="h-6 w-6 stroke-sea group-hover:stroke-fog"
          />
        </button>

        <div className="flex">
          {["01", "02", "03", "04", "05"].map((page, index) => (
            <button
              key={index}
              onClick={() => setCurrentPage(page)}
              className={cn(
                "flex h-12 w-12 items-center justify-center rounded-full bg-transparent",
                "text-center text-sm font-medium",
                "hover:bg-sea/60 active:bg-sea active:text-fog",
                currentPage == page && "bg-sea text-fog"
              )}
            >
              {page}
            </button>
          ))}
        </div>
        <button className="group flex h-12 w-12 items-center justify-center rounded-full hover:bg-sea/60 active:bg-sea">
          <ArrowIcon className="h-6 w-6 stroke-sea group-hover:stroke-fog" />
        </button>
      </div>
    </main>
  );
}
