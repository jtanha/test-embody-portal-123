"use client";

import DownloadIcon from "@/components/icons/DownloadIcon";
import { MacIcon, VRIcon, WindowsIcon } from "@/components/icons/PlatformIcon";
import Link from "next/link";

const user = { first_name: "Amin" };

export default function DashboardPage() {
  return (
    <div className="flex h-full flex-col gap-6 p-10">
      {/* Header */}
      <section className="flex flex-col gap-0.5">
        <h1 className="font-alexandria text-4xl font-bold">
          Download Applications
        </h1>
        <h2 className="text-xl text-[#85878d]">
          Here’s some information about different platforms .
        </h2>
      </section>

      {/* Download Platforms */}
      <ul className="flex flex-col gap-5">
        {[
          {
            Icon: VRIcon,
            platform: "VR Headset",
            Requirements: (
              <>
                Meta Quest 2/3 and Quest Pro
                <br />
                HTC Vive XR Elite and Vive Focus 3, Pico 4<br />
                And all standalone VR Headsets with OpenXR support
                <br />
              </>
            ),
            link: "#",
          },
          {
            Icon: WindowsIcon,
            platform: "Windows",
            Requirements: (
              <>
                Requires a 64-bit processor and operating system
                <br />
                OS: Windows 10 64bit
                <br />
                Processor: Intel Core i3
                <br />
                Memory: 1 GB RAM
                <br />
                Graphics: DX11, DX12 capable
                <br />
                Storage: 600 MB available space
              </>
            ),
            link: "#",
          },
          {
            Icon: MacIcon,
            platform: "MacOs",
            Requirements: (
              <>
                OS: macOS 11 (Big Sur) or later
                <br />
                Processor: Any Intel or Apple Silicon processor
                <br />
                Memory: 1 GB RAM
                <br />
                Graphics: 4 GB RAM
                <br />
                Storage: 600 MB available space
                <br />
              </>
            ),
            link: "#",
          },
        ].map(({ Icon, Requirements, platform, link }, index) => (
          <li
            key={index}
            className="flex min-w-96 items-center justify-between rounded-lg bg-[#FDFDFD] p-7 px-20 shadow-sm"
          >
            <div className="flex items-center gap-16">
              <Icon className="min-h-[120px] min-w-[120px] fill-abyss" />
              <div className="inline-flex flex-col text-abyss">
                <span className="whitespace-nowrap font-black">
                  {platform} requirements:
                </span>
                <p className="text-lg/[22px] font-medium">{Requirements}</p>
              </div>
            </div>
            <Link href={link}>
              <button className="flex h-[60px] w-[60px] items-center justify-center rounded-lg bg-coral drop-shadow-mild">
                <DownloadIcon className="h-[42px] w-[42px] fill-white" />
              </button>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
