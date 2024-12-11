"use client";

import CourseCard from "@/components/CourseCard";
import SearchIcon from "@/components/icons/SearchIcon";
import Loading from "@/components/Loading/Loading";
import { ProgramModel } from "@/components/models/ProgramModel";
import { customFetch } from "@/components/providers/customFetch";
import neon_xray from "@/public/assets/auth/neon-xray.jpg";
import { useEffect, useState } from "react";

export default function EvaluationPage() {
  const [activities, setActivities] = useState<Array<string>>([]);
  const [filteredActivities, setFilteredActivities] = useState<Array<string>>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getCourses = async () => {
      const response = await customFetch("/programs/all");
      const programs = response.programs as ProgramModel[];
      setLoading(false);

      let activities: Array<string> = [];

      for (const program of programs) {
        if (program.activities != undefined) {
          for (const activity of program.activities) {
            activities.push(activity);
          }
        }
      }

      setActivities(activities);
      setFilteredActivities(activities);
    };

    getCourses();
  }, []);

  useEffect(() => {
    setFilteredActivities(
      activities.filter((activity) =>
        activity.toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  }, [searchTerm, activities]);

  if (loading) {
    return (
      <Loading />
    );
  }

  return (
    <main className="flex h-screen w-full flex-col gap-6 p-10">
      {/* Header Section */}
      <section className="flex justify-between flex-col gap-4 sm:gap-0 sm:flex-row ">
        <h1 className="text-3xl font-bold text-[#232323]">Evaluation Results</h1>

        {/* Search Input */}
        <div className="flex h-[38px] items-center gap-2 rounded-xl bg-white p-2">
          <SearchIcon className="h-6 w-6 stroke-[#7E7E7E]" />
          <input
            type="text"
            placeholder="Search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-transparent text-base placeholder:text-[#8C94A3] focus:outline-none"
          />
        </div>
      </section>

      {/* Archive of activities */}
      <section>
        <div className="flex gap-6 w-full flex-wrap">
          {filteredActivities.map((activity, index) => {
            return (
              <CourseCard
                key={index}
                as="div"
                className="w-[18rem] shadow-md"
                link={"/dashboard/evaluation/" + activity}
              >
                <CourseCard.Cover cover={neon_xray} alt="xray" />

                <CourseCard.Tag className=" text-[#3B86A4] text-xs font-inter font-light  mt-2">
                  Activity
                </CourseCard.Tag>
                <CourseCard.Title className="text-lg font-medium">
                  {activity}
                </CourseCard.Title>
              </CourseCard>
            );
          })}
        </div>
      </section>
    </main>
  );
}
