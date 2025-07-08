import { ChartConfig } from "@/components/Chart";

// cartesian Date - PracticeSetting
export const PracticeSettingData = [
    { week: "Private Practice", participated: 180 },
    { week: "Hospital", participated: 150 },
    { week: "Community", participated: 125 },
    { week: "Mng Care/Govt Agency", participated: 110 },
    { week: "Academic", participated: 80 },
    { week: "Other", participated: 50 },
];

export const chartConfig = {
    participated: {
        label: "Participated in Course",
        color: "#9ACBEC",
    },
    finished: {
        label: "Finished Course",
        color: "#E58C93",
    },
} satisfies ChartConfig;

export const categoryChartConfig = {
    percent: {
        label: "Percent",
    },
    oncology: {
        label: "Oncology",
        color: "#3B86A4",
    },
    cardiology: {
        label: "Cardiology",
        color: "#E58C93",
    },
    neurology: {
        label: "Neurology",
        color: "#9ACBEC",
    },
} satisfies ChartConfig;

    