import { Timestamp } from "firebase/firestore"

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

export interface ActivityInfoModel {
    activityName: string,
    courseRequirements: string,
    description: string,
    difficultyLevel: string,
    instructorName: string,
    price: string
    programName: string
    targetAudience: string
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
