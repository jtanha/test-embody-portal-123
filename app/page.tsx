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

import { ProgramModel } from "@/components/models/ProgramModel";
import { customFetch } from "@/components/providers/customFetch";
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
import header from "@/public/assets/landing/header.png";
import opexLogo from "@/public/assets/landing/opexlogo.png";
import uabLogo from "@/public/assets/landing/uablogo.jpg";
import video from "@/public/assets/landing/Video.png";
import axios from "axios";
import CommunityInvite from "../components/landing/CommunityInvite";

export default async function Home() {
  const response = await customFetch("/programs/all");
  const programs = response.programs as ProgramModel[];

  const urserCountResponse = await axios.get(
    "https://getuserscount-sibk5zhata-uc.a.run.app"
  );

  const activitiesCount = programs.reduce(
    (sum, program) =>
      sum + (program.activities == undefined ? 0 : program.activities.length),
    0
  );

  return (
    <>
      <div className="flex min-h-[100dvh] flex-col">
        <Header className="mx-5 mt-8 sm:mx-40" />
        <main className="grow overflow-clip sm:px-10 xl:px-40">
          {/* Hero */}
          <section
            role="banner"
            className="stack relative h-fit text-abyss sm:mx-24 sm:mb-[113px]"
          >
            <div className="mt-20 w-full p-5 sm:mr-10 sm:pr-60 xl:hidden">
              <h1 className="text-2xl font-bold text-[#21527C] xl:hidden">
                Where Virtual Reality{" "}
                <span className="block text-[#232323]">
                  Meets Real Education
                </span>
              </h1>
              <p className="mt-5">
                Welcome to Emboxy XR University, where VR technology transforms
                traditional learning into an immersive, real-world educational
                experience.
              </p>
              <div className="mt-10 flex w-fit flex-row gap-2">
                <Button className="gradient-abyss-sea h-10">
                  <Image src={redirect} alt="enroll" />
                  <span className="leading-[19px]">Enroll</span>
                </Button>
                <Button secondary className="gradient-abyss-sea h-10">
                  <Image src={play_icon} alt="how it works" />
                  <span className="leading-[19px] text-abyss">Experience</span>
                </Button>
              </div>
            </div>
            <div className="relative mt-[179px] hidden w-fit flex-col xl:flex">
              <img
                className="hidden xl:inline-block"
                height={100}
                width={250}
                src={uabLogo.src}
                alt={"UAB-Logo"}
              />
              <img
                className="hidden xl:inline-block"
                height={250}
                width={250}
                src={opexLogo.src}
                alt={"opxe-Logo"}
              />
              <h2
                className={cn(
                  `max-w-[470px] font-alexandria text-5xl/[59px] font-bold`,
                  "gradient-midnight-abyss mt-8 bg-gradient-to-t bg-clip-text text-transparent"
                )}
              >
                Welcome!
              </h2>
              <div className="mt-8 max-w-[590px] font-inter text-md font-medium">
                <p className="mb-2 font-bold">
                  Evaluation, Diagnosis, and Treatment of Alzheimer&apos;s Dementia
                  (Major Neurocognitive Disorder Due to Alzheimer&apos;s Disease) and
                  Minor Neurocognitive Disorder
                </p>
                <p className="mb-2 font-bold">
                  The First ACCME-Accredited CME Program in Virtual Reality
                </p>
                <p>
                  The UAB CME VR Learner Case Study is the first
                  ACCME-accredited program to harness the immersive and
                  interactive qualities of virtual reality (VR) for Continuing
                  Medical Education. This inaugural CME VR program aims to
                  enhance healthcare professionals&apos; knowledge and clinical
                  expertise in diagnosing and managing Alzheimer’s and related
                  neurocognitive disorders.
                </p>
              </div>
              {/* <div className="mt-4">
                <span className="font-bold">You’ll Experience…</span>
                <ul className="list-inside list-disc">
                  <li className="list-item">
                    <b>Hands-on simulations</b> for practical learning
                  </li>
                  <li className="list-item">
                    <b>Anywhere, anytime</b> access to training
                  </li>
                  <li className="list-item">
                    Confidence building with <b>risk-free practice</b>
                  </li>
                </ul>
              </div> */}
              {/* <p className="mt-2">
                Enroll <b className="underline">now</b> and step into the{" "}
                <b>future of nurse training</b>.
              </p>
              <p className="mt-2 text-sm italic">
                An OPXE Development and Training Innovation
              </p> */}
              <div className="mt-10 flex w-fit flex-row gap-4">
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
            <div className="stack absolute -right-[113px] top-[37px] -z-30">
              <Image
                src={header}
                alt=""
                priority
                loading="eager"
                placeholder="empty"
                draggable={false}
                // className="absolute left-[195.26px] top-[318px]"
                className="relative right-5 top-12 hidden max-h-[820px] w-full sm:inline-block"
              />
            </div>
          </section>
          <SiteStats
            className="mx-5 sm:mt-60 xl:-mx-32 xl:mt-0"
            programsCount={programs.length}
            activitiesCount={activitiesCount}
            learnersCount={urserCountResponse.data.size}
          />

          {/* Introduction Video */}
          <section className="mt-10 flex flex-col items-center sm:mt-[136px] sm:gap-11">
            {/* TODO: Swap image with a Video */}
            <Image src={video} alt="introduction video" className="px-10" />
            <div className="mt-5 flex flex-col items-center px-6 text-center sm:gap-8">
              <h2 className="hidden font-alexandria text-4xl/[44px] font-bold text-abyss sm:inline-block">
                Transforming Medical Education with Immersive XR and VR
              </h2>
              <h2 className="font-alexandria text-sm font-semibold text-abyss sm:hidden">
                Breaking Boundaries with Immersive Education
              </h2>
              <p className="mt-5 max-w-5xl text-center text-xs sm:mt-0 sm:text-xl/6">
                Interactive, cutting-edge programs that redefine clinical
                training, overcome geographical and resource barriers, and
                prepare healthcare professionals for the future.
              </p>
            </div>
          </section>

          {/* Feature Word in different language */}
          <LanguageBanner className="relative inset-x-0 -mx-40 mt-5 sm:mt-36" />

          <h1 className="my-5 text-center text-2xl font-extrabold text-[#21527C] sm:hidden">
            Why You Should Choose{" "}
            <span className="text-[#E58C93]">Embody.</span>
          </h1>
          {/* Why Embody */}
          <section className="mt-5 flex flex-col flex-wrap sm:mt-28 sm:gap-12 xl:mt-52 xl:flex-nowrap">
            <div className="flex flex-wrap justify-center gap-y-5 sm:flex-nowrap sm:gap-10 xl:gap-28">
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
          <FeaturedPrograms
            className="mt-10 sm:mt-[200px]"
            programs={programs}
          />

          {/* Testimonies */}
          <Testimony className="mt-10 w-full justify-center sm:-mt-[400px]" />

          {/* Community */}
          <CommunityInvite className="mb-[109px] sm:mt-40" />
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
