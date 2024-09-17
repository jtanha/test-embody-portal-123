"use client";

import { signup } from "@/app/actions/auth";
import Field from "@/components/form/Field";
import { useRouter } from "next/navigation";

export default function SignupPage() {

  const route = useRouter()

  return (
    <section className="rounded-lg bg-white p-4">
      <form action={(data: FormData)=>{
        signup(data);
        route.push("/admin/users")
      }} className="flex flex-col gap-4">
        <div className="flex flex-col gap-4">
          {/* Full Name & */}
          <div id="fullName" className="flex grow items-end gap-4">
            <Field
              id="firstName"
              name="firstName"
              type="text"
              title="First Name"
              placeholder="First name"
              className="rounded-lg"
            />
            <Field
              id="lastName"
              name="lastName"
              type="text"
              placeholder="Last name"
              className="rounded-lg"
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
            className="rounded-lg"
          />

          {/* Email */}
          <Field
            id="email"
            name="email"
            type="email"
            title="Email"
            placeholder="Email address"
            autoComplete="email"
            className="rounded-lg"
          />

          {/* Password */}
          <div className="flex flex-col gap-4 md:flex-row">
            <Field
              type="password"
              id="password"
              name="password"
              title="Password"
              placeholder="Password"
              className="rounded-lg"
            />
            <Field
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              title="Confirm Password"
              placeholder="Confirm password"
              className="rounded-lg"
            />
          </div>
        </div>
        <div className="flex grow flex-col items-start justify-end gap-6 sm:flex-row sm:items-center">
          <button
            type="submit"
            className="gradient-abyss-sea flex h-12 items-center justify-center gap-3 whitespace-nowrap rounded-2xl bg-gradient-to-t px-6 font-semibold text-white drop-shadow-mild"
          >
            <span className="hidden sm:block">Create</span>
          </button>
        </div>
      </form>
    </section>
  );
}
