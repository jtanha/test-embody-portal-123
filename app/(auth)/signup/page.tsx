"use client";

import Checkbox from "@/components/form/Checkbox";
import Field from "@/components/form/Field";
import ArrowIcon from "@/components/icons/ArrowIcon";
import { useState } from "react";
import { anonymousSignup } from "@/app/actions/auth";
import SelectField from "@/components/form/SelectField";
import { useRouter } from "next/navigation";
import { organizationOptions } from "@/components/ui/OrganizationInput";
import { credentialsOptions } from "@/components/ui/CredentialsInput";
import { countryOptions } from "@/components/ui/CountryInput";
import { medicalspecialtiesOptions } from "@/components/ui/MedicalSpecialtyInput";
import { industryOptions } from "@/components/ui/IndustryInput";
import { yearsOfPracticeOptions } from "@/components/ui/YearsOfPractice";
import { experienceOptions } from "@/components/ui/ExperienceInput";
import { Dialog, DialogContent, DialogHeader } from "@/components/Dialog";
import { Sms, Verify, CloseSquare } from "iconsax-react";
import axios from "axios";

export default function SignUp() {
  const router = useRouter();
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isVerificationDialogOpen, setIsVerificationDialogOpen] = useState(false);
  const [verificationEmail, setVerificationEmail] = useState<string | null>(null);

  const [status, setStatus] = useState<{ title: string, message: string } | null>(null);

  const [isLoading, setIsLoading] = useState(false);
  const [pass, setPass] = useState(null);
  const [confirmPass, setConfirmPass] = useState(null);

  async function handleSignup(formData: FormData) {
    try {
      setIsLoading(true);
      const data = {
        firstName: formData.get("firstName").toString().trim(),
        lastName: formData.get("lastName").toString().trim(),
        username: formData.get("username").toString().trim(),
        email: formData.get("email").toString().trim(),
        password: formData.get("password").toString().trim(),
        confirmPassword: formData.get("confirmPassword").toString().trim(),
        country: formData.get("country").toString().trim(),
        credentials: formData.get("credentials").toString().trim(),
        practicesetting: formData.get("practicesetting").toString().trim(),
        medicalspecialties: formData.get("medicalspecialties").toString().trim(),
        career: formData.get("career").toString().trim(),
        state: formData.get("state").toString().trim(),
        experience: formData.get("experience").toString().trim(),
        organization: formData.get("organization").toString().trim(),
        ypractice: formData.get("ypractice").toString().trim(),

        graduationyear: formData.get("graduationyear").toString().trim() || undefined,
        phoneNumber: formData.get("phoneNumber")?.toString().trim() || undefined,
        city: formData.get("city").toString().trim() || undefined,
        npi: formData.get("npi").toString().trim() || undefined,
        title: formData.get("title").toString().trim() || undefined,
      };

      if (pass == null || pass !== confirmPass) {
        setStatus({
          title: "Validation...",
          message: "Password Not Match",
        });
        setIsPopupOpen(true);

        return;
      }

      const isSignedUp = await anonymousSignup(data);

      if (isSignedUp.success == true) {
        setVerificationEmail(data.email);
        setIsVerificationDialogOpen(true);
      } else {
        // Check Error Type
        if (isSignedUp.message.includes("email-already")) {
          setStatus({
            title: "Error",
            message: "Email Already Exists",
          });
          setIsPopupOpen(true);
        } else {
          setStatus({
            title: "Error",
            message: isSignedUp.message
          });
          setIsPopupOpen(true);
        }
      }

    } catch (error) {
      console.log(error.message);
    } finally {
      setIsLoading(false);
    }
  }

  const handleResendVerification = async () => {
    try {
      const response = await axios.post("/api/VerifyEmail", {
        body: {
          email: verificationEmail,
          password: pass,
        }
      });

      if (response.data.status === 0) {
        setStatus({
          title: "Success",
          message: "Verification email has been resent. Please check your inbox.",
        });
        setIsPopupOpen(true);
      } else {
        setStatus({
          title: "Error",
          message: response.data.message || "Failed to resend verification email. Please try again.",
        });
        setIsPopupOpen(true);
      }
    } catch (error) {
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
                router.push("/signin");
              }}
              className="m-auto flex w-1/3 cursor-pointer items-center justify-center gap-x-2 rounded-md bg-transparent text-white"
            >
              Close <CloseSquare size={20} />
            </button>
          </div>
        </DialogContent>
      </Dialog>

      {/* popup code */}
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
          {
            <form action={handleSignup} className="w-full">
              <div className="w-full gap-8">
                <div className="flex flex-col gap-4">
                  {/* Full Name & */}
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
                      required={true}
                    />
                    <Field
                      id="lastName"
                      name="lastName"
                      type="text"
                      title="Last Name"
                      placeholder="Last name"
                      required={true}
                    />
                  </div>
                  {/* Phone Number */}
                  <div
                    id="fullName"
                    className="flex grow flex-wrap items-end gap-4 sm:flex-nowrap"
                  >
                    <Field
                      id="phoneNumber"
                      name="phoneNumber"
                      type="number"
                      title="Phone Number"
                      placeholder="your phone number"
                      required={false}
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
                    required={true}
                  />

                  {/* Email */}
                  <Field
                    id="email"
                    name="email"
                    type="email"
                    title="Email"
                    placeholder="Email address"
                    autoComplete="email"
                    required={true}
                  />

                  {/* Password */}
                  <div className="flex flex-col gap-4 md:flex-row">
                    <Field
                      type="password"
                      id="password"
                      name="password"
                      title="Password"
                      required={true}
                      placeholder="Password"
                      onChange={(e) => setPass(e.target.value)}
                    />
                    <Field
                      type="password"
                      id="confirmPassword"
                      name="confirmPassword"
                      title="Confirm Password"
                      placeholder="Confirm password"
                      required={true}
                      onChange={(e) => setConfirmPass(e.target.value)}
                    />
                  </div>

                  {/* Providence & City */}
                  <div className="flex flex-col gap-4 md:flex-row">
                    <SelectField
                      id="country"
                      name="country"
                      required={true}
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
                <h1 className="py-10 text-center text-xl font-bold sm:text-5xl">
                  CME User Information
                </h1>
                <div className="flex flex-col gap-4">
                  <Field
                    type="number"
                    id="npi"
                    name="npi"
                    title="NPI (National Provider Identifier)"
                    placeholder="4568795421"
                    maxLength={10}
                    minLength={10}
                  />
                  <SelectField
                    id="experience"
                    name="experience"
                    title="How long have you been in this health proffession?"
                    placeholder="Health Professional year/month"
                    options={experienceOptions}
                    required={true}
                  />
                  <SelectField
                    id="organization"
                    name="organization"
                    title="Organization / Affiliation"
                    placeholder="Organization / Affiliation"
                    options={organizationOptions}
                    required={true}
                  />
                  <div className="flex flex-col gap-4 md:flex-row">
                    <Field
                      type="number"
                      id="graduationyear"
                      name="graduationyear"
                      required={false}
                      title="Graduation Year"
                      placeholder="1995"
                      maxLength={4}
                      minLength={4}
                      min={1900}
                    />
                    <SelectField
                      id="credentials"
                      name="credentials"
                      title="Credentials"
                      required={true}
                      placeholder="Choose..."
                      options={credentialsOptions}
                    />
                  </div>

                  <div className="flex flex-col gap-4 md:flex-row">
                    <SelectField
                      id="practicesetting"
                      name="practicesetting"
                      title="Practice Setting"
                      placeholder="Academic Full-Time"
                      required={true}
                      options={[
                        "Academic Full-Time",
                        "Community Mental Health Care",
                        "Federal or Government Agency (e.g. VA, NIH)",
                        "Long term care facility",
                        "Manager Care facility",
                        "Private Practice or Office Based",
                        "None applicable",
                        "Other",
                      ]}
                    />
                    <SelectField
                      id="medicalspecialties"
                      name="medicalspecialties"
                      required={true}
                      title="Medical Specialty"
                      placeholder="Cardiology"
                      options={medicalspecialtiesOptions}
                    />
                  </div>
                  <div className="flex flex-col gap-4 md:flex-row">
                    <SelectField
                      id="career"
                      name="career"
                      title="Career/Industry"
                      required={true}
                      placeholder="Student - Medical"
                      options={industryOptions}
                    />
                    <Field
                      type="text"
                      id="state"
                      name="state"
                      required={true}
                      title="State"
                      placeholder="New York"
                    />
                  </div>
                  <div className="flex flex-col gap-4 md:flex-row">
                    <SelectField
                      id="ypractice"
                      name="ypractice"
                      title="Years in Practice "
                      required={true}
                      placeholder="Years in Practice"
                      options={yearsOfPracticeOptions}
                    />
                  </div>
                </div>
              </div>
              <div className="mt-10 flex flex-col items-center justify-center gap-10 sm:flex-row sm:items-center">
                <Checkbox id="termsOfService" name="termsOfService">
                  {"I Agree with all of your "}
                  <span className="text-[#564FFD]">Terms & Conditions</span>
                </Checkbox>
                <button
                  type="submit"
                  disabled={isLoading}
                  className={`flex h-12 w-full items-center justify-center gap-1 self-end whitespace-nowrap rounded-lg bg-coral px-4 py-2 font-semibold text-white drop-shadow-mild sm:w-1/3 ${isLoading ? "bg-gray-400" : "hover:bg-blue-600"
                    }`}
                >
                  {isLoading ? (
                    <>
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
                    </>
                  ) : (
                    <>
                      <span>Create Account</span>
                      <ArrowIcon className="h-6 w-6" />
                    </>
                  )}
                </button>
              </div>
            </form>
          }
        </div>
      </main>
    </div>
  );
}
