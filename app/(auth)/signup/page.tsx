"use client"

import Image from "next/image";

import OAuth from "@/components/auth/OAuth";
import Checkbox from "@/components/form/Checkbox";
import Field from "@/components/form/Field";
import HDivider from "@/components/HDivider";

import ArrowIcon from "@/components/icons/ArrowIcon";
import vr_man from "@/public/assets/auth/vr-man.jpg";

import { anonymousSignup } from "@/app/actions/auth";
import { useRouter } from "next/navigation";
import SelectField from "@/components/form/SelectField";

export default function SignUp() {

  const router = useRouter();

  return (
    <div className="flex">

      <main className="flex h-full w-full justify-center px-16 py-8">
        <div className="flex max-w-full flex-col gap-10 items-center">
          <h2 className="hidden text-center font-alexandria text-4xl/[2.75rem] font-bold sm:block">
            Create your account
          </h2>
          {
            <form action={
              async (formData: FormData) => {
                // const isSignedUp = 
                await anonymousSignup(formData);
                // if (isSignedUp) {
                //   router.push("/signin");
                // }
              }
            } className="flex flex-col gap-6 items-center">
              <div className="flex gap-8 w-[60dvw]">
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
                <div className="flex flex-col gap-4 w-[624px]">
                  <Field
                    type="text"
                    id="npi"
                    name="npi"
                    title="NPI"
                    placeholder="4568795421"
                  />
                  <div className="flex flex-col gap-4 md:flex-row">
                    <Field
                      type="text"
                      id="graduationyear"
                      name="graduationyear"
                      title="Graduation Year"
                      placeholder="1995"
                    />
                    <SelectField
                      id="credentials"
                      name="credentials"
                      title="Credentials"
                      placeholder="Choose..."
                      options={["MD", "DO", "PA", "NP", "PharmD", "PhD", "RN", "None", "Other"]} />
                  </div>
                  <div className="flex flex-col gap-4 md:flex-row">
                    <SelectField
                      id="practicesetting"
                      name="practicesetting"
                      title="Practice Setting"
                      placeholder="Academic Full-Time"
                      options={["Academic Full-Time",
                        "Community Mental Health Care",
                        "Federal or Government Agency (e.g. VA, NIH)",
                        "Long term care facility",
                        "Manager Care facility",
                        "Private Practice or Office Based",
                        "Other"]} />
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
                        "Other"
                      ]} />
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
                      ]} />
                    <Field
                      type="text"
                      id="state"
                      name="state"
                      title="State"
                      placeholder="New York"
                    />
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-start gap-10 mt-10 sm:flex-row sm:items-center ">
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
          <div className="flex flex-col gap-6 w-min">
            {/* <HDivider>Sign up with</HDivider>
            <OAuth /> */}
          </div>
        </div>
      </main>
    </div>
  );
}
