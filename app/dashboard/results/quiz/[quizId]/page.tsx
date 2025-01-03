"use client"

import { getConfidence, QuizResultModel } from "@/components/models/QuizResultModel";
import { customFetch } from "@/components/providers/customFetch";
import { cn } from "@/lib/utils";
import { Timestamp } from "firebase/firestore";
import { useSession } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function QuizResultsPage({ params }: { params: { quizId: string } }) {

  const courseType = params.quizId.split("~~")[0]
  const courseName = params.quizId.split("~~")[1]
  const testType = params.quizId.split("~~")[2]

  const session = useSession();

  const [quizes, setQuizes] = useState<QuizResultModel[] | undefined>(undefined);

  let userId: null | string;
  const userIdParams = useSearchParams().get("userId")
  
  if (userIdParams != null)
    userId = userIdParams
  else
    userId = session?.data?.user?.uid

  useEffect(() => {

    const setQuizez = async () => {

      let link = "";
      let body = {};

      if (courseType == "activity") {
        body = {
          userId: userId,
          testType: testType,
          activityName: courseName,
        }
        console.log(body);
        
        link = "/user/activity-test-and-results"
      }
      else {
        body = {
          userId: userId,
          testType: testType,
          programName: courseName,
        }
        link = "/user/program-test-and-results"
      }

      const qs = (await customFetch(link, body))
      console.log(qs);
      

      if (qs != null) {
        if ((qs.quizes as QuizResultModel[]).length > 0) {
          setQuizes(qs?.quizes as QuizResultModel[])
        }
      }

    }

    setQuizez()
  }, [session.data?.user])

  if (quizes == undefined) {
    return (
      <main className="flex max-h-dvh w-full flex-col gap-6 px-4 pb-8 pt-6 md:p-8 lg:flex-row lg:flex-wrap lg:p-10">
        <section className="size-full bg-white p-5 shadow-sm">
          <p className="text-3xl">Loading tests if any exit</p>
        </section>
      </main>
    );
  }
  else
    return (
      <main className="flex max-h-dvh w-full flex-col gap-6 px-4 pb-8 pt-6 md:p-8 lg:flex-row lg:flex-wrap lg:p-10">
        <section className="size-full bg-white p-5 shadow-sm overflow-y-scroll">
          <h1 className="font-alexandria text-[2.875rem] font-medium my-2 mx-4">Quizzes</h1>
          <table className="w-full">
            <tr className="[&>th]:font-semibold [&>th]:text-[#757575]">
                <th>Questions</th>
                <th>Time Spent</th>
                <th>Your Answer</th>
                <th>Confidence Level</th>
                <th>Correct Answer</th>
                <th>Result</th>
            </tr>
            <br />
            {quizes.map((row, Y) => (
              <tr key={Y} className="min-h-20 border-b-2 text-center last:border-b-0 my-4">
                <td className="relative max-w-[16rem]">
                  <div className="flex-col my-4 ps-8 space-y-4">
                    <p className="text-start text-wrap font-semibold">{row.question}</p>
                    <p className="flex flex-col gap-5 text-sm text-[#757575] lg:flex-row">
                      <span>{(new Timestamp(Object.values(row.resultTime)[0], Object.values(row.resultTime)[1])).toDate().toLocaleString()}</span>
                    </p>
                  </div>
                </td>
                <td>{row.spentTime} Seconds</td>
                <td>{row.userAnswer}</td>
                <td>{getConfidence(row.confidence)}</td>
                <td>{row.correctAnswer}</td>
                <td className="">
                  <div
                    data-correct={parseInt(row.userAnswer) == row.correctAnswer}
                    className="my-6 mx-auto w-fit rounded-lg border border-[#F14747] bg-[#F14747]/30 px-3 py-1 data-[correct=true]:border-[#2FD74A] data-[correct=true]:bg-[#2FD74A]/30"
                  >
                    {parseInt(row.userAnswer) == row.correctAnswer ? "Correct" : "Wrong"}
                  </div>
                </td>
              </tr>
            ))}
          </table>
          {/* Pagination */}
          {/* <div className="flex items-center justify-center gap-5">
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
        </div> */}
        </section>
      </main>
    );
}
