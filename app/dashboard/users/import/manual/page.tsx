import Field from "@/components/form/Field";
import SelectField from "@/components/form/SelectField";
import User, { Roles } from "@/components/models/UserModel";
import { customFetch } from "@/components/providers/customFetch";
import { SignupFormSchema } from "@/lib/definitions";
import axios from "axios";
import { redirect } from "next/navigation";
import { useState } from "react";

export default function SignupPage() {



  const [npiLength, setNpiLength] = useState(0);
  const [gyearLength, setGyearLength] = useState(0);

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


  const signup = async (formData: FormData) => {
    "use server";
    try {
      // Validate form fields
      const validatedFields = SignupFormSchema.safeParse({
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
        experience: formData.get("experience"),
        organization: formData.get("organization"),
        ypractice: formData.get("ypractice"),
        phoneNumber: formData.get("phoneNumber"),
        title: formData.get("title"),
      });

      if (validatedFields.success) {
        const userCred = await axios.post(
          "https://createuser-sibk5zhata-uc.a.run.app",
          {
            email: validatedFields.data.email,
            password: validatedFields.data.password,
          }
        );

        if (userCred.data.userRecord == undefined) {
          throw new Error("User creation failed");
        }

        const userCredData: { uid: string; email: string } =
          userCred.data.userRecord;

        // Create an instance of the user
        const user = new User({
          uid: userCredData.uid,
          email: userCredData.email,
        });

        // Set the data
        user.name.first = validatedFields.data.firstName;
        user.name.last = validatedFields.data.lastName;
        user.username = validatedFields.data.username;
        user.role = Roles.user;

        // Create the data in The embody Portal
        const portalResponse = await customFetch("/user", {
          firstName: user.name.first,
          lastName: user.name.last,
          email: user.email,
          role: user.role,
          password: validatedFields.data.password,
        });

        user.cmeId = portalResponse.uid;
        user.career = validatedFields.data.career;
        user.city = validatedFields.data.city;
        user.country = validatedFields.data.country;
        user.credentials = validatedFields.data.credentials;
        user.experience = validatedFields.data.experience;
        user.graduationyear = validatedFields.data.graduationyear;
        user.medicalspecialties = validatedFields.data.medicalspecialties;
        user.npi = validatedFields.data.npi;
        user.organization = validatedFields.data.organization;
        user.practicesetting = validatedFields.data.practicesetting;
        user.state = validatedFields.data.state;
        user.ypractice = validatedFields.data.ypractice;
        user.phoneNumber = validatedFields.data.phoneNumber;
        user.title = validatedFields.data.title;

        await user.create();
      }
    } catch (error) {
      console.log(error);
    }

    redirect("/dashboard/users");
  };

  return (
    <section className="rounded-lg bg-white p-4">
      <form action={signup} className="flex flex-col gap-4">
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
          <h1 className="py-10 text-center text-xl font-bold sm:text-5xl">
            CME User Information
          </h1>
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
            {/* <p
                    className={`text-xs font-bold text-red-600 ${npiShow ? "inline-block" : "hidden"}`}
                  >
                    npi length should be 10
                  </p> */}
            <Field
              type="text"
              id="experience"
              name="experience"
              title="HOW LONG HAVE YOU BEEN IN THIS HEALTH PROFESSION?"
              placeholder="HEALTH PROFESSION YEAR/MONTH"
              maxLength={2}
              minLength={1}
            />
            <Field
              type="text"
              id="organization"
              name="organization"
              title="Organization / Affiliation "
              placeholder="Organization / Affiliation"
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
                id="ypractice"
                name="ypractice"
                title="Years in Practice "
                placeholder="Years in Practice"
                options={["0 - 1", "2 - 5", "6 - 10", "11 - 20", "20+"]}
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
