"use client";

import { cn } from "@/lib/utils";

export default function QuizResultsPage() {
  return (
    <main className="flex max-h-dvh w-full flex-col gap-6 px-4 pb-8 pt-6 md:p-8 lg:flex-row lg:flex-wrap lg:p-10">
      <section className="size-full bg-white p-5 shadow-sm">
        <h1 className="font-alexandria text-[2.875rem] font-medium">Quizzes</h1>
        <table className="w-full">
          <tr className="[&>th]:font-semibold [&>th]:text-[#757575]">
            <th>Questions</th>
            <th>Time Spent</th>
            <th>Your Answer</th>
            <th>Correct Answer</th>
            <th>Result</th>
          </tr>
          {[
            {
              question: "Medical test 1",
              date: { date: "Monday, 23 April", time: "3:30 PM - 6:00 PM" },
              time: "3 min",
              answer: "a",
              correct: "a",
            },
            {
              question: "Medical  test 2",
              date: { date: "Monday, 23 April", time: "3:30 PM - 6:00 PM" },
              time: "3 min",
              answer: "a",
              correct: "a",
            },
            {
              question: "Medical  test 3",
              date: { date: "Monday, 23 April", time: "3:30 PM - 6:00 PM" },
              time: "3 min",
              answer: "c",
              correct: "c",
            },
            {
              question: "Medical  test 4",
              date: { date: "Monday, 23 April", time: "3:30 PM - 6:00 PM" },
              time: "3 min",
              answer: "d",
              correct: "a",
            },
            {
              question: "Medical  test 5",
              date: { date: "Monday, 23 April", time: "3:30 PM - 6:00 PM" },
              time: "3 min",
              answer: "c",
              correct: "c",
            },
          ].map((row, Y) => (
            <tr key={Y} className="h-20 border-b-2 text-center last:border-b-0">
              <td className="relative">
                <div className="left-0 top-0 flex w-fit translate-x-1/2 flex-col gap-2.5">
                  <p className="text-start">{row.question}</p>
                  <p className="flex flex-col gap-5 text-sm text-[#757575] lg:flex-row">
                    <span>{row.date.date}</span>
                    <span>{row.date.time}</span>
                  </p>
                </div>
              </td>
              <td>{row.time}</td>
              <td>{row.answer}</td>
              <td>{row.correct}</td>
              {/* {console.log(row[-1], row[-2])} */}
              <td className="flex justify-center">
                <div
                  data-correct={row.answer === row.correct}
                  className="my-6 w-fit rounded-lg border border-[#F14747] bg-[#F14747]/30 px-3 py-1 data-[correct=true]:border-[#2FD74A] data-[correct=true]:bg-[#2FD74A]/30"
                >
                  {row.answer === row.correct ? "Correct" : "Wrong"}
                </div>
              </td>
            </tr>
          ))}
        </table>
        {/* Pagination */}
        <div className="flex items-center justify-center gap-5">
          <button className="group flex h-12 w-12 items-center justify-center rounded-full hover:bg-sea/60 active:bg-sea active:text-fog">
            <span className="font-poppins text-sm text-black">&lt;&lt;</span>
          </button>

          <div className="flex">
            {["1", "2", "3"].map((page, index) => (
              <button
                key={index}
                className={cn(
                  "flex size-10 items-center justify-center rounded-xl bg-transparent",
                  "text-center text-sm font-medium",
                  "hover:bg-sea/60 active:bg-sea active:text-fog",
                  "1" == page && "bg-sea text-fog"
                )}
              >
                {page}
              </button>
            ))}
          </div>
          <button className="group flex h-12 w-12 items-center justify-center rounded-full hover:bg-sea/60 active:bg-sea">
            <span className="font-poppins text-sm text-black">&gt;&gt;</span>
          </button>
        </div>
      </section>
    </main>
  );
}
