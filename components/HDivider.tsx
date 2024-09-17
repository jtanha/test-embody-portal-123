import { cn } from "@/lib/utils";
import { ClassValue } from "clsx";

export default function HDivider({
  children,
  className = "",
}: Readonly<{
  children?: React.ReactNode;
  className?: ClassValue;
}>) {
  return (
    <div className={cn("flex items-center border-[#E9EAF0]", className)}>
      <div className="flex-grow border-t border-inherit" />
      {children && (
        <span className="flex-shrink px-2 text-sm/none font-medium uppercase text-[#8C94A3]">
          {children}
        </span>
      )}
      <div className="flex-grow border-t border-inherit" />
    </div>
  );
}
