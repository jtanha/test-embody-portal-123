export interface ProgramModel {
    activities: string[],
    program_info: {
        audience: string,
        courseDifficulty: string,
        description: string,
        instructorName: string,
        programName: string,
        price: string,
        requirements: string
    }
}