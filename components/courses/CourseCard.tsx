import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import StarIcon from "../icons/StartIcon";
import UserIcon from "../icons/UserIcon";

type CourseCardProps = {
    title: string;
    key: number;
    imageUrl: string;
    studentCount?: number;
    avrageScore?: string;
    type: string;
    price: string | number;
    program: string;
    activity?: string;
};


export default function CourseCard({
    title,
    program,
    activity,
    key,
    imageUrl,
    studentCount,
    avrageScore,
    type = "Program",
    price,
}: CourseCardProps) {
    return (
        <a
            href={`/courses/${program}` + (activity ? `~${activity}` : "")}
            className="flex h-[370px] grow flex-col divide-y divide-gray-200 overflow-hidden rounded-2xl border border-gray-200 bg-white md:h-[388px]"
        >
            <div className="relative grow">
                <Image
                    src={imageUrl}
                    alt="alt"
                    fill
                    className="top-0 object-cover"
                />
            </div>

            <div className="flex flex-col gap-2 px-4.5 py-3.5">
                <div className="flex h-6 w-full items-center justify-between text-center">
                    {/* Tags */}
                    <div className="flex gap-2">
                        <div className="rounded-full bg-sky/30 px-1.5 py-1 text-[0.625rem] font-medium uppercase text-sea">
                            Cardiology
                        </div>

                        <div className="rounded-full bg-sky/30 px-1.5 py-1 text-[0.625rem] font-medium uppercase text-coral">
                            {type}
                        </div>
                    </div>
                    <span className="text-lg font-medium text-abyss">{price}<span className="text-sm text-gray-400">Credits</span></span>
                </div>
                <h3 className="text-base/ font-medium">
                Evaluation, Diagnosis, and Treatment of Alzheimer&apos;s Disease and Mild Cognitive Impairment (MCI)
                </h3>
                {/* <p className="text-sm text-gray-500">Evaluation, Diagnosis, and Treatment of Alzhei...</p> */}
            </div>
            <div className="flex justify-between px-4.5 py-3.5">
                {
                    avrageScore && (
                        <div className="flex gap-1.5">
                            <StarIcon className="h-5 w-5" />
                            <span className="text font-medium">{avrageScore}</span>
                        </div>
                    )
                }
                {
                    studentCount && (

                        <div className="flex gap-1.5">
                            <UserIcon className="h-5 w-5" />
                            <p className="text-gray-500">
                                <span className="font-medium text-gray-700">{studentCount}</span>{" "}
                                students
                            </p>
                        </div>
                    )
                }
            </div>
        </a>
    );
}


