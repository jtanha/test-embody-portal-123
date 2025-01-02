import { customFetch } from "@/components/providers/customFetch";

export default async function VisitActivity(activityName: string){
    
    const activityVisitResponse = await customFetch("/activities/visit", {
        activityName: activityName
    })

    console.log(activityVisitResponse);
    
}