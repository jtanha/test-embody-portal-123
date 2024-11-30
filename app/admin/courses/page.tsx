"use server";

import ChevronIcon from "@/components/icons/ChevronIcon";
import SearchIcon from "@/components/icons/SearchIcon";
import Loading from "@/components/Loading/Loading";
import { ProgramModel } from "@/components/models/ProgramModel";
import { customFetch } from "@/components/providers/customFetch";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@radix-ui/react-dropdown-menu";
<<<<<<< HEAD
import { useEffect, useState } from "react";
=======
>>>>>>> parent of 7403adc (editing on admin dashbaord)

export default function QuizResultsPage() {
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await customFetch("/programs/all");
        if (response && response.programs) {
          setPrograms(response.programs);
        } else {
          throw new Error("Unexpected response structure");
        }
      } catch (error) {
        console.error("Error fetching programs:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) {
    return (
      <Loading />
    );
  }

  const activitiesCount = programs.reduce(
    (sum, program) =>
      sum + (program.activities == undefined ? 0 : program.activities.length),
    0
  );

  return (
    <main className="flex max-h-dvh w-full flex-col gap-6 overflow-scroll px-4 pb-8 pt-6 md:p-8 lg:p-10">
      <AdminCoursesOveralSection
        programs={programs}
        activitiesCount={activitiesCount}
      />
      <AdminCoursesTableSection
        programs={programs}
        activitiesCount={activitiesCount}
      />
    </main>
  );
}

type Props = { programs: ProgramModel[]; activitiesCount: number };

function AdminCoursesTableSection({ programs }: Props) {
  const [currentPage, setCurrentPage] = useState(1);
  const [entriesPerPage] = useState(8);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("Newest");

  const filteredPrograms = programs?.filter((program) =>
    program.program_info.programName
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );

  const totalEntries = filteredPrograms.length;
  const totalPages = Math.ceil(totalEntries / entriesPerPage);

  const handlePageChange = (page: number) => {
    if (page > 0 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const indexOfLastEntry = currentPage * entriesPerPage;
  const indexOfFirstEntry = indexOfLastEntry - entriesPerPage;
  let currentEntries = filteredPrograms.slice(
    indexOfFirstEntry,
    indexOfLastEntry
  );

  return (
    <section className="flex w-full flex-col gap-11 rounded-3xl bg-white px-11 py-12 shadow-sm">
      <div className="flex flex-wrap items-center justify-between sm:flex-nowrap">
        <h1 className="font-alexandria text-2xl font-bold text-abyss">
          All Courses
        </h1>
        <div className="flex flex-wrap items-center gap-y-3 sm:flex-nowrap sm:gap-16 sm:gap-y-0">
          <div className="flex h-[38px] items-center gap-2 rounded-xl border border-[#E7E7E7] bg-fog p-2">
            <SearchIcon className="h-6 w-6 stroke-[#7E7E7E]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search"
              className="w-full bg-transparent text-base placeholder:text-[#8C94A3] focus:outline-none"
            />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger className="flex gap-4 rounded-lg bg-fog px-4 py-2.5">
              <p className="text-[#7E7E7E]">
                Sort by :{" "}
                <span className="font-semibold text-midnight">Newest</span>
              </p>
              <ChevronIcon className="h-6 w-6 transition-transform group-data-[state=open]:rotate-180" />
            </DropdownMenuTrigger>

            <DropdownMenuContent className="font-midnight mt-2 w-36 rounded-lg border bg-white shadow-md">
              <DropdownMenuItem
                className="px-3 py-2"
                onSelect={() => {
                  if (sortBy == "Newest") {
                  } else {
                    setSortBy("Newest");
                    currentEntries = currentEntries.reverse();
                  }
                }}
              >
                Newest
              </DropdownMenuItem>
              <DropdownMenuItem
                className="px-3 py-2"
                onSelect={() => {
                  if (sortBy !== "Oldest") {
                    setSortBy("Oldest");
                    currentEntries = currentEntries.reverse();
                  }
                }}
              >
                Oldest
              </DropdownMenuItem>
              <DropdownMenuSeparator className="h-px bg-[#E9ECEF]" />
              {/* <DropdownMenuItem className="px-3 py-2">Program</DropdownMenuItem>
              <DropdownMenuItem className="px-3 py-2">
                Activity
              </DropdownMenuItem> */}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      <div className="overflow-x-scroll">
        <table className="w-full divide-y-2">
          <thead>
            <tr className="[&>th]:font-semibold [&>th]:text-[#757575]">
              <th>Course Name</th>
              <th>Course Audience</th>
              <th>Course Level</th>
              <th>Course Price</th>
              <th>Attendees</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody className="divide-y-2">
            {currentEntries.map((row, Y) => (
              <tr key={Y} className="h-20 text-center">
                <td>{row.program_info.programName}</td>
                <td>{row.program_info.audiance}</td>
                <td>{row.program_info.courseDifficulty}</td>
                <td>{row.program_info.price}</td>
                <td>{Math.floor(Math.random() * 1000)}</td>
                <td className="flex justify-center">
                  <div
                    data-active={Math.floor(Math.random() * 2) == 1}
                    className="my-6 w-fit rounded-lg border border-[#F14747] bg-[#F14747]/30 px-3 py-1 data-[active=true]:border-[#2FD74A] data-[active=true]:bg-[#2FD74A]/30"
                  >
                    {Math.floor(Math.random() * 2) == 1 ? "Active" : "Expired"}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-[#B5B7C0]">
          Showing data {indexOfFirstEntry + 1} to{" "}
          {Math.min(indexOfLastEntry, totalEntries)} of {totalEntries} entries
        </p>

        {/* Pagination */}
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="group flex size-6 items-center justify-center rounded-md hover:bg-sea/60 active:bg-sea active:text-fog"
          >
            <span className="font-poppins text-sm text-black">&lt;</span>
          </button>

          <div className="flex gap-3">
            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (page) => (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className={cn(
                    "flex size-6 items-center justify-center rounded-md bg-transparent",
                    "text-center text-sm font-medium",
                    "hover:bg-sea/60 active:bg-sea active:text-fog",
                    currentPage === page && "bg-sea text-fog"
                  )}
                >
                  {page}
                </button>
              )
            )}
          </div>
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="group flex size-6 items-center justify-center rounded-md hover:bg-sea/60 active:bg-sea"
          >
            <span className="font-poppins text-sm text-black">&gt;&gt;</span>
          </button>
        </div>
      </div>
    </section>
  );
}

function AdminCoursesOveralSection({ programs, activitiesCount }: Props) {
  return (
    <section className="self-center rounded-3xl bg-white px-12 py-8 shadow-md">
      <div className="flex flex-wrap gap-y-5 sm:flex-nowrap sm:gap-12">
        <div className="flex gap-5">
          <svg
            width="84"
            height="84"
            viewBox="0 0 84 84"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              cx="42"
              cy="42"
              r="42"
              fill="url(#paint0_linear_480_6236)"
            />
            <path
              d="M32.3997 24.5C30.1177 24.7257 28.5812 25.2332 27.4332 26.383C25.377 28.4428 25.377 31.759 25.377 38.3933V45.4282C25.377 52.0607 25.377 55.3787 27.4332 57.4402C29.4895 59.5017 32.8005 59.5 39.4207 59.5H42.933C49.5532 59.5 52.8642 59.5 54.9205 57.4402C56.7877 55.5677 56.961 52.6855 56.9767 47.2098"
              stroke="#E58C93"
              strokeWidth="2.625"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M39.4205 33.2499L41.1757 39.3749C42.1557 41.3174 43.386 41.8249 46.4432 41.9999C48.874 41.9404 50.2845 41.6534 51.4885 40.6069C52.3092 39.8929 52.6802 38.8167 52.8605 37.7457L53.4625 34.1249M57.8515 30.6249V39.3749M36.0517 29.6327C38.829 27.3279 41.3035 26.0907 46.4362 24.7292C47.0153 24.5763 47.6245 24.5793 48.202 24.7379C52.745 25.9874 55.1985 27.0969 58.485 29.5644C58.625 29.6694 58.667 29.8654 58.569 30.0107C57.4962 31.5892 55.1005 32.8684 49.224 35.1469C48 35.6179 46.6435 35.6104 45.4247 35.1259C39.1667 32.6409 36.2897 31.3109 35.9397 29.9302C35.9284 29.8751 35.9328 29.8179 35.9527 29.7652C35.9725 29.7126 36.0068 29.6666 36.0517 29.6327Z"
              stroke="#E58C93"
              strokeWidth="2.625"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <defs>
              <linearGradient
                id="paint0_linear_480_6236"
                x1="74.55"
                y1="2.14197e-06"
                x2="42"
                y2="84"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#9ACBEC" stop-opacity="0.4" />
                <stop offset="1" stopColor="#9ACBEC" stop-opacity="0.1" />
              </linearGradient>
            </defs>
          </svg>
          <div className="gap-1.5">
            <h3 className="text-[#ACACAC]">Total Courses</h3>
            <strong className="text-4xl font-semibold">
              {programs.length}
            </strong>
            <div className="flex items-center gap-2.5">
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                stroke="#00AC4F"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M10 17L10 5"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M4.16699 10.0001L10.0003 4.16675L15.8337 10.0001"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <small className="flex items-center">
                <span className="font-bold text-[#00AC4F]">16%</span> this month
              </small>
            </div>
          </div>
        </div>
        <div className="h-20 w-px bg-[#F0F0F0]" />
        <div className="flex gap-5">
          <svg
            width="84"
            height="84"
            viewBox="0 0 84 84"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              cx="42"
              cy="42"
              r="42"
              fill="url(#paint0_linear_480_6250)"
            />
            <path
              d="M37.1 48L42 44.325L46.8125 48L44.975 42.05L49.875 38.2H43.925L42 32.25L40.075 38.2H34.125L38.9375 42.05L37.1 48ZM28 55C27.0375 55 26.2138 54.6576 25.529 53.9727C24.8442 53.2879 24.5012 52.4637 24.5 51.5V45.5938C24.5 45.2729 24.6021 44.9958 24.8062 44.7625C25.0104 44.5292 25.2729 44.3833 25.5938 44.325C26.2938 44.0917 26.8701 43.6688 27.3227 43.0562C27.7754 42.4438 28.0012 41.7583 28 41C27.9988 40.2417 27.7731 39.5562 27.3227 38.9437C26.8724 38.3312 26.2961 37.9083 25.5938 37.675C25.2729 37.6167 25.0104 37.4708 24.8062 37.2375C24.6021 37.0042 24.5 36.7271 24.5 36.4062V30.5C24.5 29.5375 24.843 28.7138 25.529 28.029C26.215 27.3442 27.0387 27.0012 28 27H56C56.9625 27 57.7868 27.343 58.4728 28.029C59.1587 28.715 59.5012 29.5387 59.5 30.5V36.4062C59.5 36.7271 59.3979 37.0042 59.1938 37.2375C58.9896 37.4708 58.7271 37.6167 58.4062 37.675C57.7062 37.9083 57.1305 38.3312 56.679 38.9437C56.2275 39.5562 56.0012 40.2417 56 41C55.9988 41.7583 56.2252 42.4438 56.679 43.0562C57.1328 43.6688 57.7086 44.0917 58.4062 44.325C58.7271 44.3833 58.9896 44.5292 59.1938 44.7625C59.3979 44.9958 59.5 45.2729 59.5 45.5938V51.5C59.5 52.4625 59.1576 53.2868 58.4728 53.9727C57.7879 54.6588 56.9637 55.0012 56 55H28Z"
              fill="#E58C93"
            />
            <defs>
              <linearGradient
                id="paint0_linear_480_6250"
                x1="74.55"
                y1="2.14197e-06"
                x2="42"
                y2="84"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#9ACBEC" stopOpacity="0.4" />
                <stop offset="1" stopColor="#9ACBEC" stopOpacity="0.1" />
              </linearGradient>
            </defs>
          </svg>

          <div className="gap-1.5">
            <h3 className="text-[#ACACAC]">Total Activities</h3>
            <strong className="text-4xl font-semibold">
              {activitiesCount}
            </strong>
            <div className="flex items-center gap-2.5">
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                stroke="#D0004B"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M10 3L10 15" />
                <path d="M15.833 9.99992L9.99967 15.8333L4.16634 9.99992" />
              </svg>

              <small className="flex items-center">
                <span className="font-bold text-[#D0004B]">1%</span> this month
              </small>
            </div>
          </div>
        </div>
        <div className="h-20 w-px bg-[#F0F0F0]" />

        <div className="flex gap-5">
          <svg
            width="84"
            height="84"
            viewBox="0 0 84 84"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              cx="42"
              cy="42"
              r="42"
              fill="url(#paint0_linear_480_6262)"
            />
            <path
              fill="#E58C93"
              d="M51.1875 55.7001L47.775 52.2876L45.9375 54.1251L51.1875 59.3751L61.6875 48.8751L59.85 47.0376L51.1875 55.7001Z"
            />
            <path
              fill="#E58C93"
              d="M41.2125 59.375L27.5625 51.2375C26.775 50.7125 26.25 49.925 26.25 49.0063V32.9937C26.25 32.075 26.775 31.1562 27.5625 30.7625L40.6875 23.0187C41.0813 22.7562 41.475 22.625 42 22.625C42.525 22.625 42.9188 22.7562 43.3125 23.0187L56.4375 30.7625C57.225 31.2875 57.75 32.075 57.75 32.9937V41H55.125V32.9937L42 25.25L28.875 32.9937V49.0063L42.6562 57.1437L41.2125 59.375Z"
            />
            <defs>
              <linearGradient
                id="paint0_linear_480_6262"
                x1="74.55"
                y1="2.14197e-06"
                x2="42"
                y2="84"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#9ACBEC" stopOpacity="0.4" />
                <stop offset="1" stopColor="#9ACBEC" stopOpacity="0.1" />
              </linearGradient>
            </defs>
          </svg>
          <div className="gap-1.5">
            <h3 className="text-[#ACACAC]">Active Now</h3>
            <strong className="text-4xl font-semibold">
              {Math.floor(Math.random() * programs.length)}
            </strong>
          </div>
        </div>
      </div>
    </section>
  );
}
<<<<<<< HEAD
=======

async function AdminCoursesTableSection({ programs, activitiesCount }: props) {
  return (
    <section className="flex w-full flex-col gap-11 rounded-3xl bg-white px-11 py-12 shadow-sm">
      <div className="flex flex-wrap sm:flex-nowrap items-center justify-between">
        <h1 className="font-alexandria text-2xl font-bold text-abyss">
          All Courses
        </h1>
        <div className="flex flex-wrap sm:flex-nowrap items-center sm:gap-16 gap-y-3 sm:gap-y-0">
          <div className="flex h-[38px] items-center gap-2 rounded-xl border border-[#E7E7E7] bg-fog p-2">
            <SearchIcon className="h-6 w-6 stroke-[#7E7E7E]" />
            <input
              type="text"
              placeholder="Search"
              className="w-full bg-transparent text-base placeholder:text-[#8C94A3] focus:outline-none"
            />
          </div>
          <AdminCoursesDropdownMenu />
        </div>
      </div>
      <div className="overflow-x-scroll">
        <table className="w-full divide-y-">
          <thead>
            <tr className="[&>th]:font-semibold [&>th]:text-[#757575]">
              <th>Course Name</th>
              <th>Course Audiance</th>
              <th>Course Level</th>
              <th>Course Price</th>
              <th>Attendees</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody className="divide-y-2">
            {programs.map((row, Y) => (
              <tr key={Y} className="h-20 text-center">
                <td>{row.program_info.programName}</td>
                <td>{row.program_info.audiance}</td>
                <td>{row.program_info.courseDifficulty}</td>
                <td>{row.program_info.price}</td>
                <td>{Math.floor(Math.random() * 1000)}</td>
                <td className="flex justify-center">
                  <div
                    data-active={Math.floor(Math.random() * 2) == 1}
                    className="my-6 w-fit rounded-lg border border-[#F14747] bg-[#F14747]/30 px-3 py-1 data-[active=true]:border-[#2FD74A] data-[active=true]:bg-[#2FD74A]/30"
                  >
                    {Math.floor(Math.random() * 2) == 1 ? "Active" : "Expired"}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-[#B5B7C0]">
          Showing data 1 to 8 of 256K entries
        </p>

        {/* Pagination */}
        <div className="flex items-center justify-center gap-3">
          <button className="group flex size-6 items-center justify-center rounded-md hover:bg-sea/60 active:bg-sea active:text-fog">
            <span className="font-poppins text-sm text-black">&lt;</span>
          </button>

          <div className="flex gap-3">
            {["1", "2", "3"].map((page, index) => (
              <button
                key={index}
                className={cn(
                  "flex size-6 items-center justify-center rounded-md bg-transparent",
                  "text-center text-sm font-medium",
                  "hover:bg-sea/60 active:bg-sea active:text-fog",
                  "1" == page && "bg-sea text-fog"
                )}
              >
                {page}
              </button>
            ))}
          </div>
          <button className="group flex size-6 items-center justify-center rounded-md hover:bg-sea/60 active:bg-sea">
            <span className="font-poppins text-sm text-black">&gt;&gt;</span>
          </button>
        </div>
      </div>
    </section>
  );
}

function AdminCoursesDropdownMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex gap-4 rounded-lg bg-fog px-4 py-2.5">
        <p className="text-[#7E7E7E]">
          Sort by : <span className="font-semibold text-midnight">Newest</span>
        </p>
        <ChevronIcon className="h-6 w-6 transition-transform group-data-[state=open]:rotate-180" />
      </DropdownMenuTrigger>

      <DropdownMenuContent className="font-midnight mt-2 w-36 rounded-lg border bg-white shadow-md">
        <DropdownMenuItem className="px-3 py-2">Newest</DropdownMenuItem>
        <DropdownMenuItem className="px-3 py-2">Oldest</DropdownMenuItem>
        <DropdownMenuSeparator className="h-px bg-[#E9ECEF]" />
        <DropdownMenuItem className="px-3 py-2">Program</DropdownMenuItem>
        <DropdownMenuItem className="px-3 py-2">Activity</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
>>>>>>> parent of 7403adc (editing on admin dashbaord)
