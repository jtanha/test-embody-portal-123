"use client";

import React, { useState } from "react";

import EyeIcon from "@/components/icons/EyeIcon";
import { cn } from "@/lib/utils";

type CheckboxProps = React.InputHTMLAttributes<HTMLInputElement> & {
  title?: string;
};

export default function Field({
  id,
  type = "text",
  title,
  children,
  className,
  ...props
}: CheckboxProps) {
  const [censored, setCensored] = useState(type === "password");

  const toggleCensor = () => {
    if (type === "password") setCensored((censoring) => !censoring);
  };

  return (
    <div className="flex w-full flex-col gap-2 text-base">
      {title && (
        <label className="font-bold" htmlFor={id}>
          {title}
          {props.required == true ? "*" : ""}
        </label>
      )}
      <div
        className={cn("flex h-12 border border-[#E9EAF0] bg-white", className)}
      >
        <input
          id={id}
          type={type === "password" && !censored ? "text" : type}
          className="w-full px-4 text-base placeholder:text-[#8C94A3]"
          {...props}
        />
        {type === "password" && (
          <button className="px-4" type="button" onClick={toggleCensor}>
            <EyeIcon className="h-6 w-6 fill-[#4E5566]" closed={!censored} />
          </button>
        )}
      </div>
    </div>
  );
}
