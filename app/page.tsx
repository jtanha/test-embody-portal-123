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
import { vr_lady, vr_lady_clipped } from "@/public/assets/landing/vr_lady";
import CommunityInvite from "../components/landing/CommunityInvite";
import React from "react";

export default function Home() {
  return (
    <>
      <div className="flex min-h-[100dvh] flex-col">
        <Header className="mx-40 mt-8" />
        <main className="grow overflow-clip px-40">
          {/* Hero */}
          <section role="banner" className="stack relative mb-[113px] h-fit">
            <div className="relative mt-[179px] flex w-fit flex-col">
              <h2
                className={cn(
                  `max-w-[470px] font-alexandria text-5xl/[59px] font-bold`,
                  "gradient-midnight-abyss bg-gradient-to-t bg-clip-text text-transparent"
                )}
              >
                Where Virtual Reality Meets Real Education
              </h2>
              <p className="mt-8 max-w-[558px] font-inter text-xl/6 font-medium">
                Welcome to Embody XR University, where VR technology transforms
                traditional learning into an immersive, real-world educational
                experience.
              </p>
              <div className="mt-24 flex w-fit flex-row gap-4">
                <Button className="gradient-abyss-sea h-12 w-[212px]">
                  <Image src={redirect} alt="enroll" />
                  <span className="leading-[19px]">Enroll</span>
                </Button>
                <Button secondary className="gradient-abyss-sea h-12 w-[212px]">
                  <Image src={play_icon} alt="how it works" />
                  <span className="leading-[19px] text-abyss">Experience</span>
                </Button>
              </div>
            </div>
            <div className="stack absolute -right-[293px] top-[37px] -z-30">
              <Image
                src={vr_lady_clipped}
                alt=""
                priority
                loading="eager"
                placeholder="empty"
                draggable={false}
                className="absolute left-[195.26px] top-[318px]"
              />
              <Image
                src={vr_lady}
                alt=""
                priority
                width={984}
                loading="eager"
                placeholder="empty"
                draggable={false}
                style={{ clipPath: "inset(0px 0px 80px 0px)" }}
              />
            </div>
          </section>
          <SiteStats className="-mx-32" />

          {/* Introduction Video */}
          <section className="mt-[136px] flex flex-col items-center gap-11">
            {/* TODO: Swap image with a Video */}
            <Image src={video} alt="introduction video" />
            <div className="flex flex-col items-center gap-8 text-center">
              <h2 className="font-alexandria text-4xl/[44px] font-bold text-abyss">
                Breaking Boundaries with Immersive Education
              </h2>
              <p className="max-w-5xl text-center text-xl/6">
                Embody XR University transforms learning with XR and VR,
                offering an unparalleled, interactive experience that transcends
                traditional boundaries and prepares students for the future
              </p>
            </div>
          </section>

          {/* Feature Word in different language */}
          <LanguageBanner className="relative inset-x-0 -mx-40 mt-36" />

          {/* Why Embody */}
          <section className="mt-52 flex flex-col gap-12">
            <strong className="flex flex-col items-center text-4xl/[44px] font-bold text-abyss">
              Why You Should Choose <br />
              <span className="text-coral">Embody</span>
            </strong>
            <div className="flex justify-center gap-28">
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
                  "Our program features multilingual support, ensuring accessibility and inclusively for students worldwide.",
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

          {/* Featured programs */}
          <FeaturedPrograms className="mt-[343px]" />

          {/* Testimonies */}
          <Testimony className="mt-40 w-full justify-center" />

          {/* Community */}
          <CommunityInvite className="mb-[109px] mt-40" />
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
