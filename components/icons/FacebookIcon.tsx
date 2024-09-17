"use client";

import { cn } from "@/lib/utils";
import React from "react";

type IconProps = React.HTMLAttributes<SVGElement>;

export default function FacebookIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 42 42"
      className={cn("h-10 w-10 fill-[#4267B2]", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <g>
        <path d="M24.253 42V22.8432H30.6805L31.6449 15.3753H24.253V10.6081C24.253 8.44662 24.8508 6.97361 27.9538 6.97361L31.905 6.97198V0.292383C31.2217 0.203585 28.8762 0 26.1462 0C20.4455 0 16.5427 3.47963 16.5427 9.86847V15.3753H10.0957V22.8432H16.5427V42H24.253Z" />
      </g>
    </svg>
  );
}
