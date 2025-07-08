import { DocumentData, DocumentReference, Timestamp } from "firebase/firestore";
export enum EventTypes {
    classroom = "classroom",
    presentation = "presentation",
    video = "video",
    simulation = "simulation",
}

export interface EventModel {
    eid?: string;
    type: EventTypes;
    title: string;
    description: string;
    startTime: Timestamp;
    endTime: Timestamp;
    createdAt: Timestamp;
    updatedAt: Timestamp;
    attendees: Map<string, DocumentReference<DocumentData, DocumentData>>;
    activityName: string;
    programName: string;
}

export interface EventsModel {
    eid: string;
    type: EventTypes;
    title: string;
    description: string;
    startTime: Timestamp;
    endTime: Timestamp;
    createdBy: string;
    hostId: string;
    createdAt: Timestamp;
    updatedAt: Timestamp;
    attendees: Map<string, DocumentReference<DocumentData, DocumentData>>;
    isDeleted: boolean;
    activity?: string;
    activityRef?: DocumentReference;
    program?: string;
    programRef?: DocumentReference;
}