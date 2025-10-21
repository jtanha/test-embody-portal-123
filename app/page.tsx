import Button from "@/components/Button";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import CommunityInvite from "@/components/landing/CommunityInvite";
import CoreFeatures from "@/components/landing/CoreFeatures";
import FeaturedPrograms from "@/components/landing/FeaturedPrograms";
import Impact from "@/components/landing/Impact";
import LanguageBanner from "@/components/landing/LanguageBanner";
import Library from "@/components/landing/Library";
import MeasuredOutcomes from "@/components/landing/MeasuredOutcomes";
import Partner from "@/components/landing/Partner";
import Programs from "@/components/landing/Programs";
import Secure from "@/components/landing/Secure";
import SiteStats from "@/components/landing/SiteStats";
import Testimony from "@/components/landing/Testimony";
import WhyCard from "@/components/landing/WhyCard";
import { ProgramModel } from "@/components/models/ProgramModel";
import { customFetch } from "@/components/providers/customFetch";
import { cn } from "@/lib/utils";
import cube from "@/public/assets/icons/cube.svg";
import globe from "@/public/assets/icons/globe.svg";
import headset from "@/public/assets/icons/headset.svg";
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
import opexLogo from "@/public/assets/landing/opexLogo.jpg";
import video from "@/public/assets/landing/Video.png";
import axios from "axios";
import Image from "next/image";

// Force dynamic rendering - no static generation
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function Home() {
  // Fetch programs with error handling
  let programs: ProgramModel[] = [];
  let programsArray: any[] = [];
  try {
    const response = await customFetch("/programs/all");
    programs = response.programs as ProgramModel[];
    programsArray = Array.isArray(response?.programs) ? response.programs : [];
  } catch (error) {
    console.error("Failed to fetch programs:", error);
  }

  // Fetch user count with error handling
  let userCount = 0;
  try {
    const urserCountResponse = await axios.get(
      "https://getuserscount-sibk5zhata-uc.a.run.app"
    );
    userCount = urserCountResponse.data.size;
  } catch (error) {
    console.error("Failed to fetch user count:", error);
  }

  const activitiesCount = programsArray.reduce(
    (sum: number, program: any) =>
      sum + (program.activities == undefined ? 0 : program.activities.length),
    0
  );

  const featuredPrograms = [
    {
      id: 1,
      title: "PCM Panel & Cool Cube™ Training",
      description: "Advanced cold chain management for vaccine integrity.",
    },
    {
      id: 2,
      title: "Alzheimer's & MCI Clinical Education",
      description: "Early recognition, staging, and clinical decision-making.",
    },
    {
      id: 3,
      title: "Nursing Procedures & Device Onboarding",
      description: "Hands-on skill acquisition and procedural mastery.",
    },
  ];

  return (
    <div className="relative flex min-h-[100dvh] flex-col overflow-x-hidden bg-abyss/5">
      <Header className="mx-5 mt-8 sm:mx-40" />
      <main className="grow overflow-clip sm:px-10 xl:px-40">
        {/* Hero Section */}
        <section
          role="banner"
          className="relative h-fit text-abyss sm:mx-24 sm:mb-[113px]"
          aria-labelledby="hero-heading"
        >
          <div className="relative my-16 flex w-full flex-col px-8 lg:w-3/5 xl:mt-44">
            <div className="mb-6 overflow-hidden rounded-2xl">
              <Image
                className="hidden h-auto w-full transition-transform duration-700 hover:scale-105 xl:inline-block"
                height={250}
                width={400}
                src={opexLogo}
                alt="Opex Logo"
                sizes="(max-width: 1080px) 100vw, 500px"
              />
            </div>
            <h2
              id="hero-heading"
              className={cn(
                "mb-6 font-alexandria text-3xl font-bold sm:text-5xl",
                "gradient-midnight-abyss bg-gradient-to-t bg-clip-text text-transparent"
              )}
            >
              EmbodyXR Platform
            </h2>
            <div className="mt-8 w-full font-inter text-base sm:text-lg">
              <p className="mb-4 text-lg font-bold text-abyss sm:text-xl">
                Transforming Education, Collaboration, and Training
              </p>
              <p className="mb-6 text-sm leading-relaxed text-abyss sm:text-base">
                EmbodyXR advances healthcare, education, and workforce
                development through immersive AR, VR, and simulation. Our
                no-code platform enables educators and subject matter experts to
                design rigorously structured programs with measurable outcomes
                or collaborate with our team to engineer custom XR classrooms,
                laboratories, and collaborative learning environments.
              </p>
              <p className="text-sm leading-relaxed text-abyss sm:text-base">
                From clinical training to team-based learning and higher
                education, the EmbodyXR platform supports single- and multi-user
                sessions across PC, mobile, and VR headsets. Programs are
                deployed with precision, scale seamlessly, and eliminate the
                protracted development cycles and prohibitive costs historically
                associated with XR solutions.
              </p>
            </div>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a href="/demo" className="group inline-block">
                <Button className="gradient-abyss-sea h-12 px-6 text-base font-semibold shadow-md transition-transform duration-300 hover:scale-105 hover:shadow-lg focus:ring-2 focus:ring-sky/50">
                  <Image
                    src={redirect}
                    alt="Request demo"
                    className="mr-2 h-5 w-5"
                  />
                  <span className="leading-[19px]">Request Demo</span>
                </Button>
              </a>
            </div>
          </div>
          <div className="stack absolute -right-[113px] top-[37px] -z-30">
            <div className="relative overflow-hidden rounded-3xl">
              <Image
                src={header}
                alt="Hero background"
                priority
                loading="eager"
                placeholder="empty"
                draggable={false}
                className="relative right-5 top-12 hidden max-h-[820px] w-full transition-transform duration-700 hover:scale-105 lg:inline-block"
                sizes="(max-width: 1024px) 100vw, 820px"
              />
            </div>
          </div>
        </section>

        <SiteStats
          className="mx-5 sm:mt-60 xl:-mx-32 xl:mt-0"
          programsCount={programs.length}
          activitiesCount={activitiesCount}
          learnersCount={userCount}
        />

        {/* Introduction Video */}
        <section
          className="mt-10 flex flex-col items-center sm:mt-[136px] sm:gap-11"
          aria-labelledby="video-heading"
        >
          <div className="hover:shadow-3xl group relative overflow-hidden rounded-3xl duration-500">
            <Image
              src={video}
              alt="Introduction video"
              className="w-full max-w-6xl px-4 transition-transform duration-700 group-hover:scale-105 sm:px-10"
              sizes="(max-width: 1280px) 100vw, 1280px"
            />
          </div>
          <div className="mt-8 flex max-w-5xl flex-col items-center px-6 text-center sm:gap-8">
            <h2
              id="video-heading"
              className="mb-6 hidden font-alexandria text-3xl font-bold text-abyss sm:inline-block sm:text-4xl"
            >
              Transforming Medical Education with Immersive XR and VR
            </h2>
            <h2 className="mb-4 font-alexandria text-2xl font-bold text-abyss sm:hidden sm:text-3xl">
              Breaking Boundaries with Immersive Education
            </h2>
            <p className="max-w-4xl text-base leading-relaxed text-abyss sm:text-lg">
              Interactive, cutting-edge programs that redefine clinical
              training, overcome geographical and resource barriers, and prepare
              healthcare professionals for the future.
            </p>
          </div>
        </section>

        <LanguageBanner className="relative inset-x-0 -mx-40 mt-5 sm:mt-36" />

        <h1 className="my-8 text-center text-2xl font-extrabold text-[#21527C] sm:hidden sm:text-3xl">
          Why You Should Choose <span className="text-[#E58C93]">Embody.</span>
        </h1>

        {/* Why Embody Section */}
        <section className="mt-8 flex flex-col flex-wrap sm:mt-28 sm:gap-12 xl:mt-52 xl:flex-nowrap">
          <div className="flex flex-wrap justify-center gap-6 sm:flex-nowrap sm:gap-10 xl:gap-20">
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
              <div key={index} className="group">
                <WhyCard icon={icon} title={title} description={description} />
              </div>
            ))}
          </div>
        </section>

        <CoreFeatures className="mt-16 sm:mt-32" />
        <Programs className="mt-16 sm:mt-24" />
        <Library className="mt-16 sm:mt-32" />
        <MeasuredOutcomes className="mt-16 sm:mt-32" />
        <FeaturedPrograms className="mt-16 sm:mt-[200px]" programs={programs} />
        <Impact className="-mt-[400px]" />
        <Testimony className="mt-16 w-full justify-center sm:mt-20" />
        <Partner className="mt-16 sm:mt-32" />
        <Secure className="mt-16 sm:mt-[200px]" />
        <CommunityInvite className="mb-[109px] sm:mt-40" />
      </main>
      <Footer />

      {/* Background Images */}
      <Image
        src={blob_1}
        alt="Background decoration"
        height={763}
        loading="eager"
        placeholder="empty"
        draggable={false}
        className="absolute left-0 top-[171.07px] -z-40 opacity-60"
      />
      <Image
        src={blob_2}
        alt="Background decoration"
        loading="eager"
        placeholder="empty"
        draggable={false}
        className="absolute -right-0 top-[442px] -z-40 opacity-60"
      />
      <Image
        src={wave_1}
        alt="Background wave"
        loading="eager"
        placeholder="empty"
        draggable={false}
        className="absolute inset-x-0 top-[238px] -z-50 w-full opacity-40"
      />
      <Image
        src={looper_1}
        alt="Background looper"
        draggable={false}
        className="absolute left-0 top-[998px] -z-50 opacity-50"
      />
      <Image
        src={dots_1}
        alt="Background dots"
        draggable={false}
        className="absolute right-0 top-[1942px] -z-50 opacity-40"
      />
      <Image
        src={wave_2}
        alt="Background wave"
        draggable={false}
        className="absolute left-0 top-[2558px] -z-50 w-full opacity-40"
      />
      <Image
        src={wave_3}
        alt="Background wave"
        draggable={false}
        className="absolute right-0 top-[4096px] -z-50 opacity-50"
      />
    </div>
  );
}
