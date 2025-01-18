"use client";

import React, { useState } from "react";

import EyeIcon from "@/components/icons/EyeIcon";
import { cn } from "@/lib/utils";

type CheckboxProps = React.InputHTMLAttributes<HTMLSelectElement> & {
    title?: string;
    options: string[];
};


export default function SelectField({
    id,
    options,
    title,
    children,
    className,
    ...props
}: CheckboxProps) {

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
                <select
                    name={id}
                    id={id}
                    className="w-full px-4 text-base placeholder:text-[#8C94A3]"
                    {...props}
                >
                    {options.map((option, index) => (
                        <option key={index} value={option}>
                            {option}
                        </option>
                    ))}
                </select>
            </div>
        </div>
    );
}
