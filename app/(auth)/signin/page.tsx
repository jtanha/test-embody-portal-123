"use client";

import Image from "next/image";
import OAuth from "@/components/auth/OAuth";
import Checkbox from "@/components/form/Checkbox";
import Field from "@/components/form/Field";
import HDivider from "@/components/HDivider";
import ArrowIcon from "@/components/icons/ArrowIcon";
import neon_xray from "@/public/assets/auth/neon-xray.jpg";
import { signIn } from "next-auth/react"; // Adjusted to use the right import
import { useRouter } from "next/navigation";
import { useState } from "react";
import { findOptimalInsertionRange } from "ckeditor5";

async function loginWithCredentials(formObj: Record<string, FormDataEntryValue>) {
  const result = await signIn("credentials", {
    redirect: false, 
    email: formObj.email as string,
    password: formObj.password as string,
  });

  return result;
}

export default function SignIn() {
  const [error, setError] = useState<string | null>(null);
  const [loading,setLoading]=useState<Boolean>(false)
  const router = useRouter();

  const handleSignIn = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const formObj = Object.fromEntries(formData.entries());
    setLoading(true)
    const result = await loginWithCredentials(formObj);

    if (result?.error) {
      // setError(result.error);
      setError("Email or password is wrong!")
      setTimeout(() => {
        setError(null);
      }, 5000);
      setLoading(false)
    } else {
      router.push("/dashboard");
      setLoading(false)
    }
  };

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
          {error && <p style={{ color: "red" }}>Error: {error}</p>}
          <form onSubmit={handleSignIn} className="flex flex-col gap-6">
            <div className="flex flex-col gap-4">
              <Field
                id="email"
                name="email"
                type="email"
                title="Email address"
                autoComplete="email"
                placeholder="Email address"
              />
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
                <span className="hidden sm:block">
                  {loading?"Loading...":"Sign In"}
                  </span>
                  {!loading&&(<ArrowIcon className="h-6 w-6" />)}
              </button>
            </div>
          </form>

          <div className="flex flex-col gap-6">
            <HDivider>Sign in with</HDivider>
            <OAuth />
          </div>
        </div>
      </main>
    </div>
  );
}
