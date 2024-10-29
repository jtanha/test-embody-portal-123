"use client";
import NewsIcon from "@/components/icons/NewsIcon";
import Logo from "@/components/Logo";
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
import { signOut } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import React, { useState } from "react";

export default function ADminDashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const router = useRouter();

  const handleLogout = async () => {
    signOut({ redirectTo: "/signin" });
  };
  const pathname = usePathname();

  const [isOpen, setIsOpen] = useState(false);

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
          <button
            className="inline-flex h-11 items-center justify-start gap-3 rounded px-4 py-3"
            onClick={handleLogout}
          >
            <LogoutCurve size={20} color="#fff" className="order-first" />
            <span className="order-last font-medium text-white">Logout</span>
          </button>
        </div>
      </aside>
      {/* Drawer */}
      <div className="xl:hidden">
        {/* Drawer */}
        <div
          className={`fixed left-0 top-0 z-50 h-[100%] w-[60%] transform bg-[#21527C] text-white shadow-lg sm:w-[40%] xl:hidden ${
            isOpen ? "translate-x-0" : "-translate-x-full"
          } transition-transform duration-300 ease-in-out`}
        >
          <div className="w-full">
            <Link href="/" className="w-full">
              <Logo className="w-80" />
            </Link>
          </div>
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
                <Link key={index} href={path} className="mx-2">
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
            <button
              className="mt-10 inline-flex h-11 items-center justify-start gap-3 rounded bg-red-500 px-4 py-3"
              onClick={handleLogout}
            >
              <LogoutCurve size={20} color="#fff" className="order-first" />
              <span className="order-last font-medium text-white">Logout</span>
            </button>
          </div>
        </div>

        {/* Overlay */}
        {isOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50"
            onClick={() => setIsOpen(false)}
          ></div>
        )}
      </div>
      <div className="xl:hidden bg-white">
        <svg
          viewBox="0 0 24 24"
          className="ml-3 mt-5 size-10 fill-[#21527C] sm:ml-9 md:size-11 xl:hidden"
          xmlns="http://www.w3.org/2000/svg"
          onClick={() => setIsOpen(!isOpen)}
        >
          <path d="M20 17.5C20.3852 17.5002 20.7556 17.6486 21.0344 17.9144C21.3132 18.1802 21.479 18.5431 21.4975 18.9279C21.516 19.3127 21.3858 19.6898 21.1338 19.9812C20.8818 20.2726 20.5274 20.4558 20.144 20.493L20 20.5H4C3.61478 20.4998 3.24441 20.3514 2.96561 20.0856C2.68682 19.8198 2.52099 19.4569 2.50248 19.0721C2.48396 18.6873 2.61419 18.3102 2.86618 18.0188C3.11816 17.7274 3.47258 17.5442 3.856 17.507L4 17.5H20ZM20 10.5C20.3978 10.5 20.7794 10.658 21.0607 10.9393C21.342 11.2206 21.5 11.6022 21.5 12C21.5 12.3978 21.342 12.7794 21.0607 13.0607C20.7794 13.342 20.3978 13.5 20 13.5H4C3.60218 13.5 3.22064 13.342 2.93934 13.0607C2.65804 12.7794 2.5 12.3978 2.5 12C2.5 11.6022 2.65804 11.2206 2.93934 10.9393C3.22064 10.658 3.60218 10.5 4 10.5H20ZM20 3.5C20.3978 3.5 20.7794 3.65804 21.0607 3.93934C21.342 4.22064 21.5 4.60218 21.5 5C21.5 5.39782 21.342 5.77936 21.0607 6.06066C20.7794 6.34196 20.3978 6.5 20 6.5H4C3.60218 6.5 3.22064 6.34196 2.93934 6.06066C2.65804 5.77936 2.5 5.39782 2.5 5C2.5 4.60218 2.65804 4.22064 2.93934 3.93934C3.22064 3.65804 3.60218 3.5 4 3.5H20Z" />
        </svg>
      </div>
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
          className="absolute bottom-8 -z-10 hidden translate-x-1/2 fill-none xl:inline-block"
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
