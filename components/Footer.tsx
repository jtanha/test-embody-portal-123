"use client";

import { cn } from "@/lib/utils";
import { StaticImport } from "next/dist/shared/lib/get-img-props";
import Image from "next/image";
import Link from "next/link";
import React from "react";

import FacebookIcon from "@/components/icons/FacebookIcon";
import LinkedInIcon from "@/components/icons/LinkedInIcon";

import location_pin from "@/public/assets/icons/location_pin.svg";
import mail from "@/public/assets/icons/mail.svg";
import Logo from "./Logo";

const footer_links: Record<
  string,
  {
    title: string;
    links: {
      name: string;
      href: string;
      icon?: string | StaticImport;
      alt?: string;
    }[];
  }
> = {
  company: {
    title: "Company",
    links: [
      { name: "News", href: "/news" },
      { name: "Programs", href: "/courses" },
      { name: "Support", href: "/support" },
      { name: "Forum", href: "/forum" },
    ],
  },
  // courses: {
  //   title: "Courses",
  //   links: [
  //     { name: "Design", href: "#" },
  //     { name: "Language", href: "#" },
  //     { name: "Marketing", href: "#" },
  //     { name: "Developer", href: "#" },
  //     { name: "Photography", href: "#" },
  //   ],
  // },
  contact: {
    title: "Contact Information",
    links: [
      {
        name: "118 Bay Lane Centerville, MA 02632",
        href: "#",
        icon: location_pin,
        alt: "location",
      },
      {
        name: "smoloney@embodyxr.com",
        href: "email:smoloney@embodyxr.com",
        icon: mail,
        alt: "mail",
      },
      // { name: "", href: "#", icon: phone, alt: "phone" },
    ],
  },
};
type FooterProps = React.HTMLAttributes<HTMLElement>;

export default function Footer({ className }: FooterProps) {
  return (
    <footer
      className={cn(
        "grid grid-cols-1 bg-abyss px-6 pb-28 pt-24 text-fog md:grid-cols-2 md:px-5 lg:grid-cols-2 xl:gap-10 xl:pl-40",
        className
      )}
    >
      <div className="flex flex-col justify-between gap-10">
        <div className="grid-cols grid gap-14">
          <Link href="/" className="w-fit">
            <Logo />
          </Link>
          <p className=" text-lg text-fog lg:text-xl/6">
            EmbodyXR transforms healthcare education and training through immersive VR and simulation programs, rigorously peer-reviewed for clinical accuracy and designed to align with ACCME and INACSL® standards, ensuring evidence-based and impactful learning experiences.
          </p>
        </div>
        <div className="mb-20 flex gap-4 md:mb-0">
          <Link href="#">
            <FacebookIcon className="w-10 fill-fog" />
          </Link>
          <Link href="#">
            <LinkedInIcon className="fill-fog" />
          </Link>
        </div>
      </div>
      <div className="flex flex-row flex-wrap gap-5 sm:flex-nowrap xl:gap-18">
        {Object.entries(footer_links).map(([key, { title, links }]) => (
          <div key={key} className="flex w-fit flex-col gap-10">
            <h3 className="h-9 text-left align-top font-alexandria text-lg font-bold md:text-xl lg:text-2xl/[29px]">
              {title}
            </h3>
            <ul className="flex flex-col gap-6">
              {links.map(({ name, href, icon, alt }, index) => (
                <li key={index} className="flex items-center gap-3">
                  {icon && <Image src={icon} alt={alt || ""} />}
                  <Link
                    href={href}
                    className="align-top text-base lg:text-xl/6"
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  );
}
