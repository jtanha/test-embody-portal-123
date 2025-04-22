import { DocumentReference, Timestamp } from "firebase/firestore"
// import { ActivityInfoModel } from "./ActivityInfoModel";

export interface ProgramModel {
    activities: string[],
    program_info: ProgramInfoModel
    pid: string;
    isDeleted: boolean;
}

export type PageSection = {
    title: string
    detail: Array<string | Map<string, string[] | Map<string, Map<string, string>>>>
}
export interface ProgramInfoModel {
    programName: string;
    credit: number;
    creditType: string;
    modality: string;
    category: string;
    language: string;
    level: string;
    duration: number;
    expires_at: Timestamp;
    shortDescription: string;
    description: string;
    overview: string;
    faculty: string;
    thumbnail: string;
    facultyName: string;
    created_at: Timestamp;
    updated_at: Timestamp;
}

export interface ActivityInfoModel {
    aid: string;
    name: string;
    program: DocumentReference;
    level: string;
    category: string;
    audiance: string;
    modality: string;
    shortDescription: string;
    description: string;
    faculty: string;
    credit: string;
    creditType: string;
    duration: string;
    language: string;
    overview: string;
    facultyName: string;
    thumbnail: string;
    curriculum: string;
    transcriptFile: string;
    created_at: Timestamp;
    updated_at: Timestamp;
    expires_at: Timestamp;
}

export interface Enrollments {
    program: string;
    activity?: string;
    createdAt: Timestamp;
    isDeleted: boolean;
    activityInfo?: ActivityInfoModel;
    programInfo: ProgramInfoModel;
    isSinglePlayer?: boolean
    startTime?: Timestamp;
    endTime?: Timestamp;
}

export interface GetProgramsResponseActivityInfo {
    title: string,
    shortDescription: string,
    thumbnail: string,
    category: string,
    credit: string,
}

export interface GetProgramsResponse extends ProgramModel {
    activitiesInfo: GetProgramsResponseActivityInfo[];
}