"use server";

import CourseCard from "@/components/courses/CourseCard";
import { ProgramModel } from "@/components/models/ProgramModel";
import { customFetch } from "@/components/providers/customFetch";

export default async function Page() {

  let test = 0;

  const response = await customFetch("/programs/all")
  const programs = response.programs as ProgramModel[]

  return (
    <main className="flex flex-col gap-10 px-4 py-12 md:px-8 md:py-11 lg:px-24 lg:py-14 xl:px-56 xl:py-16">
      {/* Courses */}
      <div className="flex gap-4 px-9 md:px-0 xl:gap-6">
        <div className="h-fit grow grid-cols-[repeat(auto-fill,minmax(312px,1fr))] content-start justify-start md:grid md:gap-14 xl:gap-6">
          {programs.map((program) => (
            program.activities?.map((activity) => (
              <CourseCard 
              program={program.program_info.programName} 
              activity={activity} 
              key={test++} 
              title={activity} 
              imageUrl={"https://firebasestorage.googleapis.com/v0/b/embodyxr-7d310.appspot.com/o/Frame%20125938.png?alt=media&token=1137243a-01b3-4f6f-b111-046b0269ea95"} 
              studentCount={Math.floor(Math.random() * 1000)} 
              avrageScore={Math.floor(Math.random() * 5).toString()} 
              type={"Activity"} 
              price={program.program_info.price} />
            ))
          ))}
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
