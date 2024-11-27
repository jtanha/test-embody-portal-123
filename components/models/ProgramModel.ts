import { Timestamp } from "firebase/firestore"
// import { ActivityInfoModel } from "./ActivityInfoModel";

export interface ProgramModel {
    dateTime: MomentInput
    dateTime(dateTime: any): unknown
    activities: string[],
    program_info: ProgramInfoModel
}

export type PageSection = {
    title: string
    detail: Array<string | Map<string, string[] | Map<string, Map<string, string>>>>
}

export interface ActivityInfoModel{
    activityName: string
    courseRequirements: string
    description: string
    difficultyLevel: string
    instructorName: string
    faculty_name: string
    estimated_time: string
    educational_focus_type: string
    credit_type: string
    available_credit: string
    accreditationInformation: string
    position_title: string
    program_type: string
    thumbnail: string
    page: Map<string, PageSection>
    price: string
    programName: string
    targetAudience: string
}

export interface ProgramInfoModel {
    audiance: string,
    courseDifficulty: string,
    description: string,
    instructorName: string,
    programName: string,
    price: number,
    requirements: string
    thumbnail: string
}

export interface Enrollments {
    program: string;
    activity?: string;
    activityCollection: string;
    createdAt: Timestamp;
    isDeleted: boolean;
    activityInfo?: ActivityInfoModel;
    programInfo: ProgramInfoModel;
}
