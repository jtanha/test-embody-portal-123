import { useEffect, useState } from "react";
import { FetchAdminEvents } from "@/components/Fetch/BaseQueries/FetchAdminEvents";
import { CertificateModel } from "@/components/models/CertificateModel";
import User from "@/components/models/UserModel";
import { customFetch } from "@/components/providers/customFetch";
import { getRandomColor } from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";
import { where } from "firebase/firestore";
import { EventTypes } from "@/components/models/EventsModel";

type FinishedCoursesChartConfig = { category: string; percent: number, fill: string };
type BorderedPieChartConfig = { name: string, value: number };
type BarChartConfig = { name: string, participated: number, finished: number };

export function useAdminResultsData() {
    const [totalCourses, setTotalCourses] = useState<number>(0);
    const [finishedCourses, setFinishedCourses] = useState<number>(0);
    const [finishedCoursesChartConfig, setFinishedCoursesChartConfig] = useState<FinishedCoursesChartConfig[]>([]);
    const [allUsers, setAllUsers] = useState<number>(0);
    const [learnersBasedOnDegree, setLearnersBasedOnDegree] = useState<BorderedPieChartConfig[]>([]);
    const [learnerSpecialty, setLearnerSpecialty] = useState<BorderedPieChartConfig[]>([]);
    const [learnerPracticeSetting, setLearnerPracticeSetting] = useState<BorderedPieChartConfig[]>([]);
    const [coursesOverview, setCoursesOverview] = useState<BarChartConfig[]>([]);
    const [YearsData, setYearsData] = useState<BorderedPieChartConfig[]>([]);

    const { data: events, isPending } = useQuery(FetchAdminEvents());

    useEffect(() => {
        const getResults = async () => {
            let tempEnrolled = 0;
            let tempBarChartConfigs: BarChartConfig[] = [];
            for (const event of events) {
                if (event.type === EventTypes.classroom) {
                    let attendeesLength = Object.keys(event.attendees).length

                    let doesEventExist = false;
                    for (const tempBarChartConfig of tempBarChartConfigs) {
                        if (tempBarChartConfig.name === event.programName) {
                            doesEventExist = true;
                            tempBarChartConfig.participated += attendeesLength;
                        }
                    }
                    if (!doesEventExist) {
                        tempBarChartConfigs.push({ name: event.programName, participated: attendeesLength, finished: 0 });
                    }
                    tempEnrolled += attendeesLength;
                }
            }
            setTotalCourses(tempEnrolled);


            const certificates = (await customFetch("/certificates"))
            const videoActivityCertificates = certificates.video_activity_certificates as CertificateModel[];
            const activityCertificates = certificates.activity_certificates as CertificateModel[];
            let tempTotalFinishedCoursesCount = 0;

            const tempfinishedCourses: CertificateModel[] = [].concat(activityCertificates).concat(videoActivityCertificates);
            let tempfinishedCoursesChartConfigs: FinishedCoursesChartConfig[] = [];
            for (const tempFinishedCourse of tempfinishedCourses) {
                if (tempBarChartConfigs.some(tempBarChartConfig => tempBarChartConfig.name === tempFinishedCourse.program_name)) {
                    tempTotalFinishedCoursesCount++;
                    let doesExist = false;
                    tempfinishedCoursesChartConfigs.forEach((tempfinishedCoursesChartConfig) => {
                        if (tempfinishedCoursesChartConfig.category === tempFinishedCourse.program_name) {
                            tempfinishedCoursesChartConfig.percent++;
                            doesExist = true;
                        }
                    })
                    if (!doesExist) {
                        tempfinishedCoursesChartConfigs.push({ category: tempFinishedCourse.program_name, percent: 1, fill: getRandomColor() });
                    }
                }
            }
            setFinishedCourses(tempTotalFinishedCoursesCount);
            for (const tempfinishedCoursesChartConfig of tempfinishedCoursesChartConfigs) {
                tempBarChartConfigs.forEach((tempBarChartConfig) => {
                    if (tempBarChartConfig.name == tempfinishedCoursesChartConfig.category) {
                        tempBarChartConfig.finished = tempfinishedCoursesChartConfig.percent;
                    }
                })
                tempfinishedCoursesChartConfig.percent = (tempfinishedCoursesChartConfig.percent / tempfinishedCourses.length) * 100;
            }
            setCoursesOverview(tempBarChartConfigs);
            setFinishedCoursesChartConfig(tempfinishedCoursesChartConfigs);
            const users = await User.query(where("role", "==", "user"));
            setAllUsers(users.size)
            let tempLearnersBasedOnDegree: BorderedPieChartConfig[] = [];
            let tempLearnersSpecialty: BorderedPieChartConfig[] = [];
            let tempPracticeSettings: BorderedPieChartConfig[] = [];
            let tempYearsInPractice: BorderedPieChartConfig[] = [];
            for (const [id, user] of users) {
                let doesDegreeExist = false;
                for (const degree of tempLearnersBasedOnDegree) {
                    if (degree.name == user.credentials) {
                        degree.value++;
                        doesDegreeExist = true;
                    }
                }
                if (!doesDegreeExist)
                    tempLearnersBasedOnDegree.push({ name: user.credentials, value: 1 });
                let doesSpecialtyExist = false;
                for (const specialty of tempLearnersSpecialty) {
                    if (specialty.name == user.medicalspecialties) {
                        specialty.value++;
                        doesSpecialtyExist = true;
                    }
                }
                if (!doesSpecialtyExist)
                    tempLearnersSpecialty.push({ name: user.medicalspecialties, value: 1 });
                let doesPracticeExist = false;
                for (const practice of tempPracticeSettings) {
                    if (practice.name == user.practicesetting) {
                        practice.value++;
                        doesPracticeExist = true;
                    }
                }
                if (!doesPracticeExist)
                    tempPracticeSettings.push({ name: user.practicesetting, value: 1 });
                let doesYearsInPracticeExist = false;
                for (const year of tempYearsInPractice) {
                    if (year.name == user.ypractice) {
                        year.value++;
                        doesYearsInPracticeExist = true;
                    }
                }
                if (!doesYearsInPracticeExist)
                    tempYearsInPractice.push({ name: user.ypractice, value: 1 });
            }
            setYearsData(tempYearsInPractice);
            setLearnersBasedOnDegree(tempLearnersBasedOnDegree);
            setLearnerSpecialty(tempLearnersSpecialty);
            setLearnerPracticeSetting(tempPracticeSettings);
        }
        if (events && !isPending) {
            getResults();
        }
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