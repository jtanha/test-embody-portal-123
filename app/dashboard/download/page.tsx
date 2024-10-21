"use client"

import Link from "next/link";

import DownloadIcon from "@/components/icons/DownloadIcon";
import { MacIcon, VRIcon, WindowsIcon } from "@/components/icons/PlatformIcon";
import { useEffect, useState } from "react";
import { customFetch } from "@/components/providers/customFetch";
import { Timestamp } from "firebase/firestore";

interface ApplicationInterface {
  type: string;
  version: string;
  timestamp: Timestamp;
  link: string;
  fileName: string;

}

export interface ApplicationAPI {
  mac: ApplicationInterface[];
  windows: ApplicationInterface[];
  vr: ApplicationInterface[];
  simulation: ApplicationInterface[];
}

export default function DashboardPage() {

  const [windowsLink, setWindowsLink] = useState<string>("#");
  const [macLink, setMacLink] = useState<string>("#");
  const [vrLink, setVrLink] = useState<string>("#");
  const [simulationLink, setSimulationLink] = useState<string>("#");

  useEffect(() => {
    const setData = async () => {
      const applicationAPI = await customFetch("/application");
      const apps = applicationAPI.applications as ApplicationAPI

      if (apps.mac.length != 0) {
        setMacLink(apps.mac[apps.mac.length - 1].link)
      }
      if (apps.windows.length != 0) {
        setWindowsLink(apps.windows[apps.windows.length - 1].link)
      }
      if (apps.vr.length != 0) {
        setVrLink(apps.vr[apps.vr.length - 1].link)
      }
      if (apps.simulation.length != 0) {
        setSimulationLink(apps.simulation[apps.simulation.length - 1].link)
      }

    }
    setData();
  }, [])

  return (
    <main className="flex max-h-dvh flex-col gap-6 overflow-y-scroll p-10">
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
            link: vrLink,
          },
          {
            Icon: VRIcon,
            platform: "Simulation",
            Requirements: (
              <>
                Meta Quest 2/3 and Quest Pro
                <br />
                HTC Vive XR Elite and Vive Focus 3, Pico 4<br />
                And all standalone VR Headsets with OpenXR support
                <br />
              </>
            ),
            link: simulationLink,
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
            link: windowsLink,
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
            link: macLink,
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
    </main>
  );
}
