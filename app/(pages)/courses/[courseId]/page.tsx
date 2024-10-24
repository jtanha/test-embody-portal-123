"use server";

import Image from "next/image";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/Collapsible";
import ArrowIcon from "@/components/icons/ArrowIcon";
import ChevronIcon from "@/components/icons/ChevronIcon";
import StarIcon from "@/components/icons/StartIcon";
import { Progress } from "@/components/Progress";
import avatar from "@/public/assets/avatars/jamal.png";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@radix-ui/react-tabs";
import { cn } from "../../../../lib/utils";
import vid from "./video.png";
import { AlarmClock } from "lucide-react";
import { BarChartIcon, BaseLineMergeIcon, CategoryLightIcon, ClockIcon, CopyIcon, LanguageIcon, NotepadIcon, StackIcon, TrophyIcon, UsersIcon } from "@/components/icons/CourseIcons";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/Dropdown";
import Button from "@/components/Button";
import { EnvelopeIcon, LinkedInIcon, WhatsappIcon } from "@/components/icons/SocialIcons";
import { headers } from "next/headers";
import { ProgramModel } from "@/components/models/ProgramModel";
import { auth, signIn } from "@/auth";
import { redirect } from "next/navigation";
import { customFetch } from "@/components/providers/customFetch";

export interface UserParticipate {
  userId?: string;
  programName: string | null;
  activityName?: string;
}

const HandleEnroll = async (body: UserParticipate, programAndActivityName: string) => {
  "use server"
  if (body.userId != undefined && body.programName != undefined && body.activityName != undefined) {
    await customFetch("/participate", body)
    redirect("/courses/" + programAndActivityName)
  } else {
    console.log("Something was undefined!");
  }
}

