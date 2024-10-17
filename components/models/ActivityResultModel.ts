import { Timestamp } from "firebase-admin/firestore";

export interface QuizResultModel {
    spentTime: string;
    userAnswer: string;
}

export interface ActivityResultModel {
    activity_name: string;
    program_name: string;
    user_id: string;
    organization: string;
    activity_total_spent_time: string;
    result_time: Timestamp
    quiz_result: Map<string, QuizResultModel>
}