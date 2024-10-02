
"use client";

import { cn } from "@/lib/utils";
import React from "react";

type IconProps = React.HTMLAttributes<SVGElement>;

export default function AlarmIcon({ className }: IconProps) {
    return (
        <svg width="21" height="20" className={className} viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10.5 5.625V10H14.875" stroke="#3B86A4" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M10.5 16.875C14.297 16.875 17.375 13.797 17.375 10C17.375 6.20304 14.297 3.125 10.5 3.125C6.70304 3.125 3.625 6.20304 3.625 10C3.625 13.797 6.70304 16.875 10.5 16.875Z" stroke="#3B86A4" strokeWidth="1.3" stroke-miterlimit="10" />
            <path d="M15.8027 2.04492L18.4544 4.69657" stroke="#3B86A4" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M2.54492 4.69657L5.19657 2.04492" stroke="#3B86A4" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}
