import { Dispatch, SetStateAction } from "react";
export const organizationOptions =
    [
        "Academic Medical Center",
        "Medical School",
        "Teaching Hospital",
        "Community Hospital",
        "Private Practice",
        "Group Practice",
        "Specialty Clinic",
        "Pharmaceutical Company",
        "Biotechnology Company",
        "Medical Device Company",
        "CDC (Government Agency)",
        "NIH (Government Agency)",
        "FDA (Government Agency)",
        "VA (Government Agency)",
        "Nonprofit Organization",
        "Health Insurance Provider",
        "Research Institution",
        "Contract Research Organization (CRO)",
        "Public Health Department",
        "Nursing School",
        "Allied Health Training Program",
        "Telemedicine Provider",
        "Global Health Organization",
        "Military or Veteran Healthcare",
        "Corporate Wellness Program",
        "Health IT or EHR Company",
        "Urgent Care Center",
        "Rehabilitation Center",
        "Long-Term Care Facility",
        "Retail Pharmacy",
        "Consulting Firm",
        "Freelance or Independent Consultant",
        "Other (Please Specify)"
    ];


export function OrganizationInput({ organization, setOrganization }: { organization: string | undefined, setOrganization: Dispatch<SetStateAction<string | undefined>> }) {
    return (
        <div className="flex w-full flex-col gap-1.5">
            <label htmlFor="organization" className="text-sm/6">
                Organization / Affiliation
            </label>
            <div className="flex w-1/3 items-center gap-2 rounded-lg border border-gray-100 px-4.5 has-[:focus]:border-abyss sm:w-full">
                <select
                    className="h-12 grow text-base/6 focus:outline-none"
                    id="organization"
                    name="organization"
                    onChange={(e) => setOrganization(e.target.value)}
                    value={organization as any}
                >
                    {organization ?? (
                        <option disabled selected value={undefined}>
                            {" "}
                            -- select an option --{" "}
                        </option>
                    )}
                    {organizationOptions.map((option) => (
                        <option key={option} value={option}>
                            {option}
                        </option>
                    ))}
                </select>
            </div>
        </div>
    );
}