import { TotalCoursesIcon, FinishedCoursesIcon, UnfinishedCoursesIcon } from "@/components/icons/dashboard/AdminResultIcons";

interface StatsCardsProps {
  totalCourses: number;
  finishedCourses: number;
}

export default function StatsCards({ totalCourses, finishedCourses }: StatsCardsProps) {
  return (
    <section className="flex w-full flex-wrap gap-4.5 sm:flex-nowrap">
      <div className="flex grow items-center gap-6 rounded-lg bg-sea px-8 py-5">
        <TotalCoursesIcon />
        <div className="space-y-2 font-semibold text-fog">
          <p className="text-sm">{totalCourses}</p>
          <p className="text-xs">Total Participate</p>
        </div>
      </div>

      <div className="flex grow items-center gap-6 rounded-lg bg-coral px-8 py-5">
        <FinishedCoursesIcon />
        <div className="space-y-2 font-semibold text-fog">
          <p className="text-sm">{finishedCourses}</p>
          <p className="text-xs">Finished Courses</p>
        </div>
      </div>

      <div className="flex grow items-center gap-6 rounded-lg bg-sea px-8 py-5">
        <UnfinishedCoursesIcon />
        <div className="space-y-2 font-semibold text-fog">
          <p className="text-sm">{totalCourses - finishedCourses}</p>
          <p className="text-xs">Unfinished Courses</p>
        </div>
      </div>
    </section>
  );
} 