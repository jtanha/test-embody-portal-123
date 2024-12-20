import { Timestamp } from "firebase/firestore"

export interface QuizResultModel {
    spentTime: string
    userAnswer: string
    question: string
    correctAnswer: number
    resultTime: Timestamp
    confidence: string
}
