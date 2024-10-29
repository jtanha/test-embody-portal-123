
export interface ActivityInfoModel {
    activityName: string
    courseRequirements: string
    description: string
    difficultyLevel: string
    instructorName: string
    faculty_name: string
    estimated_time: string
    educational_focus_type: string
    credit_type: string
    available_credit: string
    accreditationInformation: string
    position_title: string
    program_type: string
    thumbnail: string
    page: Map<string, PageSection>
    price: string
    programName: string
    targetAudience: string
}

export type PageSection = {
    title: string
    detail: Array<string | Map<string, string[] | Map<string, Map<string, string>>>>
}

