import { Timestamp } from "firebase/firestore"

export const getConfidence = (level:string) => {
    switch (level) {
        case "1":
            return "I'm Guessing"
        case "2":
            return "I think"
        case "3":
            return "I'm Sure"
        default:
            return "Not Defined"
    }
}

export interface QuizResultModel {
    spentTime: string
    userAnswer: string
    question: string
    correctAnswer: number
    resultTime: Timestamp
    confidence: string
}
