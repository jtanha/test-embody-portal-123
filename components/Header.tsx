"use client";

import Button from "@/components/Button";
import Logo from "@/components/Logo";
import { cn } from "@/lib/utils";
import userAvatar from "@/public/assets/avatars/user.png";
import {
  Book1,
  House,
  LogoutCurve,
  Menu,
  Note,
  ProfileCircle,
} from "iconsax-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";

import { signOut, useSession } from "next-auth/react";
import { FirebaseStorage } from "./providers/FirebaseStorage";
import { Url } from "next/dist/shared/lib/router/router";

const nav_links: Record<string, { name: string; link: string }> = {
  home: { name: "Home", link: "/" },
  courses: { name: "Programs", link: "/courses" },
  live: { name: "Live Program", link: "/live" },
  news: { name: "News", link: "/news" },
  support: { name: "Support", link: "/support" },
  forum: { name: "Forum", link: "/forum" },
};

type HeaderProps = React.HTMLAttributes<HTMLHeadingElement>;

export default function Header({ className }: HeaderProps) {
  const session = useSession();

  const [isLoggedIn, setLoggedIn] = useState(false);
  const [profilePic, setProfilePic] = useState<string | undefined>(undefined);
  const [userRole, setUserRole] = useState<string | undefined>(undefined)

  const lo = () => {
    if (isLoggedIn) {
      signOut();
    }
  };

  useEffect(() => {
    const pp = async () => {
      if (
        session.data.user.image === undefined ||
        session.data.user.image === null
      )
        setProfilePic(userAvatar.src);
      else
        setProfilePic(
          await FirebaseStorage.getImageUrl(session.data.user.image)
        );

      if (!session.data.user.role !== undefined && session.data.user.role !== null) {
        setUserRole(session.data.user.role)
      }
    };
    if (session.status == "authenticated") {
      setLoggedIn(true);
      pp();
    } else {
      setLoggedIn(false);
    }
  }, [session]);

  const handleLogout = async () => {
    await signOut({ redirectTo: "/signin" });
  };

  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header
      className={cn(
        "flex flex-nowrap items-center justify-between gap-2",
        className
      )}
    >
      <h1 className="flex shrink-0 items-center">
        <div>
          {/* Drawer */}
          <div
            className={`fixed left-0 top-0 z-50 h-[100%] w-[50%] transform bg-[#21527C] text-white shadow-lg ${isOpen ? "translate-x-0" : "-translate-x-full"
              } transition-transform duration-300 ease-in-out`}
          >
            <div className="p-4">
              <Link href="/" className="flex items-center gap-1">
                <Logo className="" />
                <p className="inline text-white sm:hidden">University</p>
              </Link>
              <div className="mt-10 flex flex-col justify-between">
                <div className="flex flex-col xl:gap-4">
                  {[
                    { Icon: House, text: "Home", path: "/" },
                    { Icon: Menu, text: "Courses", path: "/courses" },
                    { Icon: Book1, text: "News", path: "/news" },
                    { Icon: Note, text: "Support", path: "/support" },
                    {
                      Icon: ProfileCircle,
                      text: "Forum",
                      path: "/forum",
                    },
                  ].map(({ Icon, text, path }, index) => (
                    <Link key={index} href={path}>
                      <button
                        data-active={pathname === path}
                        className="inline-flex h-11 w-full items-center justify-start gap-3 rounded px-4 py-3 data-[active=true]:border-s-4 data-[active=true]:border-coral data-[active=true]:bg-sky"
                      >
                        <Icon
                          size={20}
                          color="#fff"
                          className={cn("order-first h-5 w-5")}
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
                  <span className="order-last font-medium text-white">
                    Logout
                  </span>
                </button>
              </div>
              <button
                className="mt-10 rounded-lg bg-red-600 px-4 py-2"
                onClick={() => setIsOpen(false)}
              >
                Close Drawer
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
        <svg
          viewBox="0 0 24 24"
          className="size-8 fill-[#21527C] md:size-11 xl:hidden"
          xmlns="http://www.w3.org/2000/svg"
          onClick={() => setIsOpen(!isOpen)}
        >
          <path d="M20 17.5C20.3852 17.5002 20.7556 17.6486 21.0344 17.9144C21.3132 18.1802 21.479 18.5431 21.4975 18.9279C21.516 19.3127 21.3858 19.6898 21.1338 19.9812C20.8818 20.2726 20.5274 20.4558 20.144 20.493L20 20.5H4C3.61478 20.4998 3.24441 20.3514 2.96561 20.0856C2.68682 19.8198 2.52099 19.4569 2.50248 19.0721C2.48396 18.6873 2.61419 18.3102 2.86618 18.0188C3.11816 17.7274 3.47258 17.5442 3.856 17.507L4 17.5H20ZM20 10.5C20.3978 10.5 20.7794 10.658 21.0607 10.9393C21.342 11.2206 21.5 11.6022 21.5 12C21.5 12.3978 21.342 12.7794 21.0607 13.0607C20.7794 13.342 20.3978 13.5 20 13.5H4C3.60218 13.5 3.22064 13.342 2.93934 13.0607C2.65804 12.7794 2.5 12.3978 2.5 12C2.5 11.6022 2.65804 11.2206 2.93934 10.9393C3.22064 10.658 3.60218 10.5 4 10.5H20ZM20 3.5C20.3978 3.5 20.7794 3.65804 21.0607 3.93934C21.342 4.22064 21.5 4.60218 21.5 5C21.5 5.39782 21.342 5.77936 21.0607 6.06066C20.7794 6.34196 20.3978 6.5 20 6.5H4C3.60218 6.5 3.22064 6.34196 2.93934 6.06066C2.65804 5.77936 2.5 5.39782 2.5 5C2.5 4.60218 2.65804 4.22064 2.93934 3.93934C3.22064 3.65804 3.60218 3.5 4 3.5H20Z" />
        </svg>
        <Link href="/" className="flex items-center gap-1 pl-2 md:pl-6">
          <Logo className="" />
          <p className="inline text-[#21527C] sm:hidden">University</p>
        </Link>
      </h1>

      <nav className="hidden max-w-fit grow xl:block">
        <ul className="flex justify-between gap-12 whitespace-nowrap px-[7px] py-[18px] text-base/[19px]">
          {Object.entries(nav_links)
            .filter((i) => isLoggedIn || i[0] !== "live")
            .map(([key, { name, link }]) => (
              <Link
                key={key}
                href={link}
                className={`${pathname == link ? "text-blue-800" : ""}`}
              >
                {name}
              </Link>
            ))}
        </ul>
      </nav>

      <div className="flex items-center gap-2 md:gap-4">
        {isLoggedIn ? (
          userRole == "admin" ? (
            <Link href="/dashboard/admin">
              <Image
                loading="eager"
                src={profilePic}
                width={56}
                height={56}
                alt="avatar"
                className="w-12 rounded-full sm:w-14"
              />
            </Link>
          ) : (
            <Link href="/dashboard">
              <Image
                loading="eager"
                src={profilePic}
                width={56}
                height={56}
                alt="avatar"
                className="w-12 rounded-full sm:w-14"
              />
            </Link>
          )
        ) : (
          <Link href="/signin">
            <Button
              secondary
              className="gradient-sky-coral w-[88px] py-2.5 md:w-[107px] md:py-4"
            >
              Sign In
            </Button>
          </Link>
        )}
        {isLoggedIn ? (
          <div onClick={lo}>
            <Button className="gradient-sky-coral py-4">Log Out</Button>
          </div>
        ) : (
          <Link href="/signup">
            <Button
              className={`gradient-sky-coral w-[88px] py-2.5 md:w-[107px] md:py-4 ${isLoggedIn ? "w-[88px] md:h-fit xl:w-[107px]" : ""}`}
            >
              Sign Up
            </Button>
          </Link>
        )}
      </div>
    </header>
  );
}
