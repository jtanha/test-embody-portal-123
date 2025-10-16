"use client";

import wave_1 from "@/background/pages-wave-1.svg";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Image from "next/image";
import React from "react";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="relative lg:overflow-hidden grid min-h-dvh grid-rows-[auto_1fr_auto] overflow-y-clip pt-8">
      <Header className="mx-4 md:mx-8 lg:mx-20 xl:mx-40" />
      <>{children}</>
      <Footer />
      <Image
        alt=""
        src={wave_1}
        loading="lazy"
        className="absolute right-0 top-80 -z-10 hidden w-4/12 lg:block"
      />
    </div>
  );
}
