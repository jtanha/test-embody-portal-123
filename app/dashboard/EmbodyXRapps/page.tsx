"use client"

import Link from "next/link";

import DownloadIcon from "@/components/icons/DownloadIcon";
import { MacIcon, VRIcon, WindowsIcon } from "@/components/icons/PlatformIcon";
import { useEffect, useState } from "react";
import { customFetch } from "@/components/providers/customFetch";
import { Timestamp } from "firebase/firestore";
import { features } from "process";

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

export default function EmbodyXRappsPage() {

  const [windowsLink, setWindowsLink] = useState<string>("#");
  const [macLink, setMacLink] = useState<string>("#");
  const [vrLink, setVrLink] = useState<string>("#");
  const [simulationLink, setSimulationLink] = useState<string>("#");

  useEffect(() => {
    const setData = async () => {
      const applicationAPI = await customFetch("/application");
      const apps = applicationAPI.applications as ApplicationAPI

      if (apps.mac.length != 0) {
        setMacLink(apps.mac[0].link)
      }
      if (apps.windows.length != 0) {
        setWindowsLink(apps.windows[0].link)
      }
      if (apps.vr.length != 0) {
        setVrLink(apps.vr[0].link)
      }
      if (apps.simulation.length != 0) {
        setSimulationLink(apps.simulation[0].link)
      }

    }
    setData();
  }, [])

  return (
    <main className="flex w-full max-h-dvh flex-col gap-6 overflow-y-scroll p-10">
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
      <ul className="flex flex-col flex-wrap xl:flex-nowrap gap-5">
        {[
          {
            Icon: VRIcon,
            platform: "VR Headset",
            features: <>
              Live Classrooms
              <br />
              Live Presentations
              <br />
              Activities & Programs
            </>,
            Requirements: (
              <>
                Meta Quest 2, Pro, 3S and 3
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
            features: <>
              - House calls training programs
            </>,
            Requirements: (
              <>
                Meta Quest 2, Pro, 3S and 3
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
            features: <>
              Live Classrooms
              <br />
              Live Presentations
              <br />
              Activities & Programs
              <br />
              Interactive Video Activities
            </>,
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
            features:
              <>
                Live Classrooms
                <br />
                Live Presentations
                <br />
                Activities & Programs
                <br />
                Interactive Video Activities
              </>,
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
        ].map(({ Icon, Requirements, features, platform, link }, index) => (
          <li
            key={index}
            className="flex flex-wrap sm:flex-nowrap gap-y-4 sm:min-w-96 items-center justify-around rounded-lg bg-[#FDFDFD] p-7 sm:px-20 px-5 shadow-sm"
          >
            {/* body */}
            <div className="flex flex-wrap xl:flex-nowrap items-center gap-x-5 w-full">
              <div className="flex gap-16 items-center">
                <Icon className="min-h-[120px] min-w-[120px] fill-abyss" />
                <h2 className="text-xl font-bold hidden xl:inline-block text-abyss w-32">{platform}</h2>
                <div className="xl:flex hidden flex-col text-abyss  w-64">
                  <span className="whitespace-nowrap font-black">
                    What you get in the app:
                  </span>
                  <p className="text-lg/[22px] font-medium ps-2">
                    {features}
                  </p>
                </div>
              </div>
              {/* Requirements */}
              <div className="inline-flex flex-col text-abyss">
                <span className="whitespace-nowrap font-black">
                  Requirements:
                </span>
                <p className="text-lg/[22px] font-medium">{Requirements}</p>
              </div>
            </div>
            {/* Download */}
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
