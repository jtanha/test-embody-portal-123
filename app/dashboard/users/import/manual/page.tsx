"use client"

import adminManualUserSignup from "@/app/actions/adminManualUserSignup";
import Field from "@/components/form/Field";
import SelectField from "@/components/form/SelectField";
import User, { Roles } from "@/components/models/UserModel";
import { customFetch } from "@/components/providers/customFetch";
import { countryOptions } from "@/components/ui/CountryInput";
import { credentialsOptions } from "@/components/ui/CredentialsInput";
import { experienceOptions } from "@/components/ui/ExperienceInput";
import { industryOptions } from "@/components/ui/IndustryInput";
import { medicalspecialtiesOptions } from "@/components/ui/MedicalSpecialtyInput";
import { organizationOptions } from "@/components/ui/OrganizationInput";
import { yearsOfPracticeOptions } from "@/components/ui/YearsOfPractice";
import { SignupFormSchema } from "@/lib/definitions";
import axios from "axios";
import { redirect, useRouter } from "next/navigation";
import { useState } from "react";

export default function SignupPage() {



  const [npiLength, setNpiLength] = useState(0);
  const [gyearLength, setGyearLength] = useState(0);

  const [gyear, setGyear] = useState(false);
  const [npiShow, setNpiShow] = useState(false);

  const router = useRouter()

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

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    try {
      await adminManualUserSignup(formData);
      router.push("/dashboard/users")
    } catch (error) {
      console.error('Error during signup:', error);
    }
  }


  return (
    <section className="rounded-lg bg-white p-4">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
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
              className="rounded-lg"
            />
            <Field
              id="lastName"
              name="lastName"
              type="text"
              title="Last Name"
              placeholder="Last name"
              className="rounded-lg"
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

          {/* Providence & City */}
          <div className="flex flex-col gap-4 md:flex-row">
            <SelectField
              id="country"
              name="country"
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
              onChange={(e) => {
                npiHandler(e.target.value.length);
              }}
            />
            {/* <p
                    className={`text-xs font-bold text-red-600 ${npiShow ? "inline-block" : "hidden"}`}
                  >
                    npi length should be 10
                  </p> */}
            <SelectField
              id="experience"
              name="experience"
              title="HOW LONG HAVE YOU BEEN IN THIS HEALTH PROFESSION?"
              placeholder="HEALTH PROFESSION YEAR/MONTH"
              options={experienceOptions}
            />

            <SelectField
              id="organization"
              name="organization"
              title="Organization / Affiliation"
              placeholder="Organization / Affiliation"
              options={organizationOptions}
            />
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
              // onChange={(e) => {
              //   gyearHandler(e.target.value.length);
              // }}
              />
              <SelectField
                id="credentials"
                name="credentials"
                title="Credentials"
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
                options={[
                  "Primary Care",
                  "Cardiology (Specialty Care)",
                  "Oncology (Specialty Care)",
                  "Neurology (Specialty Care)",
                  "Endocrinology (Specialty Care)",
                  "Gastroenterology (Specialty Care)",
                  "Dermatology (Specialty Care)",
                  "Rheumatology (Specialty Care)",
                  "Emergency Department (ED) (Hospital Settings)",
                  "Intensive Care Unit (ICU) (Hospital Settings)",
                  "General Inpatient (Hospital Settings)",
                  "Surgical Units (Hospital Settings)",
                  "Ambulatory Care",
                  "Rehabilitation Centers (Post-Acute Care)",
                  "Skilled Nursing Facilities (Post-Acute Care)",
                  "Long-Term Care Facilities (Post-Acute Care)",
                  "Home Health Care",
                  "Pediatrics",
                  "Obstetrics (Women's Health)",
                  "Gynecology (Women's Health)",
                  "Mental Health & Psychiatry",
                  "Geriatrics",
                  "Hospice & Palliative Care",
                  "Academic & Research Settings",
                  "Public Health & Community Medicine",
                  "Occupational Health",
                  "Sports Medicine",
                  "Telemedicine/Virtual Care",
                  "Pharmacy Practice",
                  "Military & Veteran Care",
                  "Correctional Health",
                  "Urgent Care"
                ]}
              />
              <SelectField
                id="medicalspecialties"
                name="medicalspecialties"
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
                placeholder="Student - Medical"
                options={industryOptions}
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
                id="ypractice"
                name="ypractice"
                title="Years in Practice "
                placeholder="Years in Practice"
                options={yearsOfPracticeOptions}
              />
            </div>
          </div>
        </div>
        <div className="flex grow flex-col items-start justify-end gap-6 sm:flex-row sm:items-center">
          <button
            type="submit"
            className="gradient-abyss-sea flex h-12 items-center justify-center gap-3 whitespace-nowrap rounded-2xl bg-gradient-to-t px-20 font-semibold text-white drop-shadow-mild"
          >
            <span className="block">Create</span>
          </button>
        </div>
      </form>
    </section>
  );
}
