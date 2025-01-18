"use client";

import { CertificateIcon } from "@/components/icons/CertificateIcon";
import DownloadIcon from "@/components/icons/DownloadIcon";
import NewsIcon from "@/components/icons/NewsIcon";
import Logo from "@/components/Logo";
import { cn } from "@/lib/utils";
import wave_1 from "@/public/assets/dashboard/wave-1.svg";
import { roleConfig } from "@/roleConfig";
import {
  Book1,
  CalendarSearch,
  Chart1,
  ElementEqual,
  House,
  LogoutCurve,
  Menu,
  Note,
  Notepad2,
  ProfileCircle,
  VideoTime,
} from "iconsax-react";
import { NotebookIcon } from "lucide-react";
import { signOut, useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { redirect, usePathname, useRouter } from "next/navigation";
import React, { useState } from "react";

// const navLinks = [
//   { Icon: House, text: "Home", path: "/" },
//   { Icon: Menu, text: "Dashboard", path: "/dashboard/admin" },
//   { Icon: Menu, text: "Dashboard", path: "/dashboard" },
//   {
//     Icon: ProfileCircle,
//     text: "Profile",
//     path: "/dashboard/profile",
//   },
//   { Icon: Book1, text: "Archive", path: "/dashboard/archive" },
//   { Icon: Note, text: "Results", path: "/dashboard/results" },
//   { Icon: Note, text: "Results", path: "/dashboard/adminResults" },
//   { Icon: NotebookIcon, text: "Evaluations", path: "/dashboard/evaluation" },
//   { Icon: Book1, text: "Courses", path: "/dashboard/courses" },
//   {
//     Icon: ProfileCircle,
//     text: "Users",
//     path: "/dashboard/users",
//   },
//   {
//     Icon: Notepad2,
//     text: "Support",
//     path: "/dashboard/support",
//   },
//   {
//     Icon: NewsIcon,
//     text: "News",
//     path: "/dashboard/news",
//     style: "fill-white",
//   },
//   {
//     Icon: CalendarSearch,
//     text: "Events Archive",
//     path: "/dashboard/eventArchive",
//   },
//   {
//     Icon: CalendarSearch,
//     text: "Events Archive",
//     path: "/dashboard/adminEventArchive",
//   },
//   {
//     Icon: ElementEqual,
//     text: "Assets Library",
//     path: "/dashboard/assets-library",
//   },
//   {
//   Icon: CertificateIcon,
//   text: "Certificates",
//     path: "/dashboard/certificate",
//   },
//   {
//     Icon: DownloadIcon,
//     text: "EmbodyXR apps",
//     path: "/dashboard/EmbodyXRapps",
//     style: "fill-white",
//   },
// ];

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const route = useRouter();

  const handleLogout = async () => {
    await signOut({ redirectTo: "/signin" });
  };

  const { data: session } = useSession();

  const userRole = session?.user?.role || "user";

  const [isOpen, setIsOpen] = useState(false);

  // Filter navLinks based on the user role
  const filteredNavLinks = React.useMemo(
    () =>
      [
        { Icon: House, text: "Home", path: "/" },
        { Icon: Menu, text: "Dashboard", path: "/dashboard/admin" },
        { Icon: Menu, text: "Dashboard", path: "/dashboard" },
        { Icon: ProfileCircle, text: "Profile", path: "/dashboard/profile" },
        { Icon: Book1, text: "Archive", path: "/dashboard/archive" },
        { Icon: Note, text: "Results", path: "/dashboard/results" },
        { Icon: Chart1, text: "Results", path: "/dashboard/adminResults" },
        { Icon: NotebookIcon, text: "Evaluations", path: "/dashboard/evaluation" },
        { Icon: Book1, text: "Courses", path: "/dashboard/courses" },
        { Icon: ProfileCircle, text: "Users", path: "/dashboard/users" },
        { Icon: Notepad2, text: "Support", path: "/dashboard/support" },
        { Icon: NewsIcon, text: "News", path: "/dashboard/news", style: "fill-white" },
        { Icon: CalendarSearch, text: "Events Archive", path: "/dashboard/eventArchive" },
        { Icon: CalendarSearch, text: "Events Archive", path: "/dashboard/adminEventArchive" },
        { Icon: VideoTime, text: "Live Events", path: "/dashboard/live-event" },
        { Icon: ElementEqual, text: "Asset Library", path: "/dashboard/assets-library" },
        { Icon: CertificateIcon, text: "Certificates", path: "/dashboard/certificate" },
        { Icon: DownloadIcon, text: "EmbodyXR apps", path: "/dashboard/EmbodyXRapps", style: "fill-white" },
      ].filter(({ path }) => roleConfig[userRole]?.includes(path)),
    [userRole]
  );

  return (
    <div className="min-h-dvh xl:flex xl:grid-cols-4">
      <aside className="relative hidden gap-12 bg-abyss px-6 py-12 xl:inline-block">
        <Link href={"/"} className="row-span-1">
          <Logo className="w-50 fill-fog" />
        </Link>

        <p className="text-xs mt-8 text-white">
          Ready to Advance Your Medical Expertise?
          <br />
          Let’s Continue Your Learning Journey!
        </p>
        <div className="mt-8 flex flex-col justify-between">
          <div className="flex flex-col gap-4">
            {filteredNavLinks.map(({ Icon, text, path, style }, index) => (
                <Link key={index} href={path}>
                  <button
                    data-active={pathname === path}
                    className="inline-flex h-11 w-full items-center justify-start gap-3 rounded px-4 py-3 text-white data-[active=true]:border-s-4 data-[active=true]:border-coral data-[active=true]:bg-sky"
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
        </div>
        <button
          className="absolute bottom-5 mt-20 inline-flex h-11 items-center justify-start gap-3 rounded px-4 py-3"
          onClick={handleLogout}
        >
          <LogoutCurve size={20} color="#fff" className="order-first" />
          <span className="order-last font-medium text-white">Logout</span>
        </button>
      </aside>
      {/* Drawer */}
      <div className="xl:hidden">
        {/* Drawer */}
        <div
          className={`fixed left-0 top-0 z-50 h-[100%] w-[60%] transform bg-[#21527C] text-white shadow-lg sm:w-[40%] xl:hidden ${
            isOpen ? "translate-x-0" : "-translate-x-full"
          } transition-transform duration-300 ease-in-out`}
        >
          <div className="flex w-full items-center gap-2 p-5">
            <Link href={"/"}>
              <svg
                width="88"
                height="38"
                viewBox="0 0 88 38"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M18.2653 0.451172C13.424 0.451172 8.84982 2.36944 5.34406 5.83579C1.90508 9.36944 0.00195312 13.98 0.00195312 18.8598C0.00195312 23.7396 1.90508 28.3502 5.34406 31.8839C8.78304 35.3502 13.3572 37.2685 18.2653 37.2685H31.7207C33.6906 37.2685 35.6605 36.4944 37.1296 35.2156L42.3715 30.4704C43.0727 29.831 44.1411 29.831 44.8423 30.4704L50.1176 35.2156C51.5867 36.5617 53.4898 37.2685 55.5265 37.2685H68.9819C73.8232 37.2685 78.3974 35.3502 81.9031 31.8839C85.3421 28.4175 87.2452 23.8069 87.2452 18.8598C87.2452 13.9127 85.3421 9.36944 81.9031 5.83579C78.4641 2.36944 73.89 0.451172 68.9819 0.451172H18.2653Z"
                  fill="url(#paint0_linear_760_8830)"
                />
                <path
                  d="M20.3018 10.9183C12.5891 10.9183 4.94322 15.0913 0.0351562 20.6106C0.402426 24.851 2.27216 28.7548 5.31048 31.851C8.74947 35.3173 13.3236 37.2356 18.2317 37.2356H31.6871C33.657 37.2356 35.6269 36.4615 37.096 35.1827L42.338 30.4375C43.0391 29.7981 44.1075 29.7981 44.8087 30.4375L50.084 35.1827C51.5531 36.5289 53.4562 37.2356 55.4929 37.2356H68.9483C73.7896 37.2356 78.3638 35.3173 81.8695 31.851C85.3085 28.3846 87.2116 23.774 87.2116 18.8269C87.2116 13.8798 85.3085 9.33654 81.8695 5.80289C81.3019 5.23077 80.7343 4.72596 80.1 4.1875C52.7217 22.5625 31.8207 10.9183 20.3018 10.9183Z"
                  fill="url(#paint1_linear_760_8830)"
                />
                <path
                  d="M1.03729 25.1522C1.5715 26.734 2.74009 29.5609 5.31098 32.1859C6.21246 33.0945 8.11558 34.8445 11.0871 36.1234C13.3241 37.0657 15.7281 37.5705 18.2656 37.5705H31.721C33.6909 37.5705 35.6608 36.7964 37.1299 35.5176L42.3718 30.7724C43.073 30.133 44.1414 30.133 44.8426 30.7724L50.1179 35.5176C51.587 36.8638 53.4901 37.5705 55.5268 37.5705H68.9822C73.8235 37.5705 78.3977 35.6522 81.9034 32.1859C85.3424 28.7195 87.2455 24.109 87.2455 19.1618V19.0272C60.4014 32.4551 38.2985 19.6666 27.4807 17.2436C26.6794 17.0753 24.5092 16.5705 21.5042 16.6041C12.623 16.6715 5.5447 21.3157 1.00391 25.0849"
                  fill="url(#paint2_linear_760_8830)"
                />
                <defs>
                  <linearGradient
                    id="paint0_linear_760_8830"
                    x1="-0.031435"
                    y1="18.8918"
                    x2="87.2703"
                    y2="18.8918"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#1F4E76" />
                    <stop offset="1" stopColor="#153651" />
                  </linearGradient>
                  <linearGradient
                    id="paint1_linear_760_8830"
                    x1="0.0321179"
                    y1="20.7231"
                    x2="87.2701"
                    y2="20.7231"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#3880A0" />
                    <stop offset="1" stopColor="#22537D" />
                  </linearGradient>
                  <linearGradient
                    id="paint2_linear_760_8830"
                    x1="1.0189"
                    y1="27.0951"
                    x2="87.2706"
                    y2="27.0951"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="4.47534e-07" stopColor="#E58D93" />
                    <stop offset="1" stopColor="#B0B9D2" />
                  </linearGradient>
                </defs>
              </svg>
            </Link>
            <p className="mt-1 text-lg font-bold">Uneversity</p>
          </div>
          <div className="flex flex-col justify-between">
            <div className="flex flex-col gap-4">
              {filteredNavLinks.map(({ Icon, text, path, style = "" }, index) => (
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
              className="mx-2 mt-10 inline-flex h-11 items-center justify-start gap-3 rounded bg-red-500 px-4 py-3"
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
      <div className="bg-white xl:hidden">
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
      <Image
        alt=""
        src={wave_1}
        className="absolute bottom-0 right-0 -z-10 hidden w-2/5 lg:block"
      />
    </div>
  );
}
