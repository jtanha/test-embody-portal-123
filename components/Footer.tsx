"use client";

import { cn } from "@/lib/utils";
import { StaticImport } from "next/dist/shared/lib/get-img-props";
import Image from "next/image";
import Link from "next/link";
import React from "react";

import Logo from "@/components/Logo";
import FacebookIcon from "@/components/icons/FacebookIcon";
import LinkedInIcon from "@/components/icons/LinkedInIcon";

import location_pin from "@/public/assets/icons/location_pin.svg";
import mail from "@/public/assets/icons/mail.svg";
import phone from "@/public/assets/icons/phone.svg";
import FooterLogo from "@/public/assets/landing/FooterLogo";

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
      { name: "Feature", href: "#" },
      { name: "Course", href: "#" },
      { name: "Support", href: "#" },
      { name: "Forum", href: "#" },
    ],
  },
  courses: {
    title: "Courses",
    links: [
      { name: "Design", href: "#" },
      { name: "Language", href: "#" },
      { name: "Marketing", href: "#" },
      { name: "Developer", href: "#" },
      { name: "Photography", href: "#" },
    ],
  },
  contact: {
    title: "Contact Information",
    links: [
      {
        name: "2972 Westheimer Rd. Santa Ana, Illinois 85486",
        href: "#",
        icon: location_pin,
        alt: "location",
      },
      { name: "educare31@gmail.com", href: "#", icon: mail, alt: "mail" },
      { name: "(704) 555-0127", href: "#", icon: phone, alt: "phone" },
    ],
  },
};

type FooterProps = React.HTMLAttributes<HTMLElement>;

export default function Footer({ className }: FooterProps) {
  return (
    <footer
      className={cn(
        "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10 bg-abyss px-6 md:px-5 lg:px-40 pb-28 pt-24 text-fog",
        className
      )}
    >
      {/* Row 1: Logo and Contact Information */}
      <div className="grid grid-cols-2  w-full justify-normal  md:justify-between  gap-5 sm:ml-0 ml-[-16px] m-4 md:mr-10 ">
        <div className="flex flex-col justify-between gap-10">
          <div className="grid grid-cols-1 gap-10">
            <Link href="/">
              <FooterLogo />
            </Link>
            <p className="w-40 sm:max-w-100 text-[13px] md:text-[13px] lg:text-xl/6  text-fog">
              In tincidunt maecenas tellus velit condimentum amet ac blandit fames.
            </p>
          </div>
          <div className="flex gap-4">
            <Link href="#">
              <FacebookIcon className="w-10 fill-fog" />
            </Link>
            <Link href="#">
              <LinkedInIcon className="w-10 fill-fog" />
            </Link>
          </div>
        </div>

        {/* Contact Information */}
        {/* <div className="flex flex-col gap-10 sm:w-full w-[50vw] sm:mr-0 mr-3 sm:absolute static sm:left-[65%] left-0"> */}
        <div className="">
        <h3 className="text-left font-alexandria text-[16px] md:text-[16px] lg:text-2xl/[29px] font-bold">
            Contact Information
          </h3>
          <ul className="flex flex-col gap-6 mt-[1.9rem] ">
            {footer_links.contact.links.map(({ name, href, icon, alt }, index) => (
              <li key={index} className="flex items-center gap-3">
                {icon && <Image src={icon} alt={alt || ""} width={20} height={20} />}
                <Link href={href} className="align-top text-[12px] md:text-[12px] lg:text-xl/6">
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Row 2: Courses and Company */}
      <div className="grid grid-cols-2 gap-12 mt-4">
        {Object.entries(footer_links).map(([key, { title, links }]) => {
          if (key === "contact") return null; // Skip contact section as it's already rendered
          return (
            <div key={key} className="flex flex-col gap-10">
              <h3 className="text-left font-alexandria text-[18px] md:text-[16px] lg:text-2xl/[29px] font-bold">
                {title}
              </h3>
              <ul className="flex flex-col gap-6">
                {links.map(({ name, href }, index) => (
                  <li key={index}>
                    <Link href={href} className="text-[13px] md:text-[13px] lg:text-xl/6">
                      {name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </footer>


  );
}