export default async function ProgramDetailPage({ params }: { params: { courseId: string } }) {

  let programName = ""
  let activityName = ""

  const programAndActivityName = params.courseId;

  if (programAndActivityName && programAndActivityName.match("~")) {
    programName = programAndActivityName.split("~")[0].toLowerCase();
    activityName = programAndActivityName.split("~")[1].toLowerCase();
  } else if (programAndActivityName) {
    programName = programAndActivityName.toLowerCase();
  }

  let body: UserParticipate = {
    programName: programName,
  }

  const session = await auth()

  if (session != null) {
    body.userId = session.user.id
  }

  if (activityName != "") {
    body.activityName = activityName
  }
  else {
    body.activityName = "All";
  }


  // Check if is enrolled
  let enrollmentStatus = false
  if (body.userId != undefined && body.programName != undefined && body.activityName != undefined) {
    const response = await customFetch("/user/enrollment-status", body) as any
    if (response?.exist) {
      enrollmentStatus = true
    }
  } else {
    console.log("Something was undefined when trying to get enrollment status!");
  }

  const response = await customFetch(`/programs?programId=${programName}`)
  const program = response.program as ProgramModel

  return (
    <main className="flex flex-wrap sm:flex-nowrap xl:gap-6 px-5 sm:px-10 xl:px-40 py-16 overflow-hidden">
      <section className="flex flex-col gap-10 xl:w-8/12 w-full ">
        <div className="flex flex-col sm:gap-10 gap-5">
          <h1 className="sm:text-3xl text-xl font-semibold">
            {activityName != "" ? activityName : programName}
          </h1>
          <p className="sm:text-xl/8 text-md text-[#4E5566]">
          Evaluation, Diagnosis, and Treatment of Alzheimer’s Dementia (Major Neurocognitive Disorder Due to Alzheimer’s Disease) and Minor Neurocognitive Disorder
          </p>
          <div className="flex flex-wrap sx:flex-nowrap items-center justify-between">
            <div className="flex sm:gap-3 gap-x-10">
              {/* Avatars */}
              <div className="flex -space-x-6">
                <Image
                  src={avatar}
                  alt="jamal"
                  width={50}  
                  height={50}
                  className="rounded-full object-cover ring-2 ring-white"
                />
                <Image
                  src={avatar}
                  alt="jamal"
                  width={50}
                  height={50}
                  className="rounded-full object-cover ring-2 ring-white"
                />
              </div>
              <div className="space-y-1">
                <span className="h-[22px] sm:text-sm text-xs text-[#6E7485]">
                  Created by:
                </span>
                <p className="h-[22px] font-medium">
                  <span>Vako Shvili</span> • <span>Nima Tahami</span>
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 sm:mt-0 mt-5">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((_, index) => (
                  <StarIcon key={index} className="size-6" />
                ))}
              </div>
              <p className="h-[22px] font-medium">
                4.8
                <span className="text-sm font-normal text-[#6E7485]">
                  {" "}
                  (451,444 Rating)
                </span>
              </p>
            </div>
          </div>
        </div>
        <div className="border-gradient-to-t gradient-abyss-sea w-ful relative h-fit overflow-clip rounded-2xl">
          <Image src={"https://firebasestorage.googleapis.com/v0/b/embodyxr-7d310.appspot.com/o/Frame%20125938.png?alt=media&token=1137243a-01b3-4f6f-b111-046b0269ea95"} width={1039} height={700} alt="course" className="object-cover" />
        </div>
        <Tabs defaultValue="overview" className="flex w-full flex-col gap-10">
          <TabsList className="flex justify-evenly gap-5 border-b-2 font-medium text-[#4E5566]">
            <TabsTrigger
              value="overview"
              className="h-10 w-40 rounded-t-2xl pb-5 data-[state=active]:border-b-2 data-[state=active]:border-abyss data-[state=active]:bg-white data-[state=active]:text-sea"
            >
              Overview
            </TabsTrigger>
            <TabsTrigger
              value="curriculum"
              className="h-10 w-40 rounded-t-2xl pb-5 data-[state=active]:border-b-2 data-[state=active]:border-abyss data-[state=active]:bg-white data-[state=active]:text-sea"
            >
              Curriculum
            </TabsTrigger>
            <TabsTrigger
              value="instructor"
              className="h-10 w-40 rounded-t-2xl pb-5 data-[state=active]:border-b-2 data-[state=active]:border-abyss data-[state=active]:bg-white data-[state=active]:text-sea"
            >
              Instructor
            </TabsTrigger>
            <TabsTrigger
              value="review"
              className="h-10 w-40 rounded-t-2xl pb-5 data-[state=active]:border-b-2 data-[state=active]:border-abyss data-[state=active]:bg-white data-[state=active]:text-sea"
            >
              Review
            </TabsTrigger>
          </TabsList>
          <TabsContent value="overview" className="flex flex-col gap-10">
            <div className="flex flex-col gap-4">
              <h2 className="text-2xl">Overview</h2>
              <p>
                This continuing education program provides healthcare professionals with the tools and knowledge to diagnose and manage Major and Minor Neurocognitive Disorders, focusing on Alzheimer’s disease. Participants will gain practical insights into terminology, differential diagnoses, early detection, patient assessment, and personalized treatment planning, ensuring timely interventions and improved patient outcomes.
              </p>
              <ul className="list-disc ps-4">
                <li><b>Target Audience:</b> Neurologists, Psychiatrists, Primary Care Clinicians, Registered Nurses (RNs), Family Physicians, Radiologists, and Residents.</li>
                <li><b>Program Type:</b> Enduring CME activity (VR interactive) or (online interactive)</li>
                <li><b>Release Date:</b> TBD</li>
                <li><b>Expiration Date:</b> TBD</li>
              </ul>
            </div>
            <div className="flex flex-col gap-4">
              <h2 className="text-2xl">Program Description</h2>
              <p>
                This program provides a concise, interactive approach to diagnosing and managing Major and Minor Neurocognitive Disorders, with a focus on Alzheimer’s Dementia. Aligned with key learning objectives, it equips healthcare professionals with the knowledge and tools needed to overcome diagnostic challenges, implement early interventions, and develop patient-centered care plans.     Participants will gain practical strategies to enhance diagnostic accuracy, design personalized treatments, and communicate effectively with patients and caregivers. This course prepares clinicians to deliver timely, evidence-based care, ensuring better outcomes for individuals with neurocognitive disorders, including Alzheimer’s Dementia. </p>
              <strong>Key areas of focus include:</strong>
              <ul className="list-disc ps-4">
                <li>Reviewing critical terminology relevant to Major and Minor Neurocognitive Disorders, fostering clarity in clinical discussions and documentation.</li>
                <li>Applying validated screening tools like the Montreal Cognitive Assessment (MoCA) to detect neurocognitive decline at an early stage.</li>
                <li>Mastering differential diagnosis techniques to distinguish between Alzheimer’s Dementia and other neurocognitive disorders, ensuring accurate diagnosis.</li>
                <li>Developing comprehensive strategies for early identification, evaluation, and individualized treatment planning tailored to the patient’s cognitive condition.</li>
                <li>Enhancing patient assessment skills to conduct thorough diagnostic evaluations that inform treatment decisions.</li>
                <li>Facilitating effective communication with patients and caregivers to address diagnosis, treatment options, and available support services, promoting patient engagement and shared decision-making.</li>
              </ul>
            </div>
            <div className="flex flex-col gap-4">
              <h2 className="text-2xl">Faculty Affiliation and Disclosure</h2>
              <strong>Presenters:</strong>
              <ul className="list-disc ps-4">
                <li>
                  <b>Matthew Macaluso, DO</b> - Department of Psychiatry, UAB Medicine
                  <br />
                  <b>Relevant Relationships:</b> TBD
                </li>
                <li>
                  <b>TBD</b>
                  <br />
                  <b>Relevant Relationships:</b> TBD
                </li>
              </ul>
              <p>All conflicts of interest have been mitigated per ACCME guidelines.</p>
            </div>

            <div className="flex flex-col gap-4">
              <h2 className="text-2xl">Learning Objectives</h2>
              <p>
                At the conclusion of this program, participants will gain knowledge and skills in the following areas:
              </p>
              <ol className="list-decimal ps-8">
                <li><b>Review</b> important terminology associated with Major and Minor Neurocognitive Disorders.</li>
                <li><b>Understand</b> the differential diagnosis for Major and Minor Neurocognitive Disorders, including Alzheimer’s Dementia.</li>
                <li><b>Develop</b> strategies for early identification, assessment, and treatment planning for patients with Minor and Major Neurocognitive Disorders due to Alzheimer’s Dementia.</li>
                <li><b>Master</b> patient assessment techniques and diagnostic evaluation processes.</li>
                <li><b>Diagnose</b> patients with mild cognitive impairment or mild Alzheimer’s dementia.</li>
                <li><b>Facilitate</b> prompt treatment initiation for patients with MCI or early-stage Alzheimer’s dementia.</li>
              </ol>
            </div>
            <div className="flex flex-col gap-4">
              <h2 className="text-2xl">Accreditation and Credit Information</h2>
              <p>
                <ul className="list-disc ps-4">
                  <li>
                    <b>Accreditation:</b>
                    <br /> UAB Medical Center is accredited by the ACCME to provide continuing medical education for physicians.</li>
                  <li><b>Credit Designation:</b>
                    <br /> This activity is designated for 2.00 AMA PRA Category 2 Credit™. The ANCC and AAPA accept certificates of participation for AMA PRA Category 2 Credit™.</li>
                </ul>
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <h2 className="text-2xl">Support and Financial Disclosures</h2>
              <p>
                <ul>
                  <li>
                    <b>
                      Support Statement:
                    </b>
                    <br />
                    This activity is supported by no educational grant.</li>
                  <li>
                    <b>Unlabeled and Investigational Usage:</b>
                    <br /> No endorsement.</li>
                </ul>
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <h2 className="text-2xl">Activity Instructions</h2>
              <p>
                <strong>To Obtain Credit:</strong>
                <ol className="list-decimal ps-8">
                  <li><b>Review</b> the course materials.</li>
                  <li><b>Complete</b> the post-test with a passing score.</li>
                  <li><b>Submit</b> the evaluation form to receive a participation certificate.</li>
                  <li>
                    <b>Credit Validity:</b>
                    <br />
                    <ul className="list-disc ps-4">
                      <li> Activity available until: TBD</li>
                    </ul>
                  </li>
                </ol>
              </p>
            </div>
          </TabsContent>
          <TabsContent value="curriculum">
            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold">Curriculum</h2>
                <div className="flex gap-4">
                  <div className="flex items-center gap-1.5">
                    <svg
                      viewBox="0 0 20 20"
                      className="size-5 fill-none stroke-[#FF6636]"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.5 16.25V5C2.5 4.83424 2.56585 4.67527 2.68306 4.55806C2.80027 4.44085 2.95924 4.375 3.125 4.375H7.29167C7.4269 4.375 7.55848 4.41886 7.66667 4.5L9.83333 6.125C9.94152 6.20614 10.0731 6.25 10.2083 6.25H15.625C15.7908 6.25 15.9497 6.31585 16.0669 6.43306C16.1842 6.55027 16.25 6.70924 16.25 6.875V8.75"
                        strokeWidth="1.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M2.5 16.25L4.84285 10.3929C4.88924 10.2769 4.96932 10.1775 5.07275 10.1075C5.17619 10.0374 5.29823 10 5.42315 10H9.18576C9.30916 10 9.42979 9.96348 9.53245 9.89503L11.0925 8.85497C11.1952 8.78652 11.3158 8.75 11.4392 8.75H17.8829C17.9819 8.75 18.0795 8.77353 18.1677 8.81866C18.2558 8.86379 18.332 8.92922 18.3899 9.00956C18.4478 9.0899 18.4858 9.18284 18.5007 9.28074C18.5156 9.37864 18.5071 9.47869 18.4758 9.57264L16.25 16.25H2.5Z"
                        strokeWidth="1.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="text-sm/6 text-[#4E5566]">
                      6 Activities
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <svg
                      viewBox="0 0 20 20"
                      className="size-5 fill-none stroke-[#FD8E1F]"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M10 17.5C14.1421 17.5 17.5 14.1421 17.5 10C17.5 5.85786 14.1421 2.5 10 2.5C5.85786 2.5 2.5 5.85786 2.5 10C2.5 14.1421 5.85786 17.5 10 17.5Z"
                        strokeWidth="1.3"
                        strokeMiterlimit="10"
                      />
                      <path
                        d="M10 5.625V10H14.375"
                        strokeWidth="1.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>

                    <span className="text-sm/6 text-[#4E5566]">19h 37m</span>
                  </div>
                </div>
              </div>
              <div className="gradient-abyss-sea border-gradient-to-t divide-y rounded-2xl bg-white p-px [&_button]:z-10">
                {/* Getting Started */}
                <Collapsible className="flex flex-col rounded-t-2xl data-[state=open]:pb-4">
                  {/* Heading */}
                  <CollapsibleTrigger className="group flex items-center justify-between p-5">
                    <div className="flex gap-2">
                      <ChevronIcon className="h-6 w-6 transition-transform group-data-[state=open]:rotate-180" />
                      <h3 className="text-lg font-medium uppercase">
                        Getting Started
                      </h3>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <svg
                        viewBox="0 0 20 20"
                        className="size-5 fill-none stroke-[#FD8E1F]"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M10 17.5C14.1421 17.5 17.5 14.1421 17.5 10C17.5 5.85786 14.1421 2.5 10 2.5C5.85786 2.5 2.5 5.85786 2.5 10C2.5 14.1421 5.85786 17.5 10 17.5Z"
                          strokeWidth="1.3"
                          strokeMiterlimit="10"
                        />
                        <path
                          d="M10 5.625V10H14.375"
                          strokeWidth="1.3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>

                      <span className="text-sm/6 text-[#4E5566]">51m</span>
                    </div>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="flex flex-col px-6">
                    <ul className="flex flex-col gap-3.5">
                      {[
                        {
                          type: "video",
                          title: "What’s is Webflow?",
                          weight: "07:31",
                        },
                        {
                          type: "video",
                          title: "Sign up in Webflow",
                          weight: "07:31",
                        },
                        {
                          type: "file",
                          title: "Webflow Terms & Conditions",
                          weight: "5.3 MB",
                        },
                        {
                          type: "video",
                          title: "Teaser of Webflow",
                          weight: "07:31",
                        },
                        {
                          type: "file",
                          title: "Practice Project",
                          weight: "5.3 MB",
                        },
                      ].map(({ type, title, weight }, index) => (
                        <li
                          key={index}
                          className="flex items-center justify-between"
                        >
                          <div className="flex items-center gap-2">
                            {type === "video" && (
                              <svg
                                viewBox="0 0 16 16"
                                className="size-4 fill-[#1D2026]"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path d="M13.5933 7.57363L4.59472 2.07434C4.51892 2.02802 4.43216 2.00273 4.34335 2.00106C4.25453 1.9994 4.16688 2.02143 4.08941 2.06488C4.01193 2.10833 3.94743 2.17163 3.90254 2.24828C3.85765 2.32493 3.83398 2.41215 3.83398 2.50098V13.4996C3.83398 13.5884 3.85765 13.6756 3.90254 13.7523C3.94743 13.8289 4.01193 13.8922 4.08941 13.9357C4.16688 13.9791 4.25453 14.0011 4.34335 13.9995C4.43216 13.9978 4.51892 13.9725 4.59472 13.9262L13.5933 8.4269C13.6663 8.38224 13.7267 8.31955 13.7686 8.24484C13.8105 8.17014 13.8325 8.08592 13.8325 8.00027C13.8325 7.91461 13.8105 7.8304 13.7686 7.75569C13.7267 7.68098 13.6663 7.61829 13.5933 7.57363Z" />
                              </svg>
                            )}
                            {type === "file" && (
                              <svg
                                viewBox="0 0 16 16"
                                className="size-4 fill-none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  d="M12.5 14H3.49998C3.36737 14 3.2402 13.9473 3.14643 13.8535C3.05267 13.7598 3 13.6326 3 13.5V2.5C3 2.3674 3.05267 2.24022 3.14643 2.14645C3.2402 2.05268 3.36737 2 3.49998 2H9.50017L13 5.5V13.5C13 13.6326 12.9473 13.7598 12.8536 13.8535C12.7598 13.9473 12.6326 14 12.5 14Z"
                                  fill="white"
                                  stroke="#1D2026"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                                <path d="M9.5 2V5.5H13.0005" fill="#1D2026" />
                                <path
                                  d="M9.5 2V5.5H13.0005"
                                  stroke="#1D2026"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            )}
                            <span className="h-[22px] text-sm text-[#4E5566]">
                              {title}
                            </span>
                          </div>
                          <span className="h-[22px] text-sm text-[#4E5566]">
                            {weight}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </CollapsibleContent>
                </Collapsible>

                <Collapsible className="flex flex-col rounded-2xl data-[state=open]:pb-4">
                  {/* Heading */}
                  <CollapsibleTrigger className="group flex items-center justify-between p-5">
                    <div className="flex gap-2">
                      <ChevronIcon className="h-6 w-6 transition-transform group-data-[state=open]:rotate-180" />
                      <h3 className="text-lg font-medium uppercase">
                        Secret of Good Design
                      </h3>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <svg
                        viewBox="0 0 20 20"
                        className="size-5 fill-none stroke-[#FD8E1F]"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M10 17.5C14.1421 17.5 17.5 14.1421 17.5 10C17.5 5.85786 14.1421 2.5 10 2.5C5.85786 2.5 2.5 5.85786 2.5 10C2.5 14.1421 5.85786 17.5 10 17.5Z"
                          strokeWidth="1.3"
                          strokeMiterlimit="10"
                        />
                        <path
                          d="M10 5.625V10H14.375"
                          strokeWidth="1.3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>

                      <span className="text-sm/6 text-[#4E5566]">5h 49m</span>
                    </div>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="flex flex-col px-6"></CollapsibleContent>
                </Collapsible>
                <Collapsible className="flex flex-col rounded-2xl data-[state=open]:pb-4">
                  {/* Heading */}
                  <CollapsibleTrigger className="group flex items-center justify-between p-5">
                    <div className="flex gap-2">
                      <ChevronIcon className="h-6 w-6 transition-transform group-data-[state=open]:rotate-180" />
                      <h3 className="text-lg font-medium uppercase">
                        Practice Design Like an Artist
                      </h3>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <svg
                        viewBox="0 0 20 20"
                        className="size-5 fill-none stroke-[#FD8E1F]"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M10 17.5C14.1421 17.5 17.5 14.1421 17.5 10C17.5 5.85786 14.1421 2.5 10 2.5C5.85786 2.5 2.5 5.85786 2.5 10C2.5 14.1421 5.85786 17.5 10 17.5Z"
                          strokeWidth="1.3"
                          strokeMiterlimit="10"
                        />
                        <path
                          d="M10 5.625V10H14.375"
                          strokeWidth="1.3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>

                      <span className="text-sm/6 text-[#4E5566]">53m</span>
                    </div>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="flex flex-col px-6"></CollapsibleContent>
                </Collapsible>
                <Collapsible className="flex flex-col rounded-2xl data-[state=open]:pb-4">
                  {/* Heading */}
                  <CollapsibleTrigger className="group flex items-center justify-between p-5">
                    <div className="flex gap-2">
                      <ChevronIcon className="h-6 w-6 transition-transform group-data-[state=open]:rotate-180" />
                      <h3 className="text-lg font-medium uppercase">
                        Web Development (webflow)
                      </h3>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <svg
                        viewBox="0 0 20 20"
                        className="size-5 fill-none stroke-[#FD8E1F]"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M10 17.5C14.1421 17.5 17.5 14.1421 17.5 10C17.5 5.85786 14.1421 2.5 10 2.5C5.85786 2.5 2.5 5.85786 2.5 10C2.5 14.1421 5.85786 17.5 10 17.5Z"
                          strokeWidth="1.3"
                          strokeMiterlimit="10"
                        />
                        <path
                          d="M10 5.625V10H14.375"
                          strokeWidth="1.3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>

                      <span className="text-sm/6 text-[#4E5566]">10h 6m</span>
                    </div>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="flex flex-col px-6"></CollapsibleContent>
                </Collapsible>
                <Collapsible className="flex flex-col rounded-2xl data-[state=open]:pb-4">
                  {/* Heading */}
                  <CollapsibleTrigger className="group flex items-center justify-between p-5">
                    <div className="flex gap-2">
                      <ChevronIcon className="h-6 w-6 transition-transform group-data-[state=open]:rotate-180" />
                      <h3 className="text-lg font-medium uppercase">
                        Secrets of Making Money Freelancing
                      </h3>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <svg
                        viewBox="0 0 20 20"
                        className="size-5 fill-none stroke-[#FD8E1F]"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M10 17.5C14.1421 17.5 17.5 14.1421 17.5 10C17.5 5.85786 14.1421 2.5 10 2.5C5.85786 2.5 2.5 5.85786 2.5 10C2.5 14.1421 5.85786 17.5 10 17.5Z"
                          strokeWidth="1.3"
                          strokeMiterlimit="10"
                        />
                        <path
                          d="M10 5.625V10H14.375"
                          strokeWidth="1.3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>

                      <span className="text-sm/6 text-[#4E5566]">38m</span>
                    </div>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="flex flex-col px-6"></CollapsibleContent>
                </Collapsible>

                <Collapsible className="flex flex-col rounded-b-2xl data-[state=open]:pb-4">
                  {/* Heading */}
                  <CollapsibleTrigger className="group flex items-center justify-between p-5">
                    <div className="flex gap-2">
                      <ChevronIcon className="h-6 w-6 transition-transform group-data-[state=open]:rotate-180" />
                      <h3 className="text-lg font-medium uppercase">
                        Advanced
                      </h3>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <svg
                        viewBox="0 0 20 20"
                        className="size-5 fill-none stroke-[#FD8E1F]"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M10 17.5C14.1421 17.5 17.5 14.1421 17.5 10C17.5 5.85786 14.1421 2.5 10 2.5C5.85786 2.5 2.5 5.85786 2.5 10C2.5 14.1421 5.85786 17.5 10 17.5Z"
                          strokeWidth="1.3"
                          strokeMiterlimit="10"
                        />
                        <path
                          d="M10 5.625V10H14.375"
                          strokeWidth="1.3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>

                      <span className="text-sm/6 text-[#4E5566]">91m</span>
                    </div>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="flex flex-col px-6"></CollapsibleContent>
                </Collapsible>
              </div>
            </div>
          </TabsContent>
          <TabsContent value="instructor">
            <div className="flex flex-col gap-5">
              <h2 className="text-2xl font-semibold">Course instructor (02)</h2>
              <ul className="space-y-5 text-sm">
                {[1].map((_, index) => (
                  <li
                    key={index}
                    className="border-gradient-to-t gradient-abyss-sea flex gap-6 rounded-2xl bg-white p-8"
                  >
                    <Image
                      src={"https://firebasestorage.googleapis.com/v0/b/embodyxr-7d310.appspot.com/o/65ddf3cdf19abaf5688af2f8_shutterstock_1933145801%20(1).jpg?alt=media&token=c2dd5bb3-f7f4-4e96-bd44-8520148526c9"}
                      alt="instructor"
                      width={136}
                      height={136}
                      className="size-[136px] rounded-full object-cover"
                    />
                    <div className="space-y-4">
                      <div className="space-y-1.5">
                        <h3 className="text-xl/6 font-semibold">Dr Naomi</h3>
                        <p className="text-sm/6 text-[#4E5566]">
                          Entrepreneur & Designer • Founder of ShiftRide
                        </p>
                      </div>
                      <div className="flex gap-6">
                        {/* Rating */}
                        <div className="flex items-center gap-1.5">
                          <StarIcon className="size-5" />
                          <p className="text-sm/5 text-[#4E5566]">
                            <span className="font-medium">4.6 </span>Course
                            rating
                          </p>
                        </div>
                        {/* Courses */}
                        <div className="flex items-center gap-1.5">
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M10 17.5C14.1421 17.5 17.5 14.1421 17.5 10C17.5 5.85786 14.1421 2.5 10 2.5C5.85786 2.5 2.5 5.85786 2.5 10C2.5 14.1421 5.85786 17.5 10 17.5Z"
                              fill="#FF6636"
                              stroke="#FF6636"
                              strokeWidth="1.5"
                              strokeMiterlimit="10"
                            />
                            <path
                              d="M12.5 10L8.75 7.5V12.5L12.5 10Z"
                              fill="white"
                              stroke="white"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>

                          <p className="text-sm/5 text-[#4E5566]">
                            <span className="font-medium">01 </span>Courses
                          </p>
                        </div>
                      </div>
                      <p className="line-clamp-4 text-sm/5 text-[#6E7485]">
                        I&#39;m an entrepreneur & designer with a high passion
                        for building products of all sorts and seeing ideas come
                        to life. As a serial entrepreneur, I&#39;ve designed and
                        built projects in fields ranging from fashion to
                        technology.
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </TabsContent>
          <TabsContent
            value="review"
            className="flex w-full flex-col gap-10 p-px"
          >
            <div className="flex w-full flex-col gap-5">
              <h2 className="text-2xl font-semibold">Program Rating</h2>
              <div className="flex gap-6">
                <div className="border-gradient-to-t gradient-abyss-sea flex w-50 flex-col items-center justify-center gap-6 rounded-2xl bg-white py-8">
                  <strong className="text-5xl/[52px] font-semibold">4.8</strong>
                  <div className="flex flex-col items-center justify-center gap-3">
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((_, index) => (
                        <StarIcon key={index} className="size-5" />
                      ))}
                    </div>
                    <p className="text-sm/5 font-medium">Program Rating</p>
                  </div>
                </div>
                <div className="flex w-full flex-col gap-5">
                  <div className="flex gap-6">
                    <div className="flex items-center gap-1.5">
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((_, index) => (
                          <StarIcon
                            key={index}
                            className={cn(
                              "size-5",
                              index > 4 &&
                              "fill-none stroke-[#FD8E1F] stroke-[1.2px]"
                            )}
                          />
                        ))}
                      </div>
                      <span className="text-[#6E7485]">5 Star Rating</span>
                    </div>
                    <div className="flex grow items-center gap-4">
                      <Progress
                        className="h-2 grow bg-[#FFF2E5] [&_[data-state=indeterminate]]:rounded-full [&_[data-state=indeterminate]]:bg-[#FD8E1F]"
                        value={75}
                      />
                      <span className="w-9 text-sm/5 font-medium">75%</span>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="flex items-center gap-1.5">
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((_, index) => (
                          <StarIcon
                            key={index}
                            className={cn(
                              "size-5",
                              index > 3 &&
                              "fill-none stroke-[#FD8E1F] stroke-[1.2px]"
                            )}
                          />
                        ))}
                      </div>
                      <span className="text-[#6E7485]">4 Star Rating</span>
                    </div>
                    <div className="flex grow items-center gap-4">
                      <Progress
                        className="h-2 grow bg-[#FFF2E5] [&_[data-state=indeterminate]]:rounded-full [&_[data-state=indeterminate]]:bg-[#FD8E1F]"
                        value={21}
                      />
                      <span className="w-9 text-sm/5 font-medium">21%</span>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="flex items-center gap-1.5">
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((_, index) => (
                          <StarIcon
                            key={index}
                            className={cn(
                              "size-5",
                              index > 2 &&
                              "fill-none stroke-[#FD8E1F] stroke-[1.2px]"
                            )}
                          />
                        ))}
                      </div>
                      <span className="text-[#6E7485]">3 Star Rating</span>
                    </div>
                    <div className="flex grow items-center gap-4">
                      <Progress
                        className="h-2 grow bg-[#FFF2E5] [&_[data-state=indeterminate]]:rounded-full [&_[data-state=indeterminate]]:bg-[#FD8E1F]"
                        value={10}
                      />
                      <span className="w-9 text-sm/5 font-medium">3%</span>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="flex items-center gap-1.5">
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((_, index) => (
                          <StarIcon
                            key={index}
                            className={cn(
                              "size-5",
                              index > 1 &&
                              "fill-none stroke-[#FD8E1F] stroke-[1.2px]"
                            )}
                          />
                        ))}
                      </div>
                      <span className="text-[#6E7485]">2 Star Rating</span>
                    </div>
                    <div className="flex grow items-center gap-4">
                      <Progress
                        className="h-2 grow bg-[#FFF2E5] [&_[data-state=indeterminate]]:rounded-full [&_[data-state=indeterminate]]:bg-[#FD8E1F]"
                        value={3}
                      />
                      <span className="w-9 text-sm/5 font-medium">1%</span>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="flex items-center gap-1.5">
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((_, index) => (
                          <StarIcon
                            key={index}
                            className={cn(
                              "size-5",
                              index > 0 &&
                              "fill-none stroke-[#FD8E1F] stroke-[1.2px]"
                            )}
                          />
                        ))}
                      </div>
                      <span className="text-[#6E7485]">1 Star Rating</span>
                    </div>
                    <div className="flex grow items-center gap-4">
                      <Progress
                        className="h-2 grow bg-[#FFF2E5] [&_[data-state=indeterminate]]:rounded-full [&_[data-state=indeterminate]]:bg-[#FD8E1F]"
                        value={1}
                      />
                      <span className="w-9 text-nowrap text-sm/5 font-medium">
                        {"< 1%"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex w-full flex-col gap-5">
              <h2 className="text-2xl font-semibold">Learners Feedback</h2>
              <ul className="flex flex-col divide-y-2">
                {[1].map((_, index) => (
                  <li key={index} className="flex gap-4 py-5">
                    <Image
                      src={avatar}
                      alt="person"
                      width={40}
                      height={40}
                      className="size-10 rounded-full object-cover"
                    />
                    <div className="flex flex-col gap-3">
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-2 text-sm/4">
                          <span className="font-medium leading-5">
                            Dr. Tahami
                          </span>
                          <span className="text-[#6E7485]">•</span>
                          <span className="text-[#6E7485]">1 week ago</span>
                        </div>
                        <div className="flex">
                          {[1, 2, 3, 4, 5].map((_, index) => (
                            <StarIcon key={index} className="size-4" />
                          ))}
                        </div>
                      </div>
                      {/* Feedback */}
                      <p className="text-sm/5 text-[#4E5566]">
                        I appreciate the precise short videos (10 mins or less
                        each) because overly long videos tend to make me lose
                        focus. The instructor is very knowledgeable in Web
                        Design and it shows as he shares his knowledge. These
                        were my best 6 months of training. Thanks, Vako.
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </TabsContent>
        </Tabs>
      </section>

      <aside className="rounded-2xl h-max border border-[#3B86A4] bg-white xl:w-4/12 w-full divide divide-y-2 divide-[#9ACBEC]">

        {/* Course Price and Offers */}
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between text-2xl">
            <div>{program.program_info.price} Tokens
              {/* <del className="text-[#6E7485]">$26.00</del> */}
            </div>
            {/* <div className="text-[#21527C] text-sm bg-[#9ACBEC4D] bg-opacity-30 px-3 py-2">56% OFF</div> */}
          </div>
          {/* <div className="text-[#3B86A4] flex space-x-2 items-center">
            <AlarmClock />
            <span>2 days left at this price!</span>
          </div> */}
        </div>

        {/* Course Details */}
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm">
              <ClockIcon />
              <span>Course Duration</span>
            </div>
            <span className="text-[#6E7485] text-sm">15 Minutes</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm">
              <BaseLineMergeIcon />
              <span>Course Type</span>
            </div>
            <span className="text-[#6E7485] text-sm">{activityName != "" ? "Activity" : "Program"}</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm">
              <CategoryLightIcon />
              <span>Course Category</span>
            </div>
            <span className="text-[#6E7485] text-sm">Neurology</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm">
              <BarChartIcon />
              <span>Course Level</span>
            </div>
            <span className="text-[#6E7485] text-sm">{program.program_info.courseDifficulty}</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm">
              <UsersIcon />
              <span>Learners Enrolled</span>
            </div>
            <span className="text-[#6E7485] text-sm">{Math.floor(Math.random() * 10000)}</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm">
              <LanguageIcon />
              <span>Language</span>
            </div>
            <span className="text-[#6E7485] text-sm">Multilingual</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm">
              <LanguageIcon />
              <span>Platform</span>
            </div>
            <span className="text-[#6E7485] text-sm">3D Interactive (VR,PC)</span>
          </div>
        </div>

        {/* Enroll Section */}


        {/* Check if the user is enrolled in the course */}
        {!enrollmentStatus ? (
          <div className="p-6 space-y-4 flex flex-col items-center">
            <DropdownMenu>
              <DropdownMenuTrigger className="flex gap-4 rounded-lg bg-sea px-4 py-2.5 cursor-pointer text-white drop-shadow-md">
                <svg width="20" height="21" viewBox="0 0 20 21" fill="white" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9.99 0.5C4.47 0.5 0 4.98 0 10.5C0 16.02 4.47 20.5 9.99 20.5C15.52 20.5 20 16.02 20 10.5C20 4.98 15.52 0.5 9.99 0.5ZM16.92 6.5H13.97C13.657 5.26146 13.1936 4.0659 12.59 2.94C14.4141 3.568 15.9512 4.83172 16.92 6.5ZM10 2.54C10.83 3.74 11.48 5.07 11.91 6.5H8.09C8.52 5.07 9.17 3.74 10 2.54ZM2.26 12.5C2.1 11.86 2 11.19 2 10.5C2 9.81 2.1 9.14 2.26 8.5H5.64C5.56 9.16 5.5 9.82 5.5 10.5C5.5 11.18 5.56 11.84 5.64 12.5H2.26ZM3.08 14.5H6.03C6.35 15.75 6.81 16.95 7.41 18.06C5.58397 17.4354 4.04583 16.1708 3.08 14.5ZM6.03 6.5H3.08C4.04583 4.82918 5.58397 3.56457 7.41 2.94C6.80643 4.0659 6.34298 5.26146 6.03 6.5ZM10 18.46C9.17 17.26 8.52 15.93 8.09 14.5H11.91C11.48 15.93 10.83 17.26 10 18.46ZM12.34 12.5H7.66C7.57 11.84 7.5 11.18 7.5 10.5C7.5 9.82 7.57 9.15 7.66 8.5H12.34C12.43 9.15 12.5 9.82 12.5 10.5C12.5 11.18 12.43 11.84 12.34 12.5ZM12.59 18.06C13.19 16.95 13.65 15.75 13.97 14.5H16.92C15.9512 16.1683 14.4141 17.432 12.59 18.06ZM14.36 12.5C14.44 11.84 14.5 11.18 14.5 10.5C14.5 9.82 14.44 9.16 14.36 8.5H17.74C17.9 9.14 18 9.81 18 10.5C18 11.19 17.9 11.86 17.74 12.5H14.36Z" fill="white" />
                </svg>
                <span>Select Language</span>
                <ChevronIcon className="h-6 w-6 transition-transform group-data-[state=open]:rotate-180 stroke-white" />
              </DropdownMenuTrigger>

              <DropdownMenuContent className="font-midnight mt-2 w-36 rounded-lg border bg-white shadow-md">
                <DropdownMenuItem className="px-3 py-2">
                  Newest
                </DropdownMenuItem>
                <DropdownMenuItem className="px-3 py-2">
                  Oldest
                </DropdownMenuItem>
                <DropdownMenuSeparator className="h-px bg-[#E9ECEF]" />
                <DropdownMenuItem className="px-3 py-2">
                  Program
                </DropdownMenuItem>
                <DropdownMenuItem className="px-3 py-2">
                  Activity
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <form action={async () => {
              "use server"
              try {
                await HandleEnroll(body, programAndActivityName)
              } catch (error) {
                console.log(error);
              }
            }} className="w-full">
              <Button className="drop-shadow-mild bg-abyss py-3 w-full h-14 text-lg font-semibold rounded-2xl">
                Sign up Now!
              </Button>
            </form>
            <p className="rounded-full border border-stone-300 text-stone-800 font-semibold px-11 py-4">
              Gift Course
            </p>
            <p className="text-stone-700">
              <span className="font-semibold">Note: </span>
              Sign In and You will be directed to payment section!
            </p>
          </div>
        ) :
          <div className="p-6 space-y-4 flex flex-col items-center">
            <p>You are already enrolled!</p>
          </div>
        }

        {/* Course Includes */}
        <div className="space-y-3 p-6">
          <h3 className="text-stone-900 mb-3 font-medium">This course includes:</h3>

          <div className="text-[#3B86A4] flex space-x-2 items-center text-sm">
            <NotepadIcon />
            <span className="text-stone-700 font-normal">Multilingual course</span>
          </div>
          <div className="text-[#3B86A4] flex space-x-2 items-center text-sm">
            <ClockIcon />
            <span className="text-stone-700 font-normal">Lifetime access</span>
          </div>
          <div className="text-[#3B86A4] flex space-x-2 items-center text-sm">
            <StackIcon />
            <span className="text-stone-700 font-normal">100% online course</span>
          </div>
        </div>

        {/* Share Course */}
        <div className="space-y-4 p-6">
          <h3 className="text-stone-900 mb-3 font-medium">Share this course:</h3>
          {/* Course Share Buttons and ways */}
          <div className="flex space-x-2 flex-wrap sm:flex-nowrap gap-3 sm:gap-0">
            <Button className="bg-[#f5f7fa] rounded-2xl font-medium px-5 py-3.5 text-stone-700">
              <CopyIcon />
              <span>Copy link</span>
            </Button>
            <Button className="bg-[#f5f7fa] rounded-2xl font-medium px-5 py-3.5 text-stone-700">
              <LinkedInIcon />
            </Button>
            <Button className="bg-[#f5f7fa] rounded-2xl font-medium px-5 py-3.5 text-stone-700">
              <EnvelopeIcon />
            </Button>
            <Button className="bg-[#f5f7fa] rounded-2xl font-medium px-5 py-3.5 text-stone-700">
              <WhatsappIcon />
            </Button>
          </div>
        </div>
      </aside>
    </main >
  );
}
