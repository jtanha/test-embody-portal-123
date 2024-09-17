"use client"

import Image from "next/image";
import OAuth from "@/components/auth/OAuth";
import Checkbox from "@/components/form/Checkbox";
import Field from "@/components/form/Field";
import HDivider from "@/components/HDivider";
import ArrowIcon from "@/components/icons/ArrowIcon";
import neon_xray from "@/public/assets/auth/neon-xray.jpg";
import { AuthContext } from "@/components/providers/AuthProvider";
import { useContext } from "react";
import { signinX } from "@/app/actions/auth";
import { useRouter } from "next/navigation";

export default function SignIn() {

  const authContext = useContext(AuthContext);
  const route = useRouter()

  return (

    <div className="flex">
      <aside className="relative hidden h-full w-7/12 overflow-clip rounded-ee-2xl lg:block">
        <Image
          alt="Neon skeleton x-ray"
          src={neon_xray}
          fill
          priority
          quality={75}
          placeholder="blur"
          sizes="(min-width: 1024px) 33vw, 0vw"
          className="object-cover object-left"
        />
      </aside>
      <main className="flex h-full w-full justify-center px-16 py-8">
        <div className="flex max-w-full flex-col gap-10">
          <h2 className="hidden text-center font-alexandria text-4xl/[2.75rem] font-bold sm:block">
            Sign in to your account
          </h2>
          {authContext &&
            <form action={async (data:FormData) => {
              const role = await signinX(authContext)(data);
              if (role == "admin") {
                route.push("/admin")
              }else{
                route.push("/dashboard")
              }
            }} 
            className="flex flex-col gap-6">
              <div className="flex flex-col gap-4">
                {/* Email */}
                <Field
                  id="email"
                  name="email"
                  type="text"
                  title="Email address"
                  autoComplete="email"
                  placeholder="Email address"
                />
                {/* Password */}
                <div className="flex flex-col gap-4 md:flex-row">
                  <Field
                    type="password"
                    id="password"
                    name="password"
                    title="Password"
                    placeholder="Password"
                  />
                </div>
              </div>
              <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
                <Checkbox id="termsOfService" name="termsOfService">
                  Remember me
                </Checkbox>
                <button
                  type="submit"
                  className="flex h-12 items-center justify-center gap-3 self-end whitespace-nowrap rounded-2xl bg-coral px-6 font-semibold text-white drop-shadow-mild"
                >
                  <span className="hidden sm:block">Sign In</span>
                  <ArrowIcon className="h-6 w-6" />
                </button>
              </div>
            </form>
          }

          <div className="flex flex-col gap-6">
            <HDivider>Sign in with</HDivider>
            <OAuth />
          </div>
        </div>
      </main>
    </div>
  );
}
