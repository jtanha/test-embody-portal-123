"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import Image from "next/image";
import React from "react";

import Button from "@/components/Button";

import group from "@/public/assets/landing/group.jpg";
import Link from "next/link";

type CommunityInviteProps = React.HTMLAttributes<HTMLElement>;

export default function CommunityInvite({ className }: CommunityInviteProps) {
  return (
    <section
      className={cn(
        "flex w-full flex-col items-center justify-center gap-6 sm:flex-row sm:items-end",
        className
      )}
    >
      <div className="relative h-[420px] w-full sm:min-w-[40vw]">
        <svg
          width="480"
          height="320"
          fill="none"
          className="absolute bottom-5 left-[-0.77rem] lg:left-9"
        >
          <rect
            x="0"
            y="0"
            width="480"
            height="320"
            rx="70"
            stroke="url(#coral-sky)"
          />
          <defs>
            <linearGradient id="coral-sky">
              <stop stopColor="#E58C93" />
              <stop offset="1" stopColor="#9ACBEC" />
            </linearGradient>
          </defs>
        </svg>
        <motion.div
          className="gradient-sea-sky absolute bottom-9 right-6 h-12 w-5 rounded-full bg-gradient-to-t sm:w-11"
          initial={{ translateY: "-5px" }}
          animate={{ translateY: "5px" }}
          transition={{
            duration: 4,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
          }}
        />
        <motion.svg
          fill="none"
          width={130}
          height={71}
          className="absolute right-0 top-16"
          initial={{ translateX: "-10px", translateY: "-10px" }}
          animate={{ translateX: "10px", translateY: "10px" }}
          transition={{
            translateX: {
              duration: 4,

              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            },
            translateY: {
              duration: 5.6,

              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            },
          }}
        >
          <path
            d="M127 15c-21 23-62 58-53 13 11-57-31-1-49 24 1-1-40 55-11-40"
            stroke="#E58C93"
            strokeWidth="6"
          />
        </motion.svg>
        <Image
          src={group}
          alt="alt"
          height={320}
          width={480}
          draggable={false}
          className="absolute bottom-0 left-4 rounded-[70px]"
        />
        <motion.svg
          width="45"
          height="50"
          fill="none"
          className="absolute bottom-[275px] left-0"
          initial={{ translateY: "10px" }}
          animate={{ translateY: "-10px" }}
          transition={{
            repeat: Infinity,
            repeatType: "reverse",
            duration: 2,
            ease: "easeInOut",
          }}
        >
          <path
            d="m28 32-4 12-1 1a1 1 0 0 1-1 0l-1-1-4-12s0 0 0 0l-1-1-11-4-1-1a2 2 0 0 1 0-1l1-1 11-4 1-1s0 0 0 0l4-13h1a1 1 0 0 1 1 0h1l4 13s0 0 0 0l1 1 11 4 1 1a2 2 0 0 1 0 1l-1 1-11 4-1 1s0 0 0 0v0Z"
            stroke="url(#sky-abyss)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <defs>
            <linearGradient id="sky-abyss" gradientTransform="rotate(90)">
              <stop stopColor="#9ACBEC" />
              <stop offset="1" stopColor="#3B86A4" />
            </linearGradient>
          </defs>
        </motion.svg>
      </div>
      <div className="mb-16 flex w-full flex-col items-center justify-center gap-13">
        <div className="flex flex-col items-center justify-center gap-6">
          <h2 className="text-center font-alexandria text-[22px] font-bold md:text-[24px] lg:text-4xl/[44px]">
            Join Our <span className="text-coral">Doctor-Designed XR/VR </span>
            Community, Today!
          </h2>
          <p className="text-[18px text-center md:text-[16px] lg:text-2xl/[29px]">
            Start learning by registering Now!
          </p>
        </div>
        <Link href="/signup">
          <Button className="bg-abyss py-3 drop-shadow-mild">
            Sign up Now!
          </Button>
        </Link>
      </div>
    </section>
  );
}
