import { QuizResultModel } from "@/components/models/QuizResultModel";
import { customFetch } from "@/components/providers/customFetch";
import { OveralQuizScoresHorizentalBarChartData } from "../Components/OveralQuizScoresHorizentalBarChart";


export default async function getQuizes(courseName: string, userId: string) {

    let barChartDataArray: OveralQuizScoresHorizentalBarChartData[] = []

    const preTest = await getQuizCorrectAndWrongCount(userId, courseName, "PreTest")
    const midTest = await getQuizCorrectAndWrongCount(userId, courseName, "MidTest")
    const postTest = await getQuizCorrectAndWrongCount(userId, courseName, "PostTest")

    if (preTest.correctCount != 0 || preTest.wrongCount != 0) {
        barChartDataArray.push({
            name: "PreTest",
            correct: preTest.correctCount,
            wrong: preTest.wrongCount
        })
    }

    if (midTest.correctCount != 0 || midTest.wrongCount != 0) {
        barChartDataArray.push({
            name: "MidTest",
            correct: midTest.correctCount,
            wrong: midTest.wrongCount
        })
    }

    if (postTest.correctCount != 0 || postTest.wrongCount != 0) {
        barChartDataArray.push({
            name: "PostTest",
            correct: postTest.correctCount,
            wrong: postTest.wrongCount
        })
    }

    return barChartDataArray;
}

async function getQuizCorrectAndWrongCount(userId: string, courseName: string, testType: string) {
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

    if (quizResults != null && quizResults != undefined) {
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