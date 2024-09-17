"use client";

import { cn } from "@/lib/utils";
import React from "react";

type IconProps = React.HTMLAttributes<SVGElement> & {
  direction?: "bottom" | "up";
};

export default function ChevronIcon({
  className,
  direction = "bottom",
}: IconProps) {
  return (
    <svg
      fill="none"
      viewBox="0 0 24 24"
      className={cn("h-10 w-10 stroke-gray-900 stroke-[1.5px]", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      {direction === "up" ? (
        <path
          d="M19.5 15L12 7.5L4.5 15"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M19.5 9L12 16.5L4.5 9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}
