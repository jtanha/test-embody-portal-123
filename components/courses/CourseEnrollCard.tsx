"use client"

import Button from "@/components/Button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "../Dropdown";
import ChevronIcon from "../icons/ChevronIcon";
import { customFetch } from "../providers/customFetch";
import { signIn } from "next-auth/react";
import { useState } from "react";

type Type = {
    type: string
    name: string
}

export function CourseEnrollCard({ userId, programId, activityId }: { userId?: string, programId: string, activityId?: string }) {

    const [type, setType] = useState<Type | null>(null);

    const handleEnroll = async () => {
        let body: {
            userId: string,
            programId: string,
            activityId?: string,
            enrollmentType: string
        } =
        {
            userId: userId,
            programId: programId,
            enrollmentType: type.type.trim()
        }

        if (activityId != undefined) {
            body.activityId = activityId
        }

        await customFetch("/participate/v2", body);

        window.location.reload();
    }

    const handleClick = () => {
        if (userId === undefined)
            signIn();
        else
            handleEnroll();
    }

    return (
        <div className="flex flex-col items-center space-y-4 p-6">
            <DropdownMenu>
                <DropdownMenuTrigger className="flex cursor-pointer gap-4 rounded-lg bg-sea px-4 py-2.5 text-white drop-shadow-md">
                    <span>{type == null ? "Select Type" : type.name}</span>
                    <ChevronIcon className="h-6 w-6 stroke-white transition-transform group-data-[state=open]:rotate-180" />
                </DropdownMenuTrigger>

                <DropdownMenuContent className="font-midnight mt-2 w-36 rounded-lg border bg-white shadow-md">
                    <DropdownMenuItem className="px-3 py-2" onClick={() => setType({ name: "Video Activity", type: "video_activity" })}>
                        Video Activity
                    </DropdownMenuItem>
                    <DropdownMenuItem className="px-3 py-2" onClick={() => setType({ name: "VR", type: "vr" })}>
                        VR
                    </DropdownMenuItem>
                    <DropdownMenuItem className="px-3 py-2" onClick={() => setType({ name: "Simulation", type: "simulation" })}>
                        Simulation
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>

            <Button className={"h-14 w-full rounded-2xl py-3 text-lg font-semibold drop-shadow-mild " + (type == null ? "bg-stone-400" : "bg-abyss")} onClick={type == null ? () => { } : handleClick}>
                {userId === undefined ? "Sign In / Sign Up" : "Enroll Now"}
            </Button>
            {/* <p className="rounded-full border border-stone-300 px-11 py-4 font-semibold text-stone-800">
                Gift Course
            </p> */}
            {/* <p className="text-stone-700">
                <span className="font-semibold">Note: </span>
                Sign In and You will be directed to payment section!
            </p> */}
        </div>
    );
}