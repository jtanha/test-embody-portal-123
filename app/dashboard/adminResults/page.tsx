"use client";
import {
  StatsCards,
  FinishedCoursesBarChart,
  FinishedCoursesPieChart,
  LearnerDemographics,
  PracticeSection,
  ComingSoonSection,
} from "@/components/dashboard/adminResults";
import { useAdminResultsData } from "@/components/dashboard/adminResults/useAdminResultsData";

export default function AdminResultsPage() {
  const {
    totalCourses,
    finishedCourses,
    finishedCoursesChartConfig,
    allUsers,
    learnersBasedOnDegree,
    learnerSpecialty,
    learnerPracticeSetting,
    coursesOverview,
    YearsData,
  } = useAdminResultsData();

  return (
    <main className="xm:px-16 w-full flex max-h-dvh flex-col gap-6 overflow-y-scroll px-5 py-8">
      <div className="flex flex-wrap gap-4 sm:flex-nowrap">
        <div className="flex w-full flex-col gap-6">
          {/* Stats */}
          <StatsCards totalCourses={totalCourses} finishedCourses={finishedCourses} />

          {/* Finished Courses Bar Chart */}
          <FinishedCoursesBarChart coursesOverview={coursesOverview} />
        </div>
        {/* Finished Courses Pie Chart */}
        <FinishedCoursesPieChart finishedCoursesChartConfig={finishedCoursesChartConfig} />
      </div>

      {/* Learner Demographics */}
      <LearnerDemographics 
        allUsers={allUsers}
        learnersBasedOnDegree={learnersBasedOnDegree}
        learnerSpecialty={learnerSpecialty}
      />

      {/* Practice Settings Charts */}
      <PracticeSection 
        learnerPracticeSetting={learnerPracticeSetting}
        YearsData={YearsData}
      />

      {/* Coming Soon Section */}
      <ComingSoonSection />
      
      <div className="h-fit w-full bg-white"></div>
    </main>
  );
}
