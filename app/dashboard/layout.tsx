"use client"

import { CertificateIcon } from "@/components/icons/CertificateIcon";
import DownloadIcon from "@/components/icons/DownloadIcon";
import Logo from "@/components/Logo";
import { AuthContext } from "@/components/providers/AuthProvider";
import PrivateRoute from "@/components/providers/PrivateRoute";
import { cn } from "@/lib/utils";
import wave_1 from "@/public/assets/dashboard/wave-1.svg";
import { Book1, LogoutCurve, Menu, Note, ProfileCircle } from "iconsax-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useContext } from "react";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const route = useRouter()

  const {logOut, user} = useContext(AuthContext)!;

  const handleLogout = async () => {
    await logOut()
    
    route.push("/signin");
  }

  return (
    <PrivateRoute>
      <div className="min-h-dvh xl:grid xl:grid-cols-[auto_1fr]">
        <aside className="hidden grid-rows-[auto_1fr] gap-12 bg-abyss px-6 py-12 xl:grid">
          <Logo className="w-50 fill-fog" />
          <div className="flex flex-col justify-between">
            <div className="flex flex-col gap-4">
              {[
                { Icon: Menu, text: "Dashboard", path: "/dashboard" },
                { Icon: Book1, text: "Archive", path: "/dashboard/archive" },
                { Icon: Note, text: "Results", path: "/dashboard/results" },
                {
                  Icon: ProfileCircle,
                  text: "Profile",
                  path: "/dashboard/profile",
                },
                {
                  Icon: CertificateIcon,
                  text: "Certificate",
                  path: "/dashboard/certificate",
                },
                {
                  Icon: DownloadIcon,
                  text: "Download",
                  path: "/dashboard/download",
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
        <Image
          alt=""
          src={wave_1}
          className="absolute bottom-0 right-0 -z-10 hidden w-2/5 lg:block"
        />
      </div>
    </PrivateRoute>
  );
}
