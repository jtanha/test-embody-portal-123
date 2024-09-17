"use client";

import React from "react";

type CheckboxProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "type">;

export default function Checkbox({ id, children, ...props }: CheckboxProps) {
  return (
    <div className="flex h-6 items-center gap-2">
      <input
        id={id}
        type="checkbox"
        {...props}
        className="h-6 w-6 rounded-full border border-[#CED1D9] bg-transparent"
      />
      <label className="text-sm text-[#6E7485]" htmlFor={id}>
        {children}
      </label>
    </div>
  );
}
