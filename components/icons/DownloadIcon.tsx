"use client";

import { cn } from "@/lib/utils";
import { IconProps } from "iconsax-react";

export default function DownloadIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 25 25"
      className={cn("h-10 w-10 fill-black", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="m12.9 16.4-5-5L9.3 10l2.6 2.6V4.4h2v8.2l2.6-2.6 1.4 1.4-5 5Zm-6 4a2 2 0 0 1-1.4-.6 2 2 0 0 1-.6-1.4v-3h2v3h12v-3h2v3c0 .6-.2 1-.6 1.4a2 2 0 0 1-1.4.6h-12Z" />
    </svg>
  );
}

// const DashboardIcons = { MenuIcon };

// export default DashboardIcons;
