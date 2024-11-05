"use client";

import { cn } from "@/lib/utils";
import { ClassValue } from "clsx";
import { StaticImport } from "next/dist/shared/lib/get-img-props";
import Image from "next/image";
import Link, { LinkProps } from "next/link";
import React, { createContext, HTMLAttributes, ReactNode } from "react";

const CourseCardContext = createContext<{}>({});

function CourseCard({
  as: As,
  className,
  children,
  link,
}: {
  as: keyof JSX.IntrinsicElements;
  children?: React.ReactNode;
  className?: ClassValue;
  link : LinkProps['href'];
}) {
  return (
    <CourseCardContext.Provider value={{}}>
      <Link href={link}>
        <As
          className={cn(
            "flex h-fit w-full flex-col gap-2.5 rounded-2xl bg-white p-3 shadow-sm",
            "overflow-hidden",
            className
          )}
        >
          {children}
        </As>
      </Link>
    </CourseCardContext.Provider>
  );
}

CourseCard.Cover = function Cover({
  cover,
  alt = "",
}: {
  cover: StaticImport | string;
  alt?: string;
}) {
  console.log(cover);
  
  return (
    <div className="relative h-full max-h-52 min-h-28 w-full overflow-clip rounded-xl">
      <Image fill src={cover} alt={alt} className="object-cover" />
    </div>
  );
};

CourseCard.Tag = function Tag({ children, className = "text-coral" }: { children: React.ReactNode, className?: ClassValue }) {
  return (
    <button className={"w-fit rounded-full bg-sea/30 px-3 py-1 text-xs font-medium uppercase " + className}>
      {children}
    </button>
  );
};

CourseCard.Title = function Title({
  children,
  className,
}: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span className={cn("text-lg font-medium", className)}>{children}</span>
  );
};

CourseCard.Footer = function Footer({
  avatar,
  title,
  description,
  children,
  className,
}: {
  title: string;
  description: string;
  avatar?: StaticImport | string;
  children?: ReactNode;
  className?: ClassValue;
}) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        {avatar && (
          <div className="relative h-10 w-10 overflow-clip rounded-full">
            <Image src={avatar} alt={title} fill className="object-cover" />
          </div>
        )}
        <div className="flex flex-col gap-1">
          <span className="flex-medium whitespace-nowrap text-sm">{title}</span>
          <span className="whitespace-nowrap text-xs">{description}</span>
        </div>
      </div>
      {children}
    </div>
  );
};

export default CourseCard;
