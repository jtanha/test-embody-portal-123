import { Timestamp } from "firebase/firestore"
import { ActivityInfoModel } from "./ActivityInfoModel";

export interface ProgramModel {
    activities: string[],
    program_info: ProgramInfoModel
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
