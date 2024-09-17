"use client";

import NewsIcon from "@/components/icons/NewsIcon";
import Logo from "@/components/Logo";
import User from "@/components/models/UserModel";
import { AuthContext } from "@/components/providers/AuthProvider";
import { cn } from "@/lib/utils";
import wave_1 from "@/public/assets/dashboard/wave-1.svg";
import {
  Book1,
  LogoutCurve,
  Menu,
  Note,
  Notepad2,
  ProfileCircle,
} from "iconsax-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useContext, useEffect } from "react";

export default function ADminDashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { logOut, user } = useContext(AuthContext)!;

  const handleLogout = async () => {
    await logOut()
    console.log(user);

    window.location.pathname = "/signin"
  }
  const pathname = usePathname();

  return (
    <div className="min-h-dvh xl:grid xl:grid-cols-[auto_1fr]">
      <aside className="hidden grid-rows-[auto_1fr] gap-12 bg-abyss px-6 py-12 xl:grid">
        <Logo className="w-50 fill-fog" />
        <div className="flex flex-col justify-between">
          <div className="flex flex-col gap-4">
            {[
              { Icon: Menu, text: "Dashboard", path: "/admin" },
              { Icon: Note, text: "Results", path: "/admin/results" },
              { Icon: Book1, text: "Courses", path: "/admin/courses" },
              {
                Icon: ProfileCircle,
                text: "Users",
                path: "/admin/users",
              },
              {
                Icon: Notepad2,
                text: "Support",
                path: "/admin/support",
              },
              {
                Icon: NewsIcon,
                text: "News",
                path: "/admin/news",
                style: "fill-white",
              },
            ].map(({ Icon, text, path, style = "" }, index) => (
              <Link key={index} href={path}>
                <button
                  data-active={pathname === path}
                  className="inline-flex h-11 w-full items-center justify-start gap-3 rounded px-4 py-3 data-[active=true]:border-s-4 data-[active=true]:border-coral data-[active=true]:bg-sky"
                >
                  <Icon
                    size={20}
                    color="#fff"
                    className={cn("order-first h-5 w-5", style)}
                  />
                  <span className="order-last font-medium text-white">
                    {text}
                  </span>
                </button>
              </Link>
            ))}
          </div>
          <button className="inline-flex h-11 items-center justify-start gap-3 rounded px-4 py-3" onClick={handleLogout}>
            <LogoutCurve size={20} color="#fff" className="order-first" />
            <span className="order-last font-medium text-white">Logout</span>
          </button>
        </div>
      </aside>
      <>{children}</>
      {pathname !== "/admin" ? (
        <Image
          alt=""
          src={wave_1}
          className="absolute bottom-0 right-0 -z-10 hidden w-2/5 lg:block"
        />
      ) : (
        <svg
          width="830"
          height="830"
          viewBox="0 0 830 830"
          className="absolute bottom-8 -z-10 translate-x-1/2 fill-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle opacity="0.02" cx="415" cy="415" r="415" fill="#9ACBEC" />
          <g className="mix-blend-multiply" opacity="0.05">
            <ellipse cx="415" cy="425.5" rx="291" ry="291.5" fill="#9ACBEC" />
          </g>
          <g className="mix-blend-multiply" opacity="0.08">
            <ellipse cx="415" cy="425.5" rx="201" ry="201.5" fill="#9ACBEC" />
          </g>
        </svg>
      )}
    </div>
  );
}
