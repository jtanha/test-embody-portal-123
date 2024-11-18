"use client"

import * as React from "react";

import { cn } from "@/lib/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  secondary?: boolean;
};

export default function Button({
  className,
  secondary = false,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "flex items-center justify-center gap-3",
        "h-fit w-fit rounded-lg px-6 py-2",
        "whitespace-nowrap text-base/4",
        secondary
          ? "border-gradient-to-t before:border"
          : "bg-gradient-to-t text-fog before:hidden",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
