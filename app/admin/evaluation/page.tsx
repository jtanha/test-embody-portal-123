"use client"

import CourseCard from "@/components/CourseCard";
import SearchIcon from "@/components/icons/SearchIcon";
import { ProgramModel } from "@/components/models/ProgramModel";
import { customFetch } from "@/components/providers/customFetch";
import neon_xray from "@/public/assets/auth/neon-xray.jpg";
import { useEffect, useState } from "react";

export default function EvaluationPage() {

    const [activities, setActivities] = useState<Array<string>>([])

    useEffect(() => {
        const getCourses = async () => {
            const response = await customFetch("/programs/all");
            const programs = response.programs as ProgramModel[];

            let activities: Array<string> = [];

            for(const program of programs)
                if (program.activities != undefined) 
                    for(const activity of program.activities)
                        activities.push(activity);

            setActivities(activities)            
        }

        getCourses();
    }, [])

    return (
        <main className="flex h-dvh w-full flex-col gap-6 p-10">

            {/* Header Section */}
            <section className="flex justify-between flex-col gap-4 sm:gap-0 sm:flex-row ">
                <h1 className="text-3xl font-bold text-[#232323]">Evaluation Results</h1>

                {/* Search Input */}
                <div className="flex h-[38px] items-center gap-2 rounded-xl bg-white p-2">
                    <SearchIcon className="h-6 w-6 stroke-[#7E7E7E]" />
                    <input
                        type="text"
                        placeholder="Search"
                        className="w-full bg-transparent text-base placeholder:text-[#8C94A3] focus:outline-none"
                    />
                </div>
            </section>

            {/* Archive of activities */}
            <section>
                <div className="flex gap-6 w-full flex-wrap">
                    {
                        activities.map((activity, index) => {
                            return (
                                <CourseCard key={index} as="div" className="w-[18rem] shadow-md" link={"/admin/evaluation/" + activity}>

                                    <CourseCard.Cover cover={neon_xray} alt="xray" />

                                    <CourseCard.Tag className=" text-[#3B86A4] text-xs font-inter font-light  mt-2">
                                        Activity
                                    </CourseCard.Tag>
                                    <CourseCard.Title className="text-lg font-medium">
                                        {activity}
                                    </CourseCard.Title>
                                </CourseCard>
                            );
                        })
                    }
                </div>
            </section>
        </main>
    );
}