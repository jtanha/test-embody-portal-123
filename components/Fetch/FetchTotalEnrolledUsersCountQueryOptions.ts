import { queryOptions } from "@tanstack/react-query";
import { EventsModel } from "../models/EventsModel";
import { customFetch } from "../providers/customFetch";

const FetchTotalEnrolledUsersCountQueryOptions = () => {
    return queryOptions({
        queryKey: ["total-enrolled-Users-count"],
        queryFn: FetchTotalEnrolledUsersCount,
    });
};

export default FetchTotalEnrolledUsersCountQueryOptions

const FetchTotalEnrolledUsersCount = async () => {
    // Get Total Courses using FetchAdminEvents
    const events = (await customFetch("/event/list")).events as EventsModel[];
    let tempEnrolled = 0;

    // Add to participants
    for (const event of events) {
        if (event.program != undefined) {
            let attendeesLength = Object.values(event.attendees).length

            tempEnrolled += attendeesLength;
        }
    }

    return tempEnrolled;
}