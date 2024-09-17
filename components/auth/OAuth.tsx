"use client";

import { cn } from "@/lib/utils";
import React from "react";

import AppleIcon from "@/components/icons/AppleIcon";
import FacebookIcon from "@/components/icons/FacebookIcon";
import GoogleIcon from "@/components/icons/GoogleIcon";

type OAuthProps = React.HTMLAttributes<HTMLDivElement>;

const OAUTH_LINKS: {
  Icon: (props: any) => React.ReactElement;
  name: string;
}[] = [
  { Icon: GoogleIcon, name: "Google" },
  { Icon: FacebookIcon, name: "Facebook" },
  { Icon: AppleIcon, name: "Apple" },
];

export default function OAuth({ className }: OAuthProps) {
  return (
    <div
      className={cn(
        "flex flex-col justify-evenly gap-6 md:flex-row",
        className
      )}
    >
      {OAUTH_LINKS.map(({ Icon, name }, index) => (
        <button
          key={index}
          className="flex items-center border border-[#E9EAF0] bg-white"
        >
          <div className="flex items-center justify-center border border-[#E9EAF0] p-3">
            <Icon className="h-5 w-5" />
          </div>
          <p className="w-full min-w-36 text-center text-sm/6">{name}</p>
        </button>
      ))}
    </div>
  );
}
