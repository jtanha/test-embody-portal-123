"use server";

import Image from "next/image";

import { auth } from "@/auth";
import Button from "@/components/Button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/Collapsible";
import ChevronIcon from "@/components/icons/ChevronIcon";
import {
  BarChartIcon,
  BaseLineMergeIcon,
  CategoryLightIcon,
  ClockIcon,
  CopyIcon,
  LanguageIcon,
  NotepadIcon,
  StackIcon,
  UsersIcon,
} from "@/components/icons/CourseIcons";
import {
  EnvelopeIcon,
  LinkedInIcon,
  WhatsappIcon,
} from "@/components/icons/SocialIcons";
import StarIcon from "@/components/icons/StartIcon";
// import { ActivityInfoModel, PageSection } from "@/components/models/ActivityInfoModel";
import {
  ActivityInfoModel,
  PageSection,
  ProgramModel,
} from "@/components/models/ProgramModel";
import { Progress } from "@/components/Progress";
import { customFetch } from "@/components/providers/customFetch";
import avatar from "@/public/assets/avatars/jamal.png";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@radix-ui/react-tabs";
import React from "react";
import { cn } from "../../../../lib/utils";
import { redirect } from "next/navigation";
import { CourseEnrollCard } from "@/components/courses/CourseEnrollCard";
import CourseImage from "@/public/assets/courses/course.webp";
import VisitActivity from "@/components/pages/courses/[courseId]/Logic/VisitActivity";

export interface UserParticipate {
  userId?: string;
  programName: string | null;
  activityName?: string;
}

const handleStringArray = (value: string): JSX.Element => {
  return <p>{value}</p>;
};

const handleListObject = (value: object) => {
  return (
    <ul className="list-disc ps-4">
      {Object.values(value).map((item, index) => {
        if (typeof item === "string") {
          return <li key={index}>{item}</li>;
        } else {
          return <li key={index}>{handleObject(item)}</li>;
        }
      })}
    </ul>
  );
};

const handleKeyValueList = (value: object) => {
  let elements: JSX.Element[] = [];

  for (const [valueKey, valueValue] of Object.entries(value)) {
    elements.push(
      <li>
        <strong>{valueKey}: </strong>
        {valueValue}
      </li>
    );
  }

  return (
    <ul className="list-disc ps-4">{elements.map((element) => element)}</ul>
  );
};

const handleObject = (object: Object) => {
  const obj = Object.entries(object);
  const key = obj[0][0];
  const value = obj[0][1];

  let elements: JSX.Element[] = [];

  if (key !== "noHeader") {
    elements.push(<strong>{key}: </strong>);
  }

  if (Array.isArray(value)) {
    elements.push(handleListObject(value));
  } else {
    elements.push(handleKeyValueList(value));
  }

  return <React.Fragment>{elements.map((element) => element)}</React.Fragment>;
};

const isNumeric = (string) => /^[+-]?\d+(\.\d+)?$/.test(string);

