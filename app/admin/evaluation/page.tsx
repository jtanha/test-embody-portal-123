"use client"

import CourseCard from "@/components/CourseCard";
import SearchIcon from "@/components/icons/SearchIcon";
import neon_xray from "@/public/assets/auth/neon-xray.jpg";

export default function EvaluationPage() {
    return (
        <main className="flex h-dvh w-full flex-col gap-6 p-10">

            {/* Header Section */}
            <section className="flex justify-between">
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
                <ul className="flex gap-6">
                    {
                        [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => {
                            return (
                                <CourseCard as="li" className="w-[18rem] shadow-md" link={"#"}>

                                    <CourseCard.Cover cover={neon_xray} alt="xray" />

                                    <CourseCard.Tag className=" text-[#3B86A4] text-xs font-inter font-light  mt-2">
                                        Activity
                                    </CourseCard.Tag>
                                    <CourseCard.Title className="text-lg font-medium">
                                        This is A test name for this course
                                    </CourseCard.Title>
                                </CourseCard>
                            );
                        })
                    }
                </ul>
            </section>
        </main>
    );
}