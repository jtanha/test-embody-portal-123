"use client";

import { cn } from "@/lib/utils";
import React from "react";

type IconProps = React.HTMLAttributes<SVGElement>;

export default function LinkedInIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 42 42"
      className={cn("h-10 w-10 fill-fog", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M37.7999 37.7999V25.4939C37.7999 19.4459 36.4979 14.8259 29.4419 14.8259C26.0399 14.8259 23.7719 16.6739 22.8479 18.4379H22.7639V15.3719H16.0859V37.7999H23.0579V26.6699C23.0579 23.7299 23.6039 20.9159 27.2159 20.9159C30.7859 20.9159 30.8279 24.2339 30.8279 26.8379V37.7579H37.7999V37.7999Z" />
      <path d="M4.74561 15.371H11.7176V37.799H4.74561V15.371Z" />
      <path d="M8.23171 4.1991C6.00571 4.1991 4.19971 6.0051 4.19971 8.2311C4.19971 10.4571 6.00571 12.3051 8.23171 12.3051C10.4577 12.3051 12.2637 10.4571 12.2637 8.2311C12.2637 6.0051 10.4577 4.1991 8.23171 4.1991Z" />
    </svg>
  );
}
