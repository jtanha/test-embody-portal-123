"use client";

import ArrowIcon from "@/components/icons/ArrowIcon";
import { useRouter } from "next/navigation";

export default function AdminAddUserLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const router = useRouter();

  return (
    <main className="flex max-h-dvh w-full flex-col gap-6 overflow-scroll px-8 pb-8 pt-20 md:p-8 lg:p-10">
      <section className="flex items-center gap-2 rounded-3xl">
        <button onClick={() => router.back()} className="h-18">
          <ArrowIcon
            className="size-12 fill-none stroke-midnight"
            direction="left"
          />
        </button>
        <h1 className="font-alexandria text-5xl">New User</h1>
      </section>
      {children}
    </main>
  );
}
