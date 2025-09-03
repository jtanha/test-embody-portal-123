"use server";

import Image from "next/image";

import { auth } from "@/auth";
import Button from "@/components/Button";
import { Collapsible, CollapsibleTrigger } from "@/components/Collapsible";
import { CourseEnrollCard } from "@/components/courses/CourseEnrollCard";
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
} from "@/components/icons/CourseIcons";
import {
  EnvelopeIcon,
  LinkedInIcon,
  WhatsappIcon,
} from "@/components/icons/SocialIcons";
import StarIcon from "@/components/icons/StartIcon";
import {
  ActivityInfoModel,
  GetProgramsResponse,
  GetProgramsResponseActivityInfo,
} from "@/components/models/ProgramModel";
import VisitActivity from "@/components/pages/courses/[courseId]/Logic/VisitActivity";
import { Progress } from "@/components/Progress";
import { customFetch } from "@/components/providers/customFetch";
import Doc from "@/public/assets/avatars/math.jpg";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@radix-ui/react-tabs";
import DOMPurify from "isomorphic-dompurify";
import React from "react";
import { cn } from "../../../../lib/utils";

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

  const response = await customFetch(`/programs/v2?programName=${programName}`);

  const program = response.data.program as GetProgramsResponse;

  // let page: PageSection[];
  let overview: string;
  let activityCurriculum: string = "";
  let faculty: string = "";
  let title: string = "";
  let activityInfo: ActivityInfoModel | null = null;

  if (activityName != "") {
    // Set the activity name for when the user wants to enroll in some activity
    body.activityName = activityName;

    const activityInfoData = await customFetch(
      "/activities?activityName=" + activityName
    );

    const acInfo = activityInfoData.activity as ActivityInfoModel;
    activityInfo = acInfo;
    console.log(activityInfo);
    

    if (acInfo?.overview != undefined) {
      // overview = Object.values(acInfo.overview);
      overview = acInfo.overview;
    }
    shortDesc = acInfo?.description;
    thumbnail = acInfo?.thumbnail;
    activityCurriculum = acInfo?.curriculum;
    faculty = acInfo?.faculty;
    title = acInfo?.name;

    // Visit the activity
    await VisitActivity(activityName);
  } else {
    body.activityName = "All";
    shortDesc = program.program_info.description;
    thumbnail = program.program_info.thumbnail;
    title = program.program_info.programName;
    faculty = program.program_info.faculty;
    overview = program.program_info.overview;
  }
  
  // Check if is enrolled
  let enrollmentStatus = false;
  if (
    body.userId != undefined &&
    body.programName != undefined &&
    body.activityName != undefined
  ) {
    if (activityName != "") {
      const response = (await customFetch("/user/enrollment-status/activity", {
        userId: body.userId,
        activityId: activityInfo.aid,
        programId: program.pid,
      })) as any;
      if (response?.status == true && response?.data.exist) {
        enrollmentStatus = true;
      }
    } else {
      const response = (await customFetch("/user/enrollment-status/program", {
        userId: body.userId,
        programId: program.pid,
      })) as any;
      if (response?.status == true && response?.data.exist) {
        enrollmentStatus = true;
      }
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
          <h1 className="mb-6 text-xl font-semibold sm:text-3xl">{title}</h1>
          <p className="text-md text-[#4E5566] sm:text-xl/8">{shortDesc}</p>
        </div>
        <div className="border-gradient-to-t gradient-abyss-sea w-ful relative h-fit overflow-clip rounded-2xl">
          <Image
            src={thumbnail}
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
            <div
              className="tinymce"
              dangerouslySetInnerHTML={{
                __html: DOMPurify.sanitize(overview),
              }}
            />
          </TabsContent>

          <TabsContent value="curriculum">
            {activityName != "" ? (
              <div
                className="tinymce"
                dangerouslySetInnerHTML={{
                  __html: DOMPurify.sanitize(activityCurriculum),
                }}
              />
            ) : (
              <SecondSection activities={program.activitiesInfo} />
            )}
          </TabsContent>

          <TabsContent value="faculty">
            <section
              className="tinymce"
              dangerouslySetInnerHTML={{
                __html: DOMPurify.sanitize(faculty),
              }}
            />
          </TabsContent>

          <TabsContent
            value="review"
            className="flex w-full flex-col gap-10 p-px"
          ></TabsContent>
        </Tabs>
      </section>

      <aside className="divide h-max w-full divide-y-2 divide-[#9ACBEC] rounded-2xl border border-[#3B86A4] bg-white xl:w-4/12">
        {/* Course Price and Offers */}
        <div className="space-y-4 p-6">
          <div className="flex flex-col text-2xl">
            {/* <span>
              {program.program_info.price} Credits
            </span> */}
            <span>Credit:</span>
            <div className="ms-2 mt-2 flex flex-col border-l-2 border-stone-400 ps-2 text-sm">
              {activityName != "" ? (
                <span>Activity: {activityInfo.credit}</span>
              ) : (
                <span>Program: {program.program_info.credit}</span>
              )}
              <span>
                Type:
                {activityName != "" ? (
                  <span>Activity: {activityInfo.creditType}</span>
                ) : (
                  <span>Program: {program.program_info.creditType}</span>
                )}
              </span>
            </div>
          </div>
        </div>

        {/* Course Details */}
        <div className="space-y-4 p-6">
          {/* MultiSection Detail */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm">
                <ClockIcon />
                <span>Duration</span>
              </div>
            </div>
            <div className="ms-2 flex flex-col border-l-2 border-stone-400 ps-2 text-sm text-[#6E7485]">
              {activityName != "" ? (
                <span>Activity: {activityInfo.duration} minutes</span>
              ) : (
                <span>Program: {program.program_info.duration} minutes</span>
              )}
            </div>
          </div>

          {/* Detail */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm">
              <BaseLineMergeIcon />
              <span>Course Type</span>
            </div>
            <span className="text-sm text-[#6E7485]">
              {activityName != "" ? "Activity" : "Program"}
            </span>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2 text-sm">
              <CategoryLightIcon />
              <span>Course Category</span>
            </div>
            <div className="ms-2 mt-2 flex flex-col border-l-2 border-stone-400 ps-2 text-sm text-[#6E7485]">
              <span>
                {activityName != ""
                  ? activityInfo.category
                  : program.program_info.category}
              </span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm">
              <BarChartIcon />
              <span>Course Level</span>
            </div>
            <span className="text-sm text-[#6E7485]">
              {activityName != ""
                ? activityInfo.level
                : program.program_info.level}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm">
              <LanguageIcon />
              <span>Language</span>
            </div>
            <span className="text-sm text-[#6E7485]">
              {activityName != ""
                ? activityInfo.language
                : program.program_info.language}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm">
              <LanguageIcon />
              <span>Modality</span>
            </div>
            <span className="text-sm text-[#6E7485]">
              {activityName != ""
                ? activityInfo.modality
                : program.program_info.modality}
            </span>
          </div>

          {/* MultiSection Detail */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm">
                <ClockIcon />
                <span>Physician Investigator (PI)</span>
              </div>
            </div>
            <div className="ms-2 flex flex-col border-l-2 border-stone-400 ps-2 text-sm text-[#6E7485]">
              <span>
                Name:{" "}
                {activityName != ""
                  ? activityInfo.facultyName
                  : program.program_info.facultyName}
              </span>
            </div>
          </div>
        </div>

        {/* Enroll Section */}

        {/* Check if the user is enrolled in the course */}
        {!enrollmentStatus ? (
          <CourseEnrollCard
            programId={program.pid}
            activityId={activityInfo?.aid}
            userId={session?.user.uid}
          />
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

const SecondSection = ({
  activities,
}: {
  activities: GetProgramsResponseActivityInfo[];
}) => {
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
              {activities.length} Activities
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

            <span className="text-sm/6 text-[#4E5566]">1h 12m</span>
          </div>
        </div>
      </div>
      <div className="gradient-abyss-sea border-gradient-to-t divide-y rounded-2xl bg-white p-px [&_button]:z-10">
        {activities.map((activity, index) => (
          <CurriculumSection key={index} activity={activity.title} />
        ))}
      </div>
    </div>
  );
};

function CurriculumSection({ activity }: { activity: string }) {
  return (
    <Collapsible className="flex flex-col rounded-t-2xl data-[state=open]:pb-4">
      {/* Heading */}
      <CollapsibleTrigger className="group flex items-center justify-between p-5">
        <div className="flex gap-2">
          <ChevronIcon className="h-6 w-6 transition-transform group-data-[state=open]:rotate-180" />
          <h3 className="text-lg font-medium uppercase">{activity}</h3>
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

          {/* <span className="text-sm/6 text-[#4E5566]">12m - 15m</span> */}
        </div>
      </CollapsibleTrigger>
      {/* <CollapsibleContent className="flex flex-col px-6">

      </CollapsibleContent> */}
    </Collapsible>
  );
}

function Reviews() {
  return (
    <>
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
                        index > 4 && "fill-none stroke-[#FD8E1F] stroke-[1.2px]"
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
                        index > 3 && "fill-none stroke-[#FD8E1F] stroke-[1.2px]"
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
                        index > 2 && "fill-none stroke-[#FD8E1F] stroke-[1.2px]"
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
                        index > 1 && "fill-none stroke-[#FD8E1F] stroke-[1.2px]"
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
                        index > 0 && "fill-none stroke-[#FD8E1F] stroke-[1.2px]"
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
                src={Doc}
                alt="person"
                width={40}
                height={40}
                className="size-10 rounded-full object-cover"
              />
              <div className="flex flex-col gap-3">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-sm/4">
                    <div className="flex flex-col">
                      <span className="font-medium leading-5">
                        Dr. Matthew Macaluso
                      </span>
                      <span className="text-xs">
                        Bee McWane Reid Professor & Endowed Chair in Mood
                        DisordersVice Chair for Clinical Affairs, UAB Department
                        of Psychiatry and Behavioral Neurobiology
                      </span>
                    </div>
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
                  As the lead physician investigator of this inaugural CME
                  program, I have found the experience inspiring and
                  transformative. Presenting topics such as Alzheimer’s
                  dementia, early diagnosis, and biomarker advancements through
                  VR is driving innovation in immersive, lifelong medical
                  education and holds the potential to revolutionize how complex
                  clinical concepts are taught and understood.
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
