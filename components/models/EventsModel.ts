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