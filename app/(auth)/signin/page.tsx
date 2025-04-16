"use client";

import { SignInResponseModel } from "@/app/api/login/route";
import { signOut } from "@/auth";
import { Dialog, DialogContent, DialogHeader } from "@/components/Dialog";
import Checkbox from "@/components/form/Checkbox";
import Field from "@/components/form/Field";
import ArrowIcon from "@/components/icons/ArrowIcon";
import { auth } from "@/firebase";
import neon_xray from "@/public/assets/auth/neon-xray.jpg";
import axios from "axios";
import { sendPasswordResetEmail } from "firebase/auth";
import { CloseCircle, CloseSquare, Key, Sms, Verify } from "iconsax-react";
import { useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SignIn() {
  const [dialog, setDialog] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isForget, setIsForget] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [isError, setIsError] = useState<boolean>(false);
  const [email, setEmail] = useState<null | string>(null);
  const [forgetEmail, setForgetEmail] = useState<null | string>(null);
  const [password, setPassword] = useState<null | string>(null);
  const router = useRouter();
  const session = useSession();
  const [isVerificationDialogOpen, setIsVerificationDialogOpen] = useState(false);
  const [verificationEmail, setVerificationEmail] = useState<string | null>(null);

  async function handleSign(e) {
    e.preventDefault();
    setIsLoading(true);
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

    // Update the session
    let sess = await session.update();

    switch (loginResponse.status) {
      // Success login
      case 0:
        console.log(sess.user.isEmailVerified);

        if (sess.user.isEmailVerified) {
          if (sess.user.role == "admin" || sess.user.role == "faculty")
            router.push("/dashboard/admin");
          else router.push("/dashboard");
          setIsLoading(false);
          break;
        } else {
          setVerificationEmail(email);
          setIsVerificationDialogOpen(true);
          setIsLoading(false);
          await signOut();
          break;
        }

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

      // Network Error
      case 4:
        setDialog({
          type: "error",
          message: "Network Error",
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

  const emailRegex = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

  const handleForget = () => {
    setIsForget(false);
    if (!emailRegex.test(forgetEmail)) {
      setIsError(true);
    } else {
      sendPasswordResetEmail(auth, email)
        .then(() => {
          setShowAlert(true);
        })
        .catch((error) => {
          console.log(error);
        });
    }
  };

  const handleResendVerification = async () => {
    if (!email || !password) {
      setDialog({
        type: "error",
        message: "Please Fill Email And Password",
      });
      setIsLoading(false);
      return;
    }

    try {
      const response = await axios.post("/api/VerifyEmail", {
        body: {
          email: email,
          password: password,
        }
      });

      if (response.data.status === 0) {
        setDialog({
          type: "success",
          message: "Verification email has been resent. Please check your inbox.",
        });
        setIsVerificationDialogOpen(false);
      } else {
        setDialog({
          type: "error",
          message: response.data.message || "Failed to resend verification email. Please try again.",
        });
      }
    } catch (error) {
      setDialog({
        type: "error",
        message: "Failed to resend verification email. Please try again.",
      });
    }
  };

  return (
    <div className="flex">
      {/* Email Verification Dialog */}
      <Dialog open={isVerificationDialogOpen}>
        <DialogContent className="-gap-y-3 grid h-fit w-full justify-items-center gap-9 border-0 bg-[#21527CCC]">
          <div className="m-auto flex h-32 w-32 items-center justify-center rounded-full bg-[#F1F9FA4D]">
            <Sms size={50} />
          </div>
          <h1 className="-mt-3 text-center text-2xl text-white">
            Email Verification Required
          </h1>
          <p className="-mt-5 text-center text-lg text-white">
            Please verify your email address before signing in. We&apos;ve sent a verification link to:
          </p>
          <p className="font-medium text-[#01C07D]">{verificationEmail}</p>
          <div className="flex w-full flex-col gap-4">
            <button
              onClick={handleResendVerification}
              className="m-auto flex w-1/3 cursor-pointer justify-center gap-x-2 rounded-md bg-[#01C07D] py-3 text-white"
            >
              Resend Verification <Verify size={20} />
            </button>
            <button
              onClick={() => {
                setIsVerificationDialogOpen(false);
                setEmail("");
                setPassword("");
              }}
              className="m-auto flex w-1/3 cursor-pointer items-center justify-center gap-x-2 rounded-md bg-transparent text-white"
            >
              Close <CloseSquare size={20} />
            </button>
          </div>
        </DialogContent>
      </Dialog>
      {/* Dialog for Success*/}
      <Dialog open={showAlert}>
        <DialogContent className="-gap-y-3 grid h-fit w-full justify-items-center gap-9 border-0 bg-[#21527CCC]">
          <div className="m-auto flex h-32 w-32 items-center justify-center rounded-full bg-[#F1F9FA4D]">
            <Sms size={50} />
          </div>
          <h1 className="-mt-3 text-center text-2xl text-white">
            Please Check{" "}
            <span className="font-extrabold text-[#01C07D]">Your Email</span>
          </h1>
          <button
            onClick={() => setShowAlert(false)}
            className="m-auto -mt-5 flex w-1/3 cursor-pointer justify-center gap-x-2 rounded-md bg-[#01C07D] py-3 text-white"
          >
            Ok <Verify size={20} />
          </button>
        </DialogContent>
      </Dialog>
      {/* Error Dialog */}
      <Dialog open={isError}>
        <DialogContent className="-gap-y-3 grid h-fit w-full justify-items-center gap-9 border-0 bg-[#21527CCC]">
          <div className="m-auto flex h-32 w-32 items-center justify-center rounded-full bg-[#F1F9FA4D]">
            <CloseCircle size={50} />
          </div>
          <h1 className="-mt-5 text-center text-2xl text-white">
            Please Complete Email for{" "}
            <span className="font-extrabold text-[#951818]">
              Reset Password
            </span>
          </h1>
          <button
            onClick={() => setIsError(false)}
            className="m-auto flex w-1/3 cursor-pointer items-center justify-center gap-x-2 rounded-md bg-[#01C07D] py-3 text-white"
          >
            Close <CloseCircle size={20} />
          </button>
        </DialogContent>
      </Dialog>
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

      {/* Dialog for Forget Password*/}
      <Dialog open={isForget}>
        <DialogContent className="-gap-y-3 grid h-fit w-full justify-items-center gap-9 border-0 bg-[#21527CCC]">
          <div className="m-auto flex h-32 w-32 items-center justify-center rounded-full bg-[#F1F9FA4D]">
            <Key size={50} />
          </div>
          <h1 className="-mt-3 text-center text-2xl text-white">
            Reset Your <span className="text-[#01C07D]">Password</span>
          </h1>
          <p className="-mt-5 text-center text-lg text-white">
            please write your email to reset your password
          </p>
          <input
            placeholder="Email Address"
            type="text"
            onChange={(e) => setForgetEmail(e.target.value)}
            className="flex h-12 w-full border border-[#E9EAF0] bg-white px-3 py-2 placeholder:text-[#8C94A3]"
          />
          <Link
            href={"/dashboard/live-event"}
            onClick={handleForget}
            className="m-auto -mt-5 flex w-1/3 cursor-pointer justify-center gap-x-2 rounded-md bg-[#01C07D] py-3 text-white"
          >
            Confirm <Verify size={20} />
          </Link>
          <button
            onClick={() => setIsForget(false)}
            className="m-auto -mt-5 flex cursor-pointer items-center justify-center gap-x-2 rounded-md bg-transparent text-white"
          >
            Close <CloseSquare size={20} />
          </button>
        </DialogContent>
      </Dialog>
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
        <div className="flex w-1/2 flex-col gap-10">
          <h2 className="hidden text-center font-alexandria text-4xl/[2.75rem] font-bold sm:block">
            Sign in to your account
          </h2>

          <form className="flex flex-col gap-6 ">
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
              <button
                onClick={handleSign}
                className={`flex h-12 items-center justify-center gap-3 self-end whitespace-nowrap rounded-2xl bg-coral px-6 font-semibold text-white drop-shadow-mild ${isLoading ? "flex justify-center bg-gray-400" : ""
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
            <p
              onClick={() => {
                setIsForget(!isForget);
              }}
              className="cursor-pointer text-blue-600"
            >
              Forget Password?
            </p>
          </form>
        </div>
      </main>
    </div>
  );
}
