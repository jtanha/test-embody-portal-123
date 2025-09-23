// src/app/signup/page.tsx
"use client";

import { anonymousSignup } from "@/app/actions/auth";
import { Dialog, DialogContent } from "@/components/Dialog";
import Checkbox from "@/components/form/Checkbox";
import Field from "@/components/form/Field";
import SelectField from "@/components/form/SelectField";
import ArrowIcon from "@/components/icons/ArrowIcon";
import axios from "axios";
import { CloseSquare, Sms, Verify } from "iconsax-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import DynamicFieldsRenderer from "@/components/auth/DynamicFieldsRenderer";
import { collectOrgFields } from "@/components/auth/collectOrgFields";
import { useOrgSchema } from "@/components/auth/useOrgSchema";

import { countryOptions } from "@/components/ui/CountryInput";

export default function SignUp() {
  const router = useRouter();
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isVerificationDialogOpen, setIsVerificationDialogOpen] =
    useState(false);
  const [verificationEmail, setVerificationEmail] = useState<string | null>(
    null
  );
  const [status, setStatus] = useState<{
    title: string;
    message: string;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [pass, setPass] = useState<string | null>(null);
  const [confirmPass, setConfirmPass] = useState<string | null>(null);

  const { fields: orgFieldsSchema, loading: orgLoading } = useOrgSchema();

  async function handleSignup(formData: FormData) {
    try {
      setIsLoading(true);

      const data = {
        firstName: formData.get("firstName")?.toString().trim() ?? "",
        lastName: formData.get("lastName")?.toString().trim() ?? "",
        username: formData.get("username")?.toString().trim() ?? "",
        email: formData.get("email")?.toString().trim() ?? "",
        password: formData.get("password")?.toString().trim() ?? "",
        confirmPassword:
          formData.get("confirmPassword")?.toString().trim() ?? "",
        country: formData.get("country")?.toString().trim() ?? "",
        city: formData.get("city")?.toString().trim() ?? "",
        phoneNumber:
          formData.get("phoneNumber")?.toString().trim() || undefined,
        title: formData.get("title")?.toString().trim() || undefined,
      };

      if (!pass || pass !== confirmPass) {
        setStatus({ title: "Validation...", message: "Password Not Match" });
        setIsPopupOpen(true);
        return;
      }

      const dynamicOrgFields = collectOrgFields(formData, orgFieldsSchema);

      const payload = {
        ...data,
        orgFields: dynamicOrgFields,
      };

      const isSignedUp = await anonymousSignup(payload);

      if (isSignedUp.success === true) {
        setVerificationEmail(data.email);
        setIsVerificationDialogOpen(true);
      } else {
        if (isSignedUp.message?.includes("email-already")) {
          setStatus({ title: "Error", message: "Email Already Exists" });
        } else {
          setStatus({
            title: "Error",
            message: isSignedUp.message || "Signup failed",
          });
        }
        setIsPopupOpen(true);
      }
    } catch (error: any) {
      console.error(error?.message || error);
      setStatus({
        title: "Error",
        message: error?.message || "Unexpected error",
      });
      setIsPopupOpen(true);
    } finally {
      setIsLoading(false);
    }
  }

  const handleResendVerification = async () => {
    try {
      const response = await axios.post("/api/VerifyEmail", {
        body: { email: verificationEmail, password: pass },
      });
      if (response.data.status === 0) {
        setStatus({
          title: "Success",
          message:
            "Verification email has been resent. Please check your inbox.",
        });
      } else {
        setStatus({
          title: "Error",
          message:
            response.data.message || "Failed to resend verification email.",
        });
      }
      setIsPopupOpen(true);
    } catch {
      setStatus({
        title: "Error",
        message: "Failed to resend verification email. Please try again.",
      });
      setIsPopupOpen(true);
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
            Please verify your email address before signing in. We&apos;ve sent
            a verification link to:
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
                router.push("/signin");
              }}
              className="m-auto flex w-1/3 cursor-pointer items-center justify-center gap-x-2 rounded-md bg-transparent text-white"
            >
              Close <CloseSquare size={20} />
            </button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Popup */}
      {status !== null && isPopupOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="rounded-lg bg-white p-6 text-center shadow-lg">
            <h2 className="mb-4 text-2xl font-semibold">{status.title}</h2>
            <p className="mb-4">{status.message}</p>
            <button
              onClick={() => setIsPopupOpen(false)}
              className="rounded bg-blue-500 px-4 py-2 text-white transition hover:bg-blue-700"
            >
              Try Again...
            </button>
          </div>
        </div>
      )}

      <main className="flex h-full w-full justify-center px-5 py-8 sm:px-8 xl:px-16">
        <div className="flex max-w-full flex-col items-center gap-10">
          <h2 className="text-center font-alexandria text-xl font-bold sm:text-5xl/[2.75rem]">
            Create your account
          </h2>

          <form action={handleSignup} className="w-full">
            <div className="w-full gap-8">
              {/* ========== فیلدهای ثابت مشترک بین همه سازمان‌ها ========== */}
              <div className="flex flex-col gap-4">
                {/* Full Name */}
                <div
                  id="fullName"
                  className="flex grow flex-wrap items-end gap-4 sm:flex-nowrap"
                >
                  <Field
                    id="firstName"
                    name="firstName"
                    type="text"
                    title="First Name"
                    placeholder="First name"
                    required
                  />
                  <Field
                    id="lastName"
                    name="lastName"
                    type="text"
                    title="Last Name"
                    placeholder="Last name"
                    required
                  />
                </div>

                {/* Phone + Title */}
                <div
                  id="phoneTitle"
                  className="flex grow flex-wrap items-end gap-4 sm:flex-nowrap"
                >
                  <Field
                    id="phoneNumber"
                    name="phoneNumber"
                    type="number"
                    title="Phone Number"
                    placeholder="your phone number"
                  />
                  <Field
                    id="title"
                    name="title"
                    type="text"
                    placeholder="title"
                    title="Title"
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
                  required
                />

                {/* Email */}
                <Field
                  id="email"
                  name="email"
                  type="email"
                  title="Email"
                  placeholder="Email address"
                  autoComplete="email"
                  required
                />

                {/* Password */}
                <div className="flex flex-col gap-4 md:flex-row">
                  <Field
                    type="password"
                    id="password"
                    name="password"
                    title="Password"
                    required
                    placeholder="Password"
                    onChange={(e: any) => setPass(e.target.value)}
                  />
                  <Field
                    type="password"
                    id="confirmPassword"
                    name="confirmPassword"
                    title="Confirm Password"
                    required
                    placeholder="Confirm password"
                    onChange={(e: any) => setConfirmPass(e.target.value)}
                  />
                </div>

                {/* Country & City */}
                <div className="flex flex-col gap-4 md:flex-row">
                  <SelectField
                    id="country"
                    name="country"
                    required
                    title="Country"
                    placeholder="United States"
                    options={countryOptions}
                  />
                  <Field
                    type="text"
                    id="city"
                    name="city"
                    title="City"
                    placeholder="New York"
                  />
                </div>
              </div>
              {/* ========== پایان فیلدهای ثابت ========== */}

              {/* فیلدهای داینامیک که از بک می‌آید */}
              <h1 className="py-10 text-center text-xl font-bold sm:text-5xl">
                Additional Information
              </h1>

              {orgLoading ? (
                <div className="text-sm opacity-70">
                  Loading organization fields…
                </div>
              ) : (
                <>
                  {orgFieldsSchema?.length > 0 && (
                    <DynamicFieldsRenderer fields={orgFieldsSchema} />
                  )}
                </>
              )}
            </div>

            <div className="mt-10 flex flex-col items-center justify-center gap-10 sm:flex-row sm:items-center">
              <Checkbox id="termsOfService" name="termsOfService">
                {"I Agree with all of your "}
                <span className="text-[#564FFD]">Terms & Conditions</span>
              </Checkbox>

              <button
                type="submit"
                disabled={isLoading}
                className={`flex h-12 w-full items-center justify-center gap-1 self-end whitespace-nowrap rounded-lg bg-coral px-4 py-2 font-semibold text-white drop-shadow-mild sm:w-1/3 ${isLoading ? "bg-gray-400" : "hover:bg-blue-600"}`}
              >
                {isLoading ? (
                  <svg
                    className="mx-auto h-5 w-5 animate-spin text-white"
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
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.963 7.963 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                ) : (
                  <>
                    <span>Create Account</span>
                    <ArrowIcon className="h-6 w-6" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
