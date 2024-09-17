import { cn } from "@/lib/utils";
import { IconProps } from "iconsax-react";

export function WindowsIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 43 43"
      className={cn("h-[42px] w-[42px] fill-black", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="m6.14 10.014 12.91-1.778V20.71H6.14l.001-10.695Zm0 22.824 12.91 1.78v-12.32H6.14l.001 10.54Zm14.33 1.968 17.17 2.37V22.297H20.47v12.51Zm0-26.76v12.663h17.17V5.676l-17.17 2.37Z" />
    </svg>
  );
}

export function VRIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 43 43"
      className={cn("h-[42px] w-[42px] fill-black", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M26.2812 15.9263v5.0872h2.7117c1.7325 0 2.8035-.8295 2.8035-2.4937 0-1.68-1.1078-2.5935-2.7563-2.5935h-2.7589Z" />
      <path d="M.8887 10.8521a5.25 5.25 0 0 1 5.25-5.25h31.5a5.25 5.25 0 0 1 5.25 5.25v21a5.2503 5.2503 0 0 1-5.25 5.25h-31.5a5.2503 5.2503 0 0 1-5.25-5.25v-21Zm15.5846 18.375 5.2237-15.7474h-3.4571l-3.4991 12.3559h-.1496l-3.5307-12.3559H7.4512l5.271 15.7474h3.7511Zm6.7279-15.7474v15.7474h3.0791v-5.8722h2.793l2.7562 5.8722h3.4834l-3.1605-6.3447c1.4306-.5512 2.8613-2.1105 2.8613-4.4178 0-3.0109-2.0292-4.9875-5.5257-4.9875l-6.2868.0026Z" />
    </svg>
  );
}

export function MacIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 43 43"
      className={cn("h-[42px] w-[42px] fill-black", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M39.6 30.9c-1 2.1-1.5 3-2.7 5-1.8 2.6-4.2 5.9-7.2 6-2.7 0-3.4-1.8-7-1.8-3.7 0-4.5 1.8-7.2 1.7-3 0-5.3-3-7-5.6C3.6 28.8 3 20.2 6 15.5c2.1-3.2 5.5-5.1 8.6-5.1 3.2 0 5.2 1.7 7.9 1.7 2.6 0 4.1-1.8 7.9-1.8 2.8 0 5.7 1.6 7.9 4.2-7 3.8-5.9 13.7 1.2 16.4Zm-12-23.5a9 9 0 0 0 2-6.7 9.8 9.8 0 0 0-6.2 3.4 8.4 8.4 0 0 0-2.1 6.5c2.4 0 4.9-1.3 6.3-3.2Z" />
    </svg>
  );
}
