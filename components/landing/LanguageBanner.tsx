"use client";

import { cn } from "@/lib/utils";
import { ClassValue } from "clsx";
import { motion } from "framer-motion";
import { Fragment } from "react";

type BannerProps = {
  className?: ClassValue;
};

export default function LanguageBanner({ className }: BannerProps) {
  return (
    <div className={cn("overflow-x-clip", className)}>
      <motion.div
        initial={{ translateX: "0px" }}
        animate={{ translateX: "-50%" }}
        transition={{
          repeat: Infinity,
          duration: 40,
          ease: "linear",
        }}
        className="gradient-sky-coral flex w-fit items-center font-alexandria  text-[20px] mdtext-[24px] lg:text-4xl/[44px] font-bold text-transparent"
      >
        {Array(2)
          .fill([
            "μελλοντικός",
            "مستقبل",
            "Wèilái",
            "Futuro",
            "भविष्य",
            "Будущее",
            "Future",
            "Tương lai",
            "未来",
            "آینده",
            "Zukunft",
            "Avenir",
          ])
          .flat()
          .map((name, index) => (
            <Fragment key={index}>
              <span
                data-direction={index % 2 ? "r" : "l"}
                className="w-fit whitespace-nowrap bg-clip-text data-[direction=l]:bg-gradient-to-l data-[direction=r]:bg-gradient-to-r"
              >
                {name}
              </span>
              <div
                data-direction={index % 2 ? "r" : "l"}
                className="mx-[10px] h-[10px] w-[10px] rounded-full data-[direction=l]:bg-sky data-[direction=r]:bg-coral"
              />
            </Fragment>
          ))}
      </motion.div>
    </div>
  );
}
