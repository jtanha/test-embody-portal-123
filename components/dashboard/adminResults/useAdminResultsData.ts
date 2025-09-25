// components/dashboard/adminResults/useAdminResultsData.ts
import { FetchAdminEvents } from "@/components/Fetch/BaseQueries/FetchAdminEvents";
import { CertificateModel } from "@/components/models/CertificateModel";
import { EventTypes } from "@/components/models/EventsModel";
import User from "@/components/models/UserModel";
import { customFetch } from "@/components/providers/customFetch";
import { getRandomColor } from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";
import { where } from "firebase/firestore";
import { useEffect, useState } from "react";

// Types
type FinishedCoursesChartConfig = {
  category: string;
  percent: number;
  fill: string;
};
type BorderedPieChartConfig = { name: string; value: number };
type BarChartConfig = { name: string; participated: number; finished: number };

// --------------------- Helpers ---------------------

// 1) Get programs and map pid -> program
async function fetchProgramsMap() {
  const resp = await customFetch("/programs/all/v3");
  const programsList = resp?.data?.programs ?? resp?.programs ?? resp ?? [];

  const pidToProgram = new Map<string, any>();
  for (const p of programsList) {
    if (!p) continue;
    const pid = p.pid ?? p.id;
    if (pid) {
      pidToProgram.set(pid, p);
    }
  }
  return { programsList, pidToProgram };
}

// 2) Build base courses overview from programs + events
function buildCoursesOverview(
  programs: any[],
  events: any[]
): { barMap: Map<string, BarChartConfig>; totalAttendees: number } {
  const barMap = new Map<string, BarChartConfig>();
  let totalAttendees = 0;

  for (const p of programs) {
    const name = p?.program_info?.programName ?? "Unknown Program";
    barMap.set(name, { name, participated: 0, finished: 0 });
  }

  for (const event of events) {
    if (
      ![EventTypes.classroom, EventTypes.simulation, EventTypes.video].includes(
        event.type
      )
    )
      continue;

    const programName = event.programName ?? event.activityName;
    if (!programName) continue;

    const attendeesLength = event.attendees
      ? Object.keys(event.attendees).length
      : 0;

    totalAttendees += attendeesLength;

    if (barMap.has(programName)) {
      barMap.get(programName)!.participated += attendeesLength;
    }
  }

  return { barMap, totalAttendees };
}

// 3) Apply certificates to mark finished
function applyCertificatesToCourses(
  barMap: Map<string, BarChartConfig>,
  certificates: CertificateModel[]
) {
  for (const cert of certificates) {
    const programName = cert.program_name;
    if (!programName) continue;

    if (barMap.has(programName)) {
      barMap.get(programName)!.finished += 1;
    }
  }
}

// کمکی: هر مقداری را به آرایهٔ رشته تبدیل می‌کند
function asStringArray(v: unknown, fallback = "Unknown"): string[] {
  if (Array.isArray(v)) return v.map((x) => String(x));
  if (v === undefined || v === null || v === "") return [fallback];
  return [String(v)];
}

// 4) Aggregate user statistics
async function aggregateUsersData() {
  const users = await User.query(where("role", "==", "user"));

  const degree: BorderedPieChartConfig[] = [];
  const specialty: BorderedPieChartConfig[] = [];
  const practice: BorderedPieChartConfig[] = [];
  const years: BorderedPieChartConfig[] = [];

  const increment = (arr: BorderedPieChartConfig[], key: string) => {
    const found = arr.find((x) => x.name === key);
    if (found) found.value++;
    else arr.push({ name: key, value: 1 });
  };

  for (const [, user] of users) {
    const org = user.orgFields ?? {};

    // از orgFields بخوان؛ اگر آرایه بود، تک‌تک آیتم‌ها شمرده شوند
    for (const k of asStringArray(org.credentials, "Unknown")) {
      increment(degree, k);
    }
    for (const k of asStringArray(org.medicalspecialties, "Unknown")) {
      increment(specialty, k);
    }
    for (const k of asStringArray(org.practicesetting, "Unknown")) {
      increment(practice, k);
    }
    for (const k of asStringArray(org.ypractice, "Unknown")) {
      increment(years, k);
    }
  }

  return { usersCount: users.size, degree, specialty, practice, years };
}

// --------------------- Hook ---------------------

export function useAdminResultsData() {
  const [totalCourses, setTotalCourses] = useState<number>(0);
  const [finishedCourses, setFinishedCourses] = useState<number>(0);
  const [finishedCoursesChartConfig, setFinishedCoursesChartConfig] = useState<
    FinishedCoursesChartConfig[]
  >([]);
  const [allUsers, setAllUsers] = useState<number>(0);
  const [learnersBasedOnDegree, setLearnersBasedOnDegree] = useState<
    BorderedPieChartConfig[]
  >([]);
  const [learnerSpecialty, setLearnerSpecialty] = useState<
    BorderedPieChartConfig[]
  >([]);
  const [learnerPracticeSetting, setLearnerPracticeSetting] = useState<
    BorderedPieChartConfig[]
  >([]);
  const [coursesOverview, setCoursesOverview] = useState<BarChartConfig[]>([]);
  const [YearsData, setYearsData] = useState<BorderedPieChartConfig[]>([]);

  const { data: events, isPending } = useQuery(FetchAdminEvents());

  useEffect(() => {
    const getResults = async () => {
      // 1) programs
      const { programsList } = await fetchProgramsMap();

      // 2) overview base
      const { barMap, totalAttendees } = buildCoursesOverview(
        programsList,
        events ?? []
      );

      // 3) certificates
      const certResp = await customFetch("/certificates");
      const certificates: CertificateModel[] = [
        ...(certResp?.activity_certificates ?? []),
        ...(certResp?.video_activity_certificates ?? []),
      ];

      applyCertificatesToCourses(barMap, certificates);
      const { usersCount, degree, specialty, practice, years } =
        await aggregateUsersData();

      // 4) set course states
      const coursesArr = Array.from(barMap.values());
      setCoursesOverview(coursesArr);
      setTotalCourses(totalAttendees);

      setFinishedCourses(coursesArr.reduce((s, c) => s + c.finished, 0));

      // 5) chart config for finished
      const finishedChart = certificates.reduce<FinishedCoursesChartConfig[]>(
        (acc, cert) => {
          // فقط certificateهایی که برنامه‌شان در programsList هست
          const programExists = programsList.some(
            (p) =>
              (p.program_info?.programName ?? "Unknown Program") ===
              cert.program_name
          );
          if (!programExists) return acc;

          const existing = acc.find((a) => a.category === cert.program_name);
          if (existing) existing.percent++;
          else
            acc.push({
              category: cert.program_name,
              percent: 1,
              fill: getRandomColor(),
            });
          return acc;
        },
        []
      );

      // normalize percent
      const totalFinished = finishedChart.reduce(
        (sum, c) => sum + c.percent,
        0
      );
      finishedChart.forEach((c) => {
        c.percent = totalFinished ? (c.percent / totalFinished) * 100 : 0;
      });

      setFinishedCoursesChartConfig(finishedChart);

      // 6) users
      setAllUsers(usersCount);
      setLearnersBasedOnDegree(degree);
      setLearnerSpecialty(specialty);
      setLearnerPracticeSetting(practice);
      setYearsData(years);
    };

    if (events && !isPending) getResults();
  }, [events, isPending]);

  return {
    totalCourses,
    finishedCourses,
    finishedCoursesChartConfig,
    allUsers,
    learnersBasedOnDegree,
    learnerSpecialty,
    learnerPracticeSetting,
    coursesOverview,
    YearsData,
  };
}
