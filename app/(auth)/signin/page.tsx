"use client";

import { SignInResponseModel } from "@/app/api/login/route";
import OAuth from "@/components/auth/OAuth";
import { Dialog, DialogContent, DialogHeader } from "@/components/Dialog";
import Checkbox from "@/components/form/Checkbox";
import Field from "@/components/form/Field";
import HDivider from "@/components/HDivider";
import ArrowIcon from "@/components/icons/ArrowIcon";
import neon_xray from "@/public/assets/auth/neon-xray.jpg";
import axios from "axios";
import { useSession } from "next-auth/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SignIn() {
  const [dialog, setDialog] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState<null | string>(null);
  const [password, setPassword] = useState<null | string>(null);
  const router = useRouter();
  const session = useSession();

  async function handleSign(e) {
    e.preventDefault();
    setIsLoading(true);
    try {
      if (!email || !password) {
        setDialog({
          type: "error",
          message: "Please Fill Email And Password",
        });
        setIsLoading(false);
        return;
      }

      const body = {
        email: email,
        password: password,
      };

      const loginResponse = (await axios.post("/api/login", { body }))
        .data as SignInResponseModel;
      console.log(loginResponse);

      if (loginResponse.status == 0) {
        setIsLoading(false);
        session && session.data.user.role == "admin"
          ? router.push("/admin")
          : router.push("/dashboard");
      } else {
        switch (loginResponse.status) {
          // Success login
          case 0:
            break;
          // Invalid credentials
          case 1:
            setDialog({
              type: "error",
              message: "Email Or Password Incorrect",
            });
            setIsLoading(false);
            break;

          // Email Already exists
          case 2:
            setDialog({
              type: "error",
              message: "Email Already exists",
            });
            setIsLoading(false);
            break;

          // Invalid Inputs
          case 3:
            setDialog({
              type: "error",
              message: "Invalid Inputs",
            });
            setIsLoading(false);
            break;

          default:
            setDialog({
              type: "error",
              message: "Unknown Error",
            });
            setIsLoading(false);
            break;
        }
      }
    } catch (error) {
      console.log(error);

      setDialog({
        type: "error",
        message: "An error occurred while Signing in.",
      });
      setIsLoading(false);
    }
  }

  return (
    <div className="flex">
      {/* Dialog for Success/Error */}
      {dialog && (
        <Dialog open={true}>
          <DialogContent className="min-w-[850px] gap-9 bg-fog">
            <DialogHeader className="h-fit justify-center gap-4 border-b-4 pb-2">
              <h1 className="text-center text-xl font-semibold">
                {dialog.message}
              </h1>
            </DialogHeader>
            <button
              onClick={() => setDialog(null)}
              className="m-auto w-1/3 rounded-md bg-blue-800 py-3 text-white"
            >
              Close
            </button>
          </DialogContent>
        </Dialog>
      )}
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

          <form className="flex flex-col gap-6">
            <div className="flex flex-col gap-4">
              {/* Email */}
              <Field
                id="email"
                name="email"
                type="text"
                title="Email address"
                autoComplete="email"
                placeholder="Email address"
                onChange={(e) => setEmail(e.target.value)}
              />
              {/* Password */}
              <div className="flex flex-col gap-4 md:flex-row">
                <Field
                  type="password"
                  id="password"
                  name="password"
                  title="Password"
                  placeholder="Password"
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <Checkbox id="termsOfService" name="termsOfService">
                Remember me
              </Checkbox>
              {/* <LoadingButton /> */}
              {/* <button
                type="submit"
                className="flex h-12 items-center justify-center gap-3 self-end whitespace-nowrap rounded-2xl bg-coral px-6 font-semibold text-white drop-shadow-mild"
              >
                {loading && (
                  <div className="loader mr-2 h-4 w-4 animate-spin rounded-full border-t-2 border-white"></div>
                )}
                <span className="hidden sm:block">Sign In</span>
                <ArrowIcon className="h-6 w-6" />
              </button> */}
              {/* Submit Button */}
              <button
                onClick={handleSign}
                className={`flex h-12 items-center justify-center gap-3 self-end whitespace-nowrap rounded-2xl bg-coral px-6 font-semibold text-white drop-shadow-mild ${
                  isLoading ? "flex justify-center bg-gray-400" : ""
                }`}
              >
                {isLoading ? (
                  <>
                    <svg
                      className="mr-3 h-5 w-5 animate-spin text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    signing ...
                  </>
                ) : (
                  <>
                    <span className="hidden sm:block">Sign In</span>
                    <ArrowIcon className="h-6 w-6" />
                  </>
                )}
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
