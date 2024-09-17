"use client";

import { cn } from "@/lib/utils";
import React, { useEffect, useRef } from "react";

type ProgressBarProps = React.HTMLAttributes<HTMLDivElement> & {
  progress?: number;
};

export default function ProgressBar({
  className,
  progress = 0,
}: ProgressBarProps) {
  const progressbar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    progressbar.current?.style.setProperty("--progress", `${progress}%`);
  }, [progress]);

  return (
    <div
      ref={progressbar}
      className={cn(
        "h-2 w-full overflow-clip rounded-full bg-zinc-300",
        "after:block after:h-full after:min-w-[3%] after:rounded-full after:bg-coral after:transition-all after:ease-in",
        `after:w-[--progress]`,
        className
      )}
    />
  );
}