export default async function ProgramDetailPage({
  params,
}: {
  params: { courseId: string };
}) {
  let programName = "";
  let activityName = "";

  let shortDesc = "";
  let thumbnail = "";

  const programAndActivityName = params.courseId;

  if (programAndActivityName && programAndActivityName.match("~")) {
    programName = programAndActivityName.split("~")[0];
    activityName = programAndActivityName.split("~")[1];
  } else if (programAndActivityName) {
    programName = programAndActivityName;
  }

  let body: UserParticipate = {
    programName: programName,
  };

  const session = await auth();
  if (session != null) {

    body.userId = session.user.uid;
  }

  const response = await customFetch(`/programs?programId=${programName}`);
  const program = response.program as ProgramModel;

  let page: PageSection[];

  if (activityName != "") {
    // Set the activity name for when the user wants to enroll in some activity
    body.activityName = activityName;

    const activityInfoData = await customFetch(
      "/activities?activityName=" + activityName
    );

    const acInfo = activityInfoData.activity as ActivityInfoModel;
    page = Object.values(acInfo.page);
    shortDesc = acInfo.description;
    thumbnail = acInfo.thumbnail;

    // Visit the activity
    await VisitActivity(activityName)

  } else {
    body.activityName = "All";
    shortDesc = program.program_info.description;
    thumbnail = program.program_info.thumbnail;
  }

  // Check if is enrolled
  let enrollmentStatus = false;
  if (
    body.userId != undefined &&
    body.programName != undefined &&
    body.activityName != undefined
  ) {
    const response = (await customFetch(
      "/user/enrollment-status",
      body
    )) as any;
    if (response?.exist) {
      enrollmentStatus = true;
    }
  } else {
    console.log(
      "Something was undefined when trying to get enrollment status!"
    );
  }

  return (
    <main className="flex flex-wrap overflow-hidden px-5 py-16 sm:flex-nowrap sm:px-10 xl:gap-6 xl:px-40">
      <section className="flex w-full flex-col gap-10 xl:w-8/12">
        <div className="flex flex-col gap-5 sm:gap-10">
          <h1 className="text-xl font-semibold mb-6 sm:text-3xl">
            {activityName != "" ? activityName : programName}
          </h1>
          <p className="text-md text-[#4E5566] sm:text-xl/8">
            Evaluation, Diagnosis, and Treatment of Alzheimer’s Dementia (Major
            Neurocognitive Disorder Due to Alzheimer’s Disease) and Minor
            Neurocognitive Disorder
            {shortDesc}
          </p>
          <div className="sx:flex-nowrap flex flex-wrap items-center justify-between">
            <div className="flex gap-x-10 sm:gap-3">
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
                <span className="h-[22px] text-xs text-[#6E7485] sm:text-sm">
                  Created by:
                </span>
                <p className="h-[22px] font-medium">
                  <span>Vako Shvili</span> • <span>Nima Tahami</span>
                </p>
              </div>
            </div>
            <div className="mt-5 flex items-center gap-2 sm:mt-0">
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
          <Image
            src={CourseImage}
            width={1039}
            height={700}
            alt="course"
            className="object-cover"
          />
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
              value="faculty"
              className="h-10 w-40 rounded-t-2xl pb-5 data-[state=active]:border-b-2 data-[state=active]:border-abyss data-[state=active]:bg-white data-[state=active]:text-sea"
            >
              Faculty
            </TabsTrigger>
            <TabsTrigger
              value="review"
              className="h-10 w-40 rounded-t-2xl pb-5 data-[state=active]:border-b-2 data-[state=active]:border-abyss data-[state=active]:bg-white data-[state=active]:text-sea"
            >
              Review
            </TabsTrigger>
          </TabsList>
          <TabsContent value="overview" className="flex flex-col gap-10">
            {<CMECourseProgramProfile />}
            {/* {page.map((pageSection, index) => {
              return (
                <div key={index} className="flex flex-col gap-4">
                  <h2 className="text-2xl">{pageSection.title}</h2>
                  {Object.values(pageSection.detail).map((part) => {
                    switch (typeof part) {
                      case "string":
                        return handleStringArray(part);
                      case "object":
                        return handleObject(part);
                      default:
                        console.log(part);
                        break;
                    }
                  })}
                </div>
              );
            })} */}
          </TabsContent>
          <TabsContent value="curriculum">
            <SecondSection />
          </TabsContent>
          <TabsContent value="faculty">
            <div className="flex flex-col *:py-4 divide-y">
              {/* Header Section */}
              <section className="gap-8">
                <h2 className="text-3xl font-bold mb-4">Dr. Matthew Macaluso</h2>
                <p className="text-lg font-semibold text-gray-600">Bee McWane Reid Professor & Endowed Chair in Mood Disorders</p>
                <p className="text-md text-gray-500">University of Alabama at Birmingham</p>
              </section>

              {/* Professional Overview Section */}
              <section className="gap-8">
                <p className="text-lg font-medium">
                  Dr. Matthew Macaluso is a distinguished psychiatrist specializing in mood disorders, psychopharmacology, and mental health research. He focuses on improving outcomes through innovative research and education.
                </p>
              </section>

              {/* Current Roles Section */}
              <section className="gap-8">
                <h3 className="text-xl font-semibold mb-6">Current Roles</h3>
                <ul className="list-disc pl-6 space-y-4">
                  <li>
                    <strong>Bee McWane Reid Professor & Endowed Chair in Mood Disorders</strong>
                    <div className="pl-4">
                      <p>Department of Psychiatry and Behavioral Neurobiology, UAB School of Medicine</p>
                      <ul className="list-disc pl-5">
                        <li>Leads research and educational programs focused on improving mental health outcomes.</li>
                      </ul>
                    </div>
                  </li>
                  <li>
                    <strong>Vice Chair for Clinical Affairs</strong>
                    <div className="pl-4">
                      <p>UAB Department of Psychiatry and Behavioral Neurobiology</p>
                      <ul className="list-disc pl-5">
                        <li>Oversees clinical operations, ensuring high-quality care across UAB’s psychiatry programs.</li>
                      </ul>
                    </div>
                  </li>
                  <li>
                    <strong>Clinical Director</strong>
                    <div className="pl-4">
                      <p>UAB Depression and Suicide Center</p>
                      <ul className="list-disc pl-5">
                        <li>Develops and implements innovative clinical strategies to address treatment-resistant depression and suicide prevention.</li>
                      </ul>
                    </div>
                  </li>
                </ul>
              </section>

              {/* Education & Certifications Section */}
              <section className="gap-8">
                <h3 className="text-xl font-semibold mb-6">Education and Training</h3>
                <ul className="list-disc pl-6 space-y-4">
                  <li>
                    <strong>Doctor of Osteopathy (DO)</strong>
                    <div className="pl-4">
                      <p>University of Medicine and Dentistry of New Jersey (now Rowan University), 2005</p>
                      <ul className="list-disc pl-5">
                        <li>Graduated with honors, emphasizing evidence-based psychiatric practices.</li>
                      </ul>
                    </div>
                  </li>
                  <li>
                    <strong>Residency Training</strong>
                    <div className="pl-4">
                      <ul className="list-disc pl-5">
                        <li>
                          University of Kansas School of Medicine-Wichita, 2009
                          <ul className="list-square pl-5">
                            <li>Focused on advanced psychopharmacology and treatment-resistant mental health disorders.</li>
                          </ul>
                        </li>
                        <li>Robert Wood Johnson Medical School, 2007</li>
                      </ul>
                    </div>
                  </li>
                  <li>
                    <strong>Fellowship</strong>
                    <div className="pl-4">
                      <p>
                        Psychopharmacology Research, <a href="https://www.kumc.edu" className="underline">University of Kansas Medical Center (KUMC)</a>, 2009
                      </p>
                      <ul className="list-disc pl-5">
                        <li>Mentored by Dr. Sheldon Preskorn, a leader in psychopharmacology research.</li>
                      </ul>
                    </div>
                  </li>
                </ul>
              </section>

              {/* Certifications Section */}
              <section className="gap-8">
                <h3 className="text-xl font-semibold mb-6">Certifications</h3>
                <ul className="list-disc pl-6 space-y-4">
                  <li>
                    <strong>Psychiatry</strong>
                    <div className="pl-4">
                      <p>
                        <a href="https://www.abpn.com" className="underline">American Board of Psychiatry and Neurology</a>, 2011
                      </p>
                      <ul className="list-disc pl-5">
                        <li>Recognized for clinical expertise in diagnosing and managing complex psychiatric conditions.</li>
                      </ul>
                    </div>
                  </li>
                </ul>
              </section>

              {/* Research and Academic Contributions Section */}
              <section>
                <h2 className="text-xl font-semibold mb-4">Research and Academic Contributions</h2>
                <p>Dr. Macaluso is a leader in psychiatric innovation, contributing significantly to the following areas:</p>
                <ul className="list-disc pl-6 space-y-4 mt-4">
                  <li>
                    <strong>Novel Treatment Development:</strong>
                    <ul className="list-disc pl-5">
                      <li>Designs and tests new pharmacological treatments and devices for mood disorders.</li>
                      <li>Provides clinicians with tools to critically evaluate and implement emerging therapies.</li>
                    </ul>
                  </li>
                  <li>
                    <strong>Psychiatric Education:</strong>
                    <ul className="list-disc pl-5">
                      <li>Developed programs that train psychiatrists in psychopharmacology and translational research.</li>
                      <li>Focused on integrating practical approaches to evidence-based medicine.</li>
                    </ul>
                  </li>
                  <li>
                    <strong>Publications:</strong>
                    <ul className="list-disc pl-5">
                      <li>Authored over 27 peer-reviewed journal articles, including landmark studies on combinatorial pharmacogenomics and treatment-resistant depression.</li>
                      <li>Frequently cited in psychiatric research, with contributions influencing clinical guidelines.</li>
                    </ul>
                  </li>
                </ul>
              </section>

              {/* Notable Grants and Clinical Trials Section */}
              <section>
                <h2 className="text-xl font-semibold mb-4">Notable Grants and Clinical Trials</h2>
                <p>Dr. Macaluso has secured and led groundbreaking clinical trials in partnership with leading organizations:</p>
                <ul className="list-disc pl-6 space-y-4 mt-4">
                  <li>
                    <strong>Esketamine for Treatment-Resistant Depression</strong> <span>(Janssen)</span>
                  </li>
                  <li>
                    <strong>Pharmacogenomic Testing and Personalized Medicine</strong> <span>(<a href="https://clinicaltrials.gov/ct2/show/NCT02215291" className="underline">GUIDED Trial</a>)</span>
                  </li>
                  <li>
                    <strong>Experimental Therapies for Anhedonia and Suicidal Ideation</strong> <span>(<a href="https://www.neuroxprime.com" className="underline">NeuroRx</a>, <a href="https://www.merck.com" className="underline">Merck</a>)</span>
                  </li>
                </ul>
                <p className="mt-4">These studies have provided critical insights into mental health treatments, offering new hope for patients with complex psychiatric conditions.</p>
              </section>

              {/* Teaching and Mentorship Section */}
              <section>
                <h2 className="text-xl font-semibold mb-4">Teaching and Mentorship</h2>
                <ul className="list-disc pl-6 space-y-4">
                  <li>
                    <strong>Courses:</strong>
                    <ul className="list-disc pl-5">
                      <li>Leads courses on psychopharmacology, mood disorders, and clinical psychiatry.</li>
                      <li>Engages with students through small-group discussions and case-based learning.</li>
                    </ul>
                  </li>
                  <li>
                    <strong>Graduate Committees:</strong>
                    <ul className="list-disc pl-5">
                      <li>Actively mentors doctoral candidates, providing expertise in research design and methodology.</li>
                    </ul>
                  </li>
                </ul>
              </section>

              {/* Select Publications Section */}
              <section>
                <h2 className="text-xl font-semibold mb-4">Select Publications</h2>
                <ol className="list-decimal pl-6">
                  <li>
                    <em>Challenges of Assessing Resident Competency in Well-Being: Development of the Psychiatry Milestones 2.0 Well-Being Subcompetency.</em> Academic Medicine, 2022.
                  </li>
                  <li>
                    <a href="https://link.springer.com/article/10.1007/s40596-021-01461-4" className="underline">
                      Psychiatry Milestones 2.0: Using the Supplemental Guide to Create a Shared Model of Professional Identity.
                    </a> Academic Psychiatry, 2021.
                  </li>
                  <li>
                    <em>Vortioxetine Versus Placebo for Major Depressive Disorder: Comprehensive Analysis.</em> Journal of Clinical Psychiatry, 2021.
                  </li>
                </ol>
              </section>

              {/* Research Highlights Section */}
              <section>
                <h2 className="text-xl font-semibold mb-4">Research Highlights</h2>
                <ul className="list-disc pl-6 space-y-4">
                  <li>
                    Pioneered the use of <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4485511/" className="underline">combinatorial pharmacogenomic testing</a> to predict patient response to psychotropic medications.
                  </li>
                  <li>
                    Conducted innovative trials on <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5561577/" className="underline">kappa-opioid receptor antagonists</a> and other experimental therapies.
                  </li>
                </ul>
              </section>

              {/* UAB Appointments Section */}
              <section>
                <h2 className="text-xl font-semibold mb-4">UAB Appointments</h2>
                <ul className="list-disc pl-6 space-y-4">
                  <li>
                    <strong>Senior Scientist</strong>
                    <ul className="list-disc pl-5 space-y-2">
                      <li>Comprehensive Neuroscience Center</li>
                      <li>Center for Clinical and Translational Science (CCTS)</li>
                    </ul>
                  </li>
                </ul>
              </section>

              {/* Key Focus Areas Section */}
              <section>
                <h2 className="text-xl font-semibold mb-4">Key Focus Areas</h2>
                <p>Dr. Macaluso&apos;s work bridges research and clinical practice, with a focus on:</p>
                <ul className="list-disc pl-6 space-y-4 mt-4">
                  <li>
                    <strong>Precision Psychiatry:</strong> Using data-driven approaches to tailor treatments for individual patients.
                  </li>
                  <li>
                    <strong>Early Diagnosis:</strong> Improving tools for the detection of mood disorders and cognitive impairments.
                  </li>
                  <li>
                    <strong>Educational Excellence:</strong> Equipping the next generation of psychiatrists with the skills and knowledge to transform mental health care.
                  </li>
                </ul>
              </section>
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
      <aside className="divide h-max w-full divide-y-2 divide-[#9ACBEC] rounded-2xl border border-[#3B86A4] bg-white xl:w-4/12">
        {/* Course Price and Offers */}
        <div className="space-y-4 p-6">
          <div className="flex items-center justify-between text-2xl">
            <div>
              {program.program_info.price} Credits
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
        <div className="space-y-4 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm">
              <ClockIcon />
              <span>Course Duration</span>
            </div>
            <span className="text-sm text-[#6E7485]">15 Minutes</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm">
              <BaseLineMergeIcon />
              <span>Course Type</span>
            </div>
            <span className="text-sm text-[#6E7485]">
              {activityName != "" ? "Activity" : "Program"}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm">
              <CategoryLightIcon />
              <span>Course Category</span>
            </div>
            <span className="text-sm text-[#6E7485]">Neurology</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm">
              <BarChartIcon />
              <span>Course Level</span>
            </div>
            <span className="text-sm text-[#6E7485]">
              {program.program_info.courseDifficulty}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm">
              <UsersIcon />
              <span>Learners Enrolled</span>
            </div>
            <span className="text-sm text-[#6E7485]">
              {Math.floor(Math.random() * 10000)}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm">
              <LanguageIcon />
              <span>Language</span>
            </div>
            <span className="text-sm text-[#6E7485]">Multilingual</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm">
              <LanguageIcon />
              <span>Platform</span>
            </div>
            <span className="text-sm text-[#6E7485]">
              3D Interactive (VR,PC)
            </span>
          </div>
        </div>

        {/* Enroll Section */}

        {/* Check if the user is enrolled in the course */}
        {!enrollmentStatus ? (
          <CourseEnrollCard activityName={activityName} programName={programName} userId={session?.user.uid} />
        ) : (
          <div className="flex flex-col items-center space-y-4 p-6">
            <p>You are already enrolled!</p>
          </div>
        )}

        {/* Course Includes */}
        <div className="space-y-3 p-6">
          <h3 className="mb-3 font-medium text-stone-900">
            This course includes:
          </h3>

          <div className="flex items-center space-x-2 text-sm text-[#3B86A4]">
            <NotepadIcon />
            <span className="font-normal text-stone-700">
              Multilingual course
            </span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-[#3B86A4]">
            <ClockIcon />
            <span className="font-normal text-stone-700">Lifetime access</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-[#3B86A4]">
            <StackIcon />
            <span className="font-normal text-stone-700">
              100% online course
            </span>
          </div>
        </div>

        {/* Share Course */}
        <div className="space-y-4 p-6">
          <h3 className="mb-3 font-medium text-stone-900">
            Share this course:
          </h3>
          {/* Course Share Buttons and ways */}
          <div className="flex flex-wrap gap-3 space-x-2 sm:flex-nowrap sm:gap-0">
            <Button className="rounded-2xl bg-[#f5f7fa] px-5 py-3.5 font-medium text-stone-700">
              <CopyIcon />
              <span>Copy link</span>
            </Button>
            <Button className="rounded-2xl bg-[#f5f7fa] px-5 py-3.5 font-medium text-stone-700">
              <LinkedInIcon />
            </Button>
            <Button className="rounded-2xl bg-[#f5f7fa] px-5 py-3.5 font-medium text-stone-700">
              <EnvelopeIcon />
            </Button>
            <Button className="rounded-2xl bg-[#f5f7fa] px-5 py-3.5 font-medium text-stone-700">
              <WhatsappIcon />
            </Button>
          </div>
        </div>
      </aside>
    </main>
  );
}



const CMECourseProgramProfile = () => {
  return (
    <>
      {/* Table of Contents */}
      <div className="">
        <h2 className="text-2xl font-semibold mb-4">Table of Contents</h2>
        <ul className="list-inside list-decimal font-semibold ps-8">
          <li>Overview</li>
          <li>Program Description</li>
          <li>Faculty Affiliation and Disclosure</li>
          <li>Learning Objectives</li>
          <li>Accreditation and Credit Information</li>
          <li>Support and Financial Disclosures</li>
          <li>Activity Instructions</li>
          <li>Evaluation and Feedback</li>
          <li>References</li>
        </ul>
      </div>

      {/* Main Section Heading */}
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">
        Evaluation, Diagnosis, and Treatment of Alzheimer&apos;s Disease and Mild Cognitive Impairment (MCI).
      </h2>

      {/* Overview Section */}
      <section className="">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Overview</h2>
        <p className=" leading-relaxed ps-8">
          This continuing education program provides healthcare professionals with the tools and knowledge to diagnose and manage Mild Cognitive Impairment (MCI), focusing on Alzheimer’s. Participants will gain practical insights into terminology, differential diagnoses, early detection, patient assessment, and personalized treatment planning, ensuring timely interventions and improved patient outcomes.
        </p>
        <div className="mt-4 ps-16">
          <p className=""><span className="font-bold">Target Audience</span>: Neurologists, Psychiatrists, Primary Care Clinicians, Registered Nurses (RNs), Family Physicians, Radiologists, and Residents.</p>
          <p className=""><span className="font-bold">Program Type</span>: Enduring CME activity (VR interactive) or (online interactive)</p>
          <p className=""><span className="font-bold">Release Date</span>: TBD</p>
          <p className=""><span className="font-bold">Expiration Date</span>: TBD</p>
        </div>
      </section>

      {/* Program Description Section */}
      <section className="">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Program Description</h2>
        <p className="ps-8 leading-relaxed ps">
          This program offers an engaging and interactive approach to diagnosing and managing Mild Cognitive Impairments, focusing on Alzheimer’s Disease. It aligns with key learning objectives, providing healthcare professionals with the knowledge and tools to address diagnostic challenges, implement early interventions, and develop patient-centered care plans.
        </p>
        <p className="ps-8 mt-4 leading-relaxed">
          Participants will learn practical strategies to enhance diagnostic accuracy, create personalized treatments, and communicate effectively with patients and caregivers. This course helps clinicians to provide timely, evidence-based care, ensuring improved outcomes for individuals with neurocognitive impairments, including Alzheimer’s Disease.
        </p>
        <h3 className="ps-12 text-xl font-semibold mb-6 mt-4">Key areas of focus include:</h3>
        <ul className="list-inside list-disc ps-16 mt-4">
          <li><span className="font-bold">Reviewing</span> critical terminology relevant to Alzheimer’s Disease and Mild Cognitive Disorder, fostering clarity in clinical discussions and documentation.</li>
          <li><span className="font-bold">Validated screening tools</span> like the Montreal Cognitive Assessment (MoCA) can be applied to detect neurocognitive decline at an early stage.</li>
          <li><span className="font-bold">Mastering differential diagnosis</span> techniques to distinguish between Alzheimer’s Disease and other neurocognitive impairment, ensuring accurate diagnosis.</li>
          <li><span className="font-bold">Developing comprehensive early identification, evaluation strategies, and individualized treatment</span> planning tailored to the patient’s cognitive condition.</li>
          <li><span className="font-bold">Enhancing patient assessment skills</span> to conduct thorough diagnostic evaluations that inform treatment decisions.</li>
          <li><span className="font-bold">Facilitating effective communication with patients and caregivers</span> to address diagnoses, treatment options, and available support services promotes patient engagement and shared decision-making.</li>
        </ul>
      </section>

      {/* Faculty Affiliation and Disclosure Section */}
      <section className="">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Faculty Affiliation and Disclosure</h2>
        <h3 className="text-xl font-semibold mb-6 ps-4">Presenters:</h3>
        <p className=" ps-8">
          Matthew Macaluso, DO<br />
          Department of Psychiatry, UAB Medicine<br />
          Bee McWane Reid Professor and Vice Chair of Clinical Affairs<br />
          Department of Psychiatry | Heersink School of Medicine<br />
          UAB | The University of Alabama at Birmingham
        </p>
        <h3 className="text-xl font-semibold mb-6 mt-4 ps-4">Relevant Relationships:</h3>
        <p className="ps-8">Lead Physicians Investigator</p>
        <p className="ps-8 mt-4">All conflicts of interest have been mitigated per ACCME guidelines.</p>
      </section>

      {/* Learning Objectives Section */}
      <section className="">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Learning Objectives</h2>
        <p className="ps-8">After this program, participants gain more knowledge in skills in the following areas:</p>
        <ul className="list-inside list-disc ps-8 mt-4">
          <li><span className="font-bold">Review</span> important terminology associated with Mild Cognitive Disorder.</li>
          <li><span className="font-bold">Understand</span> the differential diagnosis of Alzheimer’s Disease and Mild Cognitive Impairment (MCI).</li>
          <li><span className="font-bold">Develop</span> strategies for early identification, assessment, and treatment planning for patients with Alzheimer’s Disease and Mild Cognitive Impairment (MCI).</li>
          <li><span className="font-bold">Study</span> patient assessment methods and diagnostic evaluation procedures.</li>
          <li><span className="font-bold">Diagnose</span> patients with Alzheimer’s Disease and Mild Cognitive Impairment (MCI).</li>
          <li><span className="font-bold">Facilitate</span> prompt treatment initiation for patients with Mild Cognitive Impairment (MCI) or early-stage Alzheimer’s Disease.</li>
        </ul>
      </section>

      {/* Accreditation and Credit Information Section */}
      <section className="">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Accreditation and Credit Information</h2>
        <h3 className="text-xl font-semibold mb-6 ps-4">Accreditation:</h3>
        <p className="ps-8">
          The ACCME accredits the <span className="font-bold">Division of Continuing Medical Education,</span><br />
          UAB Medical Center | The University of Alabama at Birmingham.<br />
          UAB Medical Center will provide continuing medical education for physicians.
        </p>
        <h3 className="text-xl ps-4 font-semibold mt-4">Inquiries & Questions:</h3>
        <p className="ps-8">
          Ronan J. O’Brien, EdD, MBA, Director of Continuing Medical Education, UAB-Volker Hall, for questions and inquiries.<br />
          Email: <a href="mailto:ronan@uab.edu" className="text-blue-500">ronan@uab.edu</a><br />
          Office Phone: (205) 975-4735
        </p>
        <h3 className="text-xl font-semibold mb-6 mt-4 ps-4">Credit Designation:</h3>
        <p className="ps-8">
          Each activity is designated for <span className="font-bold">2.00 AMA PRA Category 2 Credit™</span>. The <span className="font-bold">ANCC</span> and <span className="font-bold">AAPA</span> accept certificates of participation for AMA PRA Category 2 Credit™.
        </p>
      </section>

      {/* Support and Financial Disclosures Section */}
      <section className="">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Support and Financial Disclosures</h2>
        <h3 className="text-xl ps-4 font-semibold">Support Statement:</h3>
        <p className="ps-8">No educational grant supports this activity.</p>
        <h3 className="text-xl ps-4 font-semibold mt-4">Unlabeled and Investigational Usage:</h3>
        <p className="ps-8">No endorsement.</p>
      </section>

      {/* Activity Instructions Section */}
      <section className="">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Activity Instructions</h2>
        <h3 className="text-xl ps-4 font-semibold">To Obtain Credit:</h3>
        <ul className="list-inside ps-8 list-decimal  mt-2">
          <li><span className="font-bold">Engage</span> and interact with the VR program and activities.</li>
          <li><span className="font-bold">Complete</span> the post-tests with a passing score.</li>
          <li><span className="font-bold">Submit</span> the evaluation form to receive a participation certificate.</li>
        </ul>
        <h3 className="text-xl ps-4 font-semibold mt-4">Credit Validity:</h3>
        <p className="ps-8">Activity available until December 31, 2025</p>
      </section>
    </>
  );
};

const SecondSection = () => {
  return (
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
  )
}