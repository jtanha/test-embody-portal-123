import { QuizResultModel } from "@/components/models/QuizResultModel";
import { customFetch } from "@/components/providers/customFetch";

export default async function getQuizCorrectAndWrongCount(userId: string, courseName: string, testType: string) {
    let link = "";
    let body = {};

    let correctCount = 0;
    let wrongCount = 0;

    body = {
        userId: userId,
        testType: testType,
        activityName: courseName,
    }

    link = "/user/activity-test-and-results"

    const quizResults = (await customFetch(link, body))

    if (quizResults != null) {
        if ((quizResults.quizes as QuizResultModel[]).length > 0) {
            for (const result of quizResults.quizes as QuizResultModel[]) {
                if (result.correctAnswer == parseInt(result.userAnswer)) {
                    correctCount++;
                } else {
                    wrongCount++;
                }
            }
        }
    }

    return { correctCount, wrongCount }
}