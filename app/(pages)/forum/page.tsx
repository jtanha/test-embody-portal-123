"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";
import { useState } from "react";

import HDivider from "@/components/HDivider";
import ArrowIcon from "@/components/icons/ArrowIcon";
import SearchIcon from "@/components/icons/SearchIcon";
import avatar from "@/public/assets/avatars/jamal.png";
import Link from "next/link";

function FilterButton({
  id,
  type = "radio",
  name,
  label,
}: {
  name: string;
  id: string;
  label: string;
  type?: "checkbox" | "radio";
}) {
  return (
    <label className="flex items-center gap-2" htmlFor={id}>
      <input
        id={id}
        type={type}
        name={name}
        className="peer h-4 w-4 appearance-none rounded-full border border-[#34364A] checked:border-[#BBD6FD] checked:bg-abyss"
      />
      <span className="text-nowrap text-sm/4 peer-checked:text-abyss">
        {label}
      </span>
    </label>
  );
}

export default function ForumPage() {
  const [currentPage, setCurrentPage] = useState("01");
  return (
    <div className="flex flex-wrap gap-18 px-5 sm:px-10 pb-28 pt-18 xl:flex-nowrap xl:px-40">
      <main className="flex grow basis-full flex-col gap-4">
        {/* Search */}
        <div className="flex gap-2.5 rounded-full border border-sea bg-white px-5 py-2.5">
          <SearchIcon className="h-8 w-8" />
          <input
            type="text"
            className="w-full focus:outline-none"
            placeholder="Find your problem..."
          />
        </div>
        {/* Filter status */}
        <p className="text-sm text-[#7A757D]">
          Filter by: <span className="text-[#34364A]">All discussions</span>
        </p>

        <aside className="flex gap-4 xl:hidden">
          {/* Ask */}
          <div className="basis-1/2">
            <button className="rounded-full  bg-abyss sm:px-10 px-5 py-2.5 font-bold text-white drop-shadow-mild">
              Ask Your Question
            </button>
          </div>
          {/* Filters */}
          <div className="flex justify-center items-center gap-4 basis-1/2 w-fit rounded-xl border border-midnight bg-white sm:p-4">
            <h3 className="font-semibold">Filtered by:</h3>
            <div className="hidden w-fit flex-col gap-6 px-2 xl:flex">
              <form className="hidden flex-col gap-2.5 xl:flex">
                <FilterButton
                  id="allDiscussions"
                  name="filter1"
                  label="All discussions"
                />
                <FilterButton
                  id="myDiscussions"
                  name="filter1"
                  label="My discussions"
                />
                <FilterButton
                  id="myParticipation"
                  name="filter1"
                  label="My participation"
                />
                <FilterButton
                  id="myAnswers"
                  name="filter1"
                  label="My answers"
                />
              </form>
              <HDivider />
              <form className="flex flex-col gap-2.5">
                <FilterButton
                  id="completed"
                  name="filter2"
                  label="Completed discussions"
                />
                <FilterButton
                  id="ongoing"
                  name="filter2"
                  label="Ongoing discussions"
                />
              </form>
              <HDivider />
              <form className="flex flex-col gap-2.5">
                <FilterButton
                  id="oldest"
                  name="filter3"
                  label="Oldest discussions"
                />
                <FilterButton
                  id="newest"
                  name="filter3"
                  label="Newest discussions"
                />
              </form>
              <HDivider />
              <form className="flex flex-col gap-2.5">
                <FilterButton
                  id="noReplies"
                  name="filter4"
                  label="No replies yet"
                  type="checkbox"
                />
              </form>
            </div>
          </div>
        </aside>
        {/* Discussions */}
        <ol className="flex flex-col gap-4">
          {[1, 2, 3].map((_, index) => (
            <li key={index} className="">
              <Link
                href={`/forum/d/${_}`}
                className="border-gradient-to-t gradient-sea-sky flex flex-col gap-6 rounded-xl bg-white px-6 py-4"
              >
                {/* Title */}
                <h2 className="font-alexandria text-2xl/7 font-bold">
                  How Can XR Enhance My Experience in Healthcare Studies?
                </h2>
                {/* Status */}
                <div className="flex justify-between">
                  <div className="flex items-center gap-2.5">
                    <Image
                      src={avatar}
                      alt=""
                      className="h-14 w-14 rounded-full"
                    />
                    <div>
                      <strong className="text-xl/6 font-semibold">
                        Mike Carter
                      </strong>
                      <p className="text-sm/4 text-[#7A757D]">
                        Clinical Research Assistant
                      </p>
                    </div>
                  </div>
                  <span className="text-[#7A757D]">2 days ago</span>
                </div>
                {/* Body */}
                <p className="font-medium leading-5 text-[#7A757D]">
                  A student inquires about the practical benefits of using XR
                  (Extended Reality) and VR (Virtual Reality) in their
                  healthcare studies. They are curious about how these advanced
                  technologies can improve their understanding of complex
                  medical concepts, provide hands-on practice...
                </p>
                {/* Footer */}
                <div className="flex gap-5">
                  <div className="flex items-center gap-2">
                    <svg
                      viewBox="0 0 32 32"
                      className="h-8 w-8 fill-[#34364A]"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M8.00033 18.6665H18.667V15.9998H8.00033V18.6665ZM8.00033 14.6665H24.0003V11.9998H8.00033V14.6665ZM8.00033 10.6665H24.0003V7.99984H8.00033V10.6665ZM2.66699 29.3332V5.33317C2.66699 4.59984 2.92833 3.97184 3.45099 3.44917C3.97277 2.92739 4.60033 2.6665 5.33366 2.6665H26.667C27.4003 2.6665 28.0283 2.92739 28.551 3.44917C29.0728 3.97184 29.3337 4.59984 29.3337 5.33317V21.3332C29.3337 22.0665 29.0728 22.6945 28.551 23.2172C28.0283 23.7389 27.4003 23.9998 26.667 23.9998H8.00033L2.66699 29.3332Z" />
                    </svg>
                    <span className="text-[#34364A]">10 Answers</span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ol>

        <HDivider className="border-[#7A757D]" />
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
      <aside className="hidden flex-col gap-4 xl:flex">
        {/* Ask */}
        <button className="rounded-full bg-abyss px-10 py-2.5 font-bold text-white drop-shadow-mild">
          Ask Your Question
        </button>
        {/* Filters */}
        <div className="flex flex-col gap-4 rounded-xl border border-midnight bg-white p-4">
          <h3 className="font-semibold">Filtered by:</h3>
          <div className="flex flex-col gap-6 px-2">
            <form className="flex flex-col gap-2.5">
              <FilterButton
                id="allDiscussions"
                name="filter1"
                label="All discussions"
              />
              <FilterButton
                id="myDiscussions"
                name="filter1"
                label="My discussions"
              />
              <FilterButton
                id="myParticipation"
                name="filter1"
                label="My participation"
              />
              <FilterButton id="myAnswers" name="filter1" label="My answers" />
            </form>
            <HDivider />
            <form className="flex flex-col gap-2.5">
              <FilterButton
                id="completed"
                name="filter2"
                label="Completed discussions"
              />
              <FilterButton
                id="ongoing"
                name="filter2"
                label="Ongoing discussions"
              />
            </form>
            <HDivider />
            <form className="flex flex-col gap-2.5">
              <FilterButton
                id="oldest"
                name="filter3"
                label="Oldest discussions"
              />
              <FilterButton
                id="newest"
                name="filter3"
                label="Newest discussions"
              />
            </form>
            <HDivider />
            <form className="flex flex-col gap-2.5">
              <FilterButton
                id="noReplies"
                name="filter4"
                label="No replies yet"
                type="checkbox"
              />
            </form>
          </div>
        </div>
      </aside>
    </div>
  );
}
