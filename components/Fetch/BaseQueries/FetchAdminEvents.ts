import { queryOptions, useQuery } from "@tanstack/react-query";
import { customFetch } from "../../providers/customFetch";
import { QueryKeys } from "../utils/QueryKeys";
import { EventModel } from "@/components/models/EventsModel";

export const FetchAdminEvents = () => {
    return queryOptions({
        queryKey: QueryKeys.adminEvents,
        queryFn: async () => {
            const events = (await customFetch("/event/list")).events as EventModel[];
            return events;
        },
    });
};