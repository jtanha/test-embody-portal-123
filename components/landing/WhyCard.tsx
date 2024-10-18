"use client";

import { getRandomInt } from "@/lib/utils";
import { motion } from "framer-motion";
import { StaticImport } from "next/dist/shared/lib/get-img-props";
import Image from "next/image";

type CardProps = {
  icon: string | StaticImport;
  title: string;
  description: string;
};

export default function Card({ icon, title, description }: CardProps) {
  return (
    <div className="flex flex-col items-center mx-0 md:mx-3 lg:mx-0 w-full md:w-[200px] w-full">
      <motion.div
        initial={{ translateY: "-4px" }}
        animate={{ translateY: "5px" }}
        transition={{
          delay: getRandomInt(-2, 0),
          repeat: Infinity,
          repeatType: "mirror",
          ease: "easeInOut",
          duration: getRandomInt(2.3, 2.8),
        }}
        className="gradient-abyss-sea z-10 flex h-[90px] w-[90px] items-center justify-center rounded-full bg-gradient-to-t"
      >
        <Image src={icon} alt="headset" draggable={false} width={40} />
      </motion.div>
      <div className="-mt-[45px] h-[245px] w-[290px] bg-[url('/assets/landing/card.svg')] bg-cover bg-center px-4 pb-13 pt-20">
        <div className="flex flex-col items-center gap-3">
          <h3 className="text-center text-[16px] md:text-[16px] lg:text-[22px]/[27px] font-extrabold text-fog">
            {title}
          </h3>
          <p className="max-w-64 text-center text-[12px] md:text-[12px] lg:text-base/[150%] text-fog drop-shadow-[0px_4px_4px_#00000040]">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}
