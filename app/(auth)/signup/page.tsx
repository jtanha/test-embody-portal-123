"use client"

import Image from "next/image";

import OAuth from "@/components/auth/OAuth";
import Checkbox from "@/components/form/Checkbox";
import Field from "@/components/form/Field";
import HDivider from "@/components/HDivider";

import ArrowIcon from "@/components/icons/ArrowIcon";
import vr_man from "@/public/assets/auth/vr-man.jpg";

import { useContext } from "react";
import { AuthContext } from "@/components/providers/AuthProvider";
import { anonymousSignup } from "@/app/actions/auth";
import { useRouter } from "next/navigation";

export default function SignUp() {

  const router = useRouter();

  return (
    <div className="flex">
      <aside className="relative hidden h-full w-7/12 overflow-clip rounded-ee-2xl lg:block">
        <Image
          alt="Man wearing VR headset"
          src={vr_man}
          fill
          priority
          quality={75}
          placeholder="blur"
          sizes="(min-width: 1024px) 33vw, 0vw"
          className="-scale-x-100 object-cover object-right"
        />
      </aside>
      <main className="flex h-full w-full justify-center px-16 py-8">
        <div className="flex max-w-full flex-col gap-10">
          <h2 className="hidden text-center font-alexandria text-4xl/[2.75rem] font-bold sm:block">
            Create your account
          </h2>
          {
            <form action={
              async (formData: FormData) => {
                const isSignedUp = await anonymousSignup(formData);
                if (isSignedUp) {
                  router.push("/dashboard");
                }
              }
            } className="flex flex-col gap-6">
              <div className="flex flex-col gap-4">
                {/* Full Name & */}
                <div id="fullName" className="flex grow items-end gap-4">
                  <Field
                    id="firstName"
                    name="firstName"
                    type="text"
                    title="First Name"
                    placeholder="First name"
                  />
                  <Field
                    id="lastName"
                    name="lastName"
                    type="text"
                    placeholder="Last name"
                  />
                </div>

                {/* Username */}
                <Field
                  id="username"
                  name="username"
                  type="text"
                  title="Username"
                  placeholder="Username"
                  autoComplete="username"
                />

                {/* Email */}
                <Field
                  id="email"
                  name="email"
                  type="email"
                  title="Email"
                  placeholder="Email address"
                  autoComplete="email"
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
                  <Field
                    type="password"
                    id="confirmPassword"
                    name="confirmPassword"
                    title="Confirm Password"
                    placeholder="Confirm password"
                  />
                </div>
              </div>
              <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
                <Checkbox id="termsOfService" name="termsOfService">
                  {"I Agree with all of your "}
                  {/* TODO: Add Terms of Service Link */}
                  <span className="text-[#564FFD]">Terms & Conditions</span>
                </Checkbox>
                <button
                  type="submit"
                  className="flex h-12 items-center justify-center gap-3 self-end whitespace-nowrap rounded-2xl bg-coral px-6 font-semibold text-white drop-shadow-mild"
                >
                  <span className="hidden sm:block">Create Account</span>
                  <ArrowIcon className="h-6 w-6" />
                </button>
              </div>
            </form>
          }
          <div className="flex flex-col gap-6">
            <HDivider>Sign up with</HDivider>
            <OAuth />
          </div>
        </div>
      </main>
    </div>
  );
}
