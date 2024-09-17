"use client";

import { cn } from "@/lib/utils";
import React from "react";

type IconProps = React.HTMLAttributes<SVGElement>;

export default function SearchIcon({ className }: IconProps) {
  return (
    <svg
      width="25"
      height="24"
      viewBox="0 0 25 24"
      fill="none"
      className={cn("h-10 w-10 stroke-gray-900", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M11.375 18.75C15.7242 18.75 19.25 15.2242 19.25 10.875C19.25 6.52576 15.7242 3 11.375 3C7.02576 3 3.5 6.52576 3.5 10.875C3.5 15.2242 7.02576 18.75 11.375 18.75Z"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.9434 16.4438L21.4997 21.0002"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
