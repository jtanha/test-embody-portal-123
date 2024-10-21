import { cn } from "@/lib/utils";
import Image from "next/image";

import Button from "@/components/Button";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import FeaturedPrograms from "@/components/landing/FeaturedPrograms";
import LanguageBanner from "@/components/landing/LanguageBanner";
import SiteStats from "@/components/landing/SiteStats";
import Testimony from "@/components/landing/Testimony";
import WhyCard from "@/components/landing/WhyCard";

import cube from "@/public/assets/icons/cube.svg";
import globe from "@/public/assets/icons/globe.svg";
import headset from "@/public/assets/icons/headset.svg";
import play_icon from "@/public/assets/icons/play.svg";
import redirect from "@/public/assets/icons/redirect.svg";
import {
  blob_1,
  blob_2,
  dots_1,
  looper_1,
  wave_1,
  wave_2,
  wave_3,
} from "@/public/assets/landing/background";
import video from "@/public/assets/landing/Video.png";
import uabLogo from "@/public/assets/landing/uablogo.jpg";
import opexLogo from "@/public/assets/landing/opxelogo.jpg";
import header from "@/public/assets/landing/header.png";
import CommunityInvite from "../components/landing/CommunityInvite";

export default function Home() {
  return (
    <>
      <div className="flex min-h-[100dvh] flex-col">
        <Header className="mx-1 mt-2 sm:mx-40 sm:mt-8" />
        <main className="grow overflow-clip px-3 md:px-10 lg:px-40">
          <section
            role="banner"
            className="stack relative mb-[50px] h-fit sm:mb-[113px]"
          >
            <div className="relative mt-20 flex w-fit flex-col sm:mt-[179px]">
              <h2
                className={cn(
                  `w-[70vw] font-alexandria text-[24px] font-bold md:w-[60vw] md:text-[32px] lg:max-w-[470px] lg:text-5xl/[59px]`,
                  "gradient-midnight-abyss bg-gradient-to-t bg-clip-text text-transparent"
                )}
              >
                Welcome!
              </h2>
              <p className="mt-5 w-[95vw] font-inter text-[16px] font-medium sm:mt-8 sm:max-w-[558px] md:text-xl/6">
                Welcome to Embody XR University, where VR technology transforms
                traditional learning into an immersive, real-world educational
                experience.
              </p>
              <div className="mt-12 flex w-fit flex-row gap-4 sm:mt-24">
                <Button className="gradient-abyss-sea h-12 w-full sm:w-[212px]">
                  <Image src={redirect} alt="enroll" />
                  <span className="leading-[19px]">Enroll</span>
                </Button>
                <Button
                  secondary
                  className="gradient-abyss-sea h-12 w-full sm:w-[212px]"
                >
                  <Image src={play_icon} alt="how it works" />
                  <span className="leading-[19px] text-abyss">Experience</span>
                </Button>
              </div>
            </div>
            <div className="right-[103px] top-[37px] -z-30 hidden sm:absolute sm:block">
              <Image
                src={header}
                alt=""
                priority
                loading="eager"
                placeholder="empty"
                draggable={false}
                // className="relative right-[-6rem] top-12 h-[300px] w-[300px] md:right-[-2rem] md:w-[300px] lg:h-[500px]"
                className="relative right-[-6rem] top-12 h-[300px] w-[300px] md:w-[400px] lg:h-[520px] md:right-[-6rem] lg:right-0 "
              />
            </div>
          </section>
          <SiteStats className="mx-0 sm:mx-3" />

          <section className="mt-[136px] flex flex-col items-center gap-11">
            <Image
              src={video}
              className="px-10 sm:px-0"
              alt="introduction video"
            />
            <div className="flex flex-col items-center gap-4 text-center sm:gap-8">
              <h2 className="font-alexandria text-[15px] font-bold text-abyss sm:text-4xl/[44px]">
                Breaking Boundaries with Immersive Education
              </h2>
              <p className="max-w-5xl text-center text-[16px] md:text-[16px] lg:text-xl/6">
                Embody XR University transforms learning with XR and VR,
                offering an unparalleled, interactive experience that transcends
                traditional boundaries and prepares students for the future
              </p>
            </div>
          </section>

          <LanguageBanner className="relative inset-x-0 mx-1 mt-5 md:mt10 lg:mt-36 md:mx-2 lg:mx-20" />

          <section className="mt-5 md:mt-10 lg:mt-52 flex flex-col gap-6  sm:gap-12">
            <strong className="flex flex-col items-center text-3xl font-bold text-abyss sm:text-4xl/[44px]">
              Why You Should Choose <br />
              <span className="text-coral">Embody</span>
            </strong>
            <div className="grid gap-5 md:gap-10 lg:gap-18 grid-cols-1 md:grid-cols-3 lg:grid-cols-3 justify-items-center">
              {[
                [
                  headset,
                  "Interactive",
                  "Engage with our interactive tools that transform learning into an exciting hands-on adventure.",
                ],
                [
                  cube,
                  "3D Visual",
                  "Dive into dynamic 3D environments that bring your coursework to life with stunning realism.",
                ],
                [
                  globe,
                  "Multilingual",
                  "Our program features multilingual support, ensuring accessibility and inclusivity for students worldwide.",
                ],
              ].map(([icon, title, description], index) => (
                <WhyCard
                  key={index}
                  icon={icon}
                  title={title}
                  description={description}
                />
                
              ))}
            </div>

          </section>

          <FeaturedPrograms className="mt-20 md:mt-40 lg:mt-[343px]" />

          <Testimony className="mt-20 md:mt-20 lg:mt-40 w-full justify-center " />

          <CommunityInvite className=" mt-20 md:mt-40 lg:mt-[109px] mb-10 " />
        </main>
        <Footer />
      </div>
      <Image
        src={blob_1}
        alt=""
        height={763}
        loading="eager"
        placeholder="empty"
        draggable={false}
        className="absolute left-0 top-[171.07px] -z-40"
      />
      <Image
        src={blob_2}
        alt=""
        loading="eager"
        placeholder="empty"
        draggable={false}
        className="absolute -right-0 top-[442px] -z-40"
      />
      <Image
        src={wave_1}
        alt=""
        loading="eager"
        placeholder="empty"
        draggable={false}
        className="absolute inset-x-0 top-[238px] -z-50 w-full"
      />
      <Image
        src={looper_1}
        alt=""
        draggable={false}
        className="absolute left-0 top-[998px] -z-50"
      />
      <Image
        src={dots_1}
        alt=""
        draggable={false}
        className="absolute right-0 top-[1942px] -z-50"
      />
      <Image
        src={wave_2}
        alt=""
        draggable={false}
        className="absolute left-0 top-[2558px] -z-50 w-full"
      />
      <Image
        src={wave_3}
        alt=""
        draggable={false}
        className="absolute right-0 top-[4096px] -z-50"
      />
    </>
  );
}
