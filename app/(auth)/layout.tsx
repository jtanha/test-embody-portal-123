"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

import Logo from "@/components/Logo";

import wave_1 from "@/public/assets/auth/wave-1.svg";
import Image from "next/image";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const path = usePathname();

  return (
    <div className="grid min-h-dvh grid-rows-[auto_1fr]">
      <header className="flex items-center justify-center bg-white py-4 shadow-[inset_0px_-1px_0px_#E9EAF0] sm:px-40 md:justify-between">
        <Link href="/">
          <Logo className="h-16" />
        </Link>
        <div className="flex items-center gap-4">
          <p className="hidden text-sm/[1.375rem] lg:block">
            {path === "/signin"
              ? "Don't have account?"
              : "Already have an account?"}
          </p>
          <Link
            href={path === "/signin" ? "/signup" : "/signin"}
            className="hidden md:block"
          >
            <button className="drop-shadow-mild h-12 rounded-2xl bg-sea px-6 text-center font-semibold text-fog">
              {path === "/signin" ? "Create Account" : "Sign In"}
            </button>
          </Link>
        </div>
      </header>
      <>{children}</>
      <Image
        alt=""
        src={wave_1}
        className="absolute bottom-0 right-0 -z-10 w-1/2"
      />
    </div>
  );
}
