"use client";

import Button from "@/components/Button";
import { signIn } from "next-auth/react";
import { customFetch } from "../providers/customFetch";

export function CourseEnrollCard({
  userId,
  programId,
  activityId,
}: {
  userId?: string;
  programId: string;
  activityId?: string;
}) {

  const handleEnroll = async () => {
    let body: {
      userId: string;
      programId: string;
      activityId?: string;
    } = {
      userId: userId,
      programId: programId,
    };

    if (activityId != undefined) {
      body.activityId = activityId;
    }
    await customFetch("/participate/v2", body);
    window.location.reload();
};

  const handleClick = () => {
    if (userId === undefined) signIn();
    else handleEnroll();
  };

  return (
    <div className="flex flex-col items-center space-y-4 p-6">
      <Button
        className={
          "h-14 w-full rounded-2xl bg-abyss py-3 text-lg font-semibold drop-shadow-mild"
        }
        onClick={handleClick}
      >
        {userId === undefined ? "Sign In / Sign Up" : "Enroll Now"}
      </Button>
    </div>
  );
}
