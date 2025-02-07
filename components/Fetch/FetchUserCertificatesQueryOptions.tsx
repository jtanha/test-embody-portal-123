import { queryOptions } from "@tanstack/react-query";
import { customFetch } from "../providers/customFetch";
import { CertificateModel } from "../models/CertificateModel";

const FetchUserCertificatesQueryOptions = (userId: string) => {
    return queryOptions({
        queryKey: ["user-certificates", userId],
        queryFn: async () => {
            const fetchResult = await customFetch("/certificates/user", {
                userId: userId,
            });
            const activityCertificates = fetchResult.activity_certificates as CertificateModel[];
            return activityCertificates;
        },
    });
};

export default FetchUserCertificatesQueryOptions