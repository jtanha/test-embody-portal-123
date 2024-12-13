"use client";

import Checkbox from "@/components/form/Checkbox";
import Field from "@/components/form/Field";

import ArrowIcon from "@/components/icons/ArrowIcon";
import { useState } from "react";

import { anonymousSignup } from "@/app/actions/auth";
import SelectField from "@/components/form/SelectField";
import { useRouter } from "next/navigation";
import OAuth from "@/components/auth/OAuth";
import HDivider from "@/components/HDivider";

export default function SignUp() {
  const router = useRouter();
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const [status, setStatus] = useState(null);

  const [isLoading, setIsLoading] = useState(false);
  const [pass, setPass] = useState(null);
  const [confirmPass, setConfirmPass] = useState(null);
  const [npiLength, setNpiLength] = useState(0);
  const [gyearLength, setGyearLength] = useState(0);

  async function handleSignup(formData: FormData) {
    const data1 = {
      firstName: formData.get("firstName"),
      lastName: formData.get("lastName"),
      username: formData.get("username"),
      email: formData.get("email"),
      password: formData.get("password"),
      confirmPassword: formData.get("confirmPassword"),
      country: formData.get("country"),
      city: formData.get("city"),
      npi: formData.get("npi"),
      graduationyear: formData.get("graduationyear"),
      credentials: formData.get("credentials"),
      practicesetting: formData.get("practicesetting"),
      medicalspecialties: formData.get("medicalspecialties"),
      career: formData.get("career"),
      state: formData.get("state"),
    };

    setIsLoading(true);
    if (pass == null || pass !== confirmPass) {
      setStatus("Password Not Match");
      setIsPopupOpen(true);
    } else if (gyearLength !== 4) {
      setStatus("Graduationyear Length most be 4");
      setIsPopupOpen(true);
    } else if (npiLength !== 10) {
      setStatus("NPI Length most be 10");
      setIsPopupOpen(true);
    } else {
      const isSignedUp: string = (await anonymousSignup(data1)).toString();

      if (isSignedUp == "true") {
        router.push("/signin");
      } else {
        let errorMessage = isSignedUp.slice(24, -2);

        // Check Error Type
        if (errorMessage == "auth/email-already-in-use") {
          //  Error (auth/email-already-in-use).
          setStatus("Email Already in use");
          setIsPopupOpen(true);
        } else {
          setStatus(errorMessage);
          setIsPopupOpen(true);
        }
      }
    }
    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  }

  const [gyear, setGyear] = useState(false);
  const [npiShow, setNpiShow] = useState(false);

  function npiHandler(length: number) {
    setNpiLength(length);
    if (length == 10) {
      setNpiShow(false);
    } else {
      setNpiShow(true);
    }
  }
  function gyearHandler(length: number) {
    setGyearLength(length);
    if (length == 4) {
      setGyear(false);
    } else {
      setGyear(true);
    }
  }

  return (
    <div className="flex">
      {/* popup code */}
      {status !== null && isPopupOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="rounded-lg bg-white p-6 text-center shadow-lg">
            <h2 className="mb-4 text-2xl font-semibold">{status}!</h2>
            <p className="mb-4">{status}</p>
            <button
              onClick={() => setIsPopupOpen(false)}
              className="rounded bg-blue-500 px-4 py-2 text-white transition hover:bg-blue-700"
            >
              Please Try Again...
            </button>
          </div>
        </div>
      )}
      <main className="flex h-full w-full justify-center px-5 sm:px-8 xl:px-16 py-8">
        <div className="flex max-w-full flex-col items-center gap-10">
          <h2 className="text-center font-alexandria text-xl sm:text-5xl/[2.75rem] font-bold">
            Create your account
          </h2>
          {
            <form action={handleSignup} className="w-full">
              <div className="w-full gap-8">
                <div className="flex flex-col gap-4">
                  {/* Full Name & */}
                  <div id="fullName" className="flex sm:flex-nowrap flex-wrap grow items-end gap-4">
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
                  {/* Phone Number */}
                  <div id="fullName" className="flex sm:flex-nowrap flex-wrap grow items-end gap-4">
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
                      onChange={(e) => setPass(e.target.value)}
                    />
                    <Field
                      type="password"
                      id="confirmPassword"
                      name="confirmPassword"
                      title="Confirm Password"
                      placeholder="Confirm password"
                      onChange={(e) => setConfirmPass(e.target.value)}
                    />
                  </div>

                  {/* Providence & City */}
                  <div className="flex flex-col gap-4 md:flex-row">
                    <Field
                      type="text"
                      id="country"
                      name="country"
                      title="Country"
                      placeholder="United States"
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
                <h1 className="text-xl sm:text-5xl py-10 font-bold text-center">CME User Information</h1>
                <div className="flex flex-col gap-4">
                  <Field
                    type="number"
                    id="npi"
                    name="npi"
                    title="NPI"
                    placeholder="4568795421"
                    maxLength={10}
                    minLength={10}
                    onChange={(e) => {
                      npiHandler(e.target.value.length);
                    }}
                  />
                  <p
                    className={`text-xs font-bold text-red-600 ${npiShow ? "inline-block" : "hidden"}`}
                  >
                    npi length should be 10
                  </p>
                  <Field
                    type="text"
                    id="experience"
                    name="experience"
                    title="HOW LONG HAVE YOU BEEN IN THIS HEALTH PROFESSION?"
                    placeholder="HEALTH PROFESSION YEAR/MONTH"
                    maxLength={2}
                    minLength={1}
                    onChange={(e) => {
                      npiHandler(e.target.value.length);
                    }}
                  />
                  <p
                    className={`text-xs font-bold text-red-600 ${npiShow ? "inline-block" : "hidden"}`}
                  >
                    npi length should be 10
                  </p>
                  <Field
                    type="text"
                    id="organization"
                    name="organization"
                    title="Organization / Affiliation "
                    placeholder="Organization / Affiliation"
                    maxLength={10}
                    minLength={10}
                    onChange={(e) => {
                      npiHandler(e.target.value.length);
                    }}
                  />
                  <p
                    className={`text-xs font-bold text-red-600 ${npiShow ? "inline-block" : "hidden"}`}
                  >
                    npi length should be 10
                  </p>
                  <div className="flex flex-col gap-4 md:flex-row">
                    <Field
                      type="number"
                      id="graduationyear"
                      name="graduationyear"
                      title="Graduation Year"
                      placeholder="1995"
                      maxLength={4}
                      minLength={4}
                      min={1900}
                      onChange={(e) => {
                        gyearHandler(e.target.value.length);
                      }}
                    />
                    <SelectField
                      id="credentials"
                      name="credentials"
                      title="Credentials"
                      placeholder="Choose..."
                      options={[
                        "MD",
                        "DO",
                        "PA",
                        "NP",
                        "PharmD",
                        "PhD",
                        "RN",
                        "None",
                        "Other",
                      ]}
                    />
                  </div>
                  <p
                    className={`text-xs font-bold text-red-600 ${gyear ? "block" : "hidden"}`}
                  >
                    graduationyear length should be 4
                  </p>

                  <div className="flex flex-col gap-4 md:flex-row">
                    <SelectField
                      id="practicesetting"
                      name="practicesetting"
                      title="Practice Setting"
                      placeholder="Academic Full-Time"
                      options={[
                        "Academic Full-Time",
                        "Community Mental Health Care",
                        "Federal or Government Agency (e.g. VA, NIH)",
                        "Long term care facility",
                        "Manager Care facility",
                        "Private Practice or Office Based",
                        "Other",
                      ]}
                    />
                    <SelectField
                      id="medicalspecialties"
                      name="medicalspecialties"
                      title="Medical Specialties"
                      placeholder="Cardiology"
                      options={[
                        "Cardiology",
                        "Clinical Neuropsychology",
                        "Counseling - Addiction",
                        "Counseling - Mental Health",
                        "Developmental Therapy",
                        "Emergency Medicine",
                        "Endocrinology",
                        "Internal Medicine",
                        "Naturopath",
                        "Nephrology",
                        "Neurology",
                        "Neuropsychiatry",
                        "Neuropsychology",
                        "Nursing",
                        "Obstetrics/Gynecology",
                        "Oncology",
                        "Pediatrics",
                        "Pharmacy",
                        "Primary Care/Family Practice",
                        "Psychiatry",
                        "Psychiatry - Addiction",
                        "Psychiatry - Child/Adolescent",
                        "Psychiatry - Geriatric",
                        "Psychology",
                        "Surgery",
                        "None",
                        "Other",
                      ]}
                    />
                  </div>
                  <div className="flex flex-col gap-4 md:flex-row">
                    <SelectField
                      id="career"
                      name="career"
                      title="Career/Industry"
                      placeholder="Student - Medical"
                      options={[
                        "Social Worker",
                        "Journalist",
                        "Attorney",
                        "Student - Medical",
                        "Student - Other",
                        "Pharmaceutical/Industry",
                        "Practicing Clinician",
                        "Other Career",
                      ]}
                    />
                    <Field
                      type="text"
                      id="state"
                      name="state"
                      title="State"
                      placeholder="New York"
                    />
                  </div>
                  <div className="flex flex-col gap-4 md:flex-row">
                    <SelectField
                      id="practice"
                      name="practice"
                      title="Years in Practice "
                      placeholder="Years in Practice"
                      options={[
                        "0 - 1",
                        "2 - 5",
                        "6 - 10",
                        "11 - 20",
                        "20+"
                      ]}
                    />
                  </div>
                </div>
              </div>
              <div className="mt-10 flex justify-center flex-col items-center gap-10 sm:flex-row sm:items-center">
                <Checkbox id="termsOfService" name="termsOfService">
                  {"I Agree with all of your "}
                  <span className="text-[#564FFD]">Terms & Conditions</span>
                </Checkbox>
                <button
                  type="submit"
                  disabled={isLoading}
                  className={`flex h-12 w-full sm:w-1/3 items-center justify-center gap-3 self-end whitespace-nowrap rounded-lg bg-coral px-4 py-2 font-semibold text-white drop-shadow-mild ${
                    isLoading ? "bg-gray-400" : "hover:bg-blue-600"
                  }`}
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
          }
          <div className="flex w-min flex-col gap-6">
            <HDivider>Sign up with</HDivider>
            <OAuth />
          </div>
        </div>
      </main>
    </div>
  );
}
