/* eslint-disable @next/next/no-img-element */
"use client";

import { Dialog, DialogContent, DialogHeader } from "@/components/Dialog";
import EyeIcon from "@/components/icons/EyeIcon";
import Loading from "@/components/Loading/Loading";
import User from "@/components/models/UserModel";
import { customFetch } from "@/components/providers/customFetch";
import { FirebaseStorage } from "@/components/providers/FirebaseStorage";
import { createRandomString } from "@/components/providers/randomString";
import { countryOptions } from "@/components/ui/CountryInput";
import { credentialsOptions } from "@/components/ui/CredentialsInput";
import { experienceOptions } from "@/components/ui/ExperienceInput";
import { industryOptions } from "@/components/ui/IndustryInput";
import { medicalspecialtiesOptions } from "@/components/ui/MedicalSpecialtyInput";
import { OrganizationInput } from "@/components/ui/OrganizationInput";
import { yearsOfPracticeOptions } from "@/components/ui/YearsOfPractice";
import { useSession } from "next-auth/react";
import { ChangeEventHandler, FormEvent, useEffect, useRef, useState } from "react";
import { set } from "zod";

function CountedField({
  id,
  title,
  max = 50,
  onChange,
  value,
}: {
  id: string;
  title: string;
  max: number;
  onChange: (e: any) => void;
  value: string;
}) {
  const [count, setCount] = useState(0);
  return (
    <label className="flex flex-col gap-1.5" htmlFor="title">
      <span className="text-sm/6">{title}</span>
      <div className="flex h-12 w-1/3 items-center gap-2 rounded-lg border border-gray-100 px-4.5 has-[:focus]:border-abyss sm:w-full">
        <input
          id={id}
          type="text"
          maxLength={max}
          defaultValue={""}
          onChange={(e) => {
            onChange(e);
            setCount(e.target.value.length);
          }}
          placeholder="Your tittle, profession or small biography"
          className="grow text-base/6 focus:outline-none"
          value={value}
        />
        <span className="text-base/6 text-gray-700">
          {count}/{max}
        </span>
      </div>
    </label>
  );
}

function PasswordField({
  id,
  name,
  title,
  placeholder,
  onChange
}: {
  id: string;
  title: string;
  name: string;
  placeholder: string;
  onChange: ChangeEventHandler<HTMLInputElement>
}) {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <label className="flex flex-col gap-1.5" htmlFor={id}>
      <span className="text-sm/6">{title}</span>
      <div className="flex h-12 items-center gap-2 rounded-lg border border-gray-100 ps-4.5 has-[:focus]:border-abyss">
        <input
          id={id}
          name={name}
          onInput={onChange}
          type={showPassword ? "text" : "password"}
          placeholder={placeholder}
          className="grow text-base/6 focus:outline-none"
        />
        <button
          className="flex aspect-square h-full items-center justify-center"
          type="button"
          onClick={() => setShowPassword((show) => !show)}
        >
          <EyeIcon className="h-6 w-6 fill-[#4E5566]" closed={showPassword} />
        </button>
      </div>
    </label>
  );
}

export default function ProfilePage() {
  // Get the session
  const session = useSession();

  // Input
  const inputRef = useRef<HTMLInputElement>(null);

  // Public Details
  const [firstName, setFirstName] = useState<null | string>(null);
  const [lastName, setLastName] = useState<null | string>(null);
  const [username, setUsername] = useState<null | string>(null);
  const [phoneNumber, setPhoneNumber] = useState<null | string>(null);
  const [title, setTitle] = useState<null | string | undefined>(null);
  const [photo, setPhoto] = useState<null | File>(null);
  const [profilePic, setProfilePic] = useState<null | string>(null);
  const [npi, setNPI] = useState<null | string>(null);
  const [graduationyear, setGraduationYear] = useState<null | string>(null);
  const [credentials, setCredentials] = useState<null | string>(null);
  const [practicesetting, setPracticeSetting] = useState<null | string>(null);
  const [ypractice, setYpractice] = useState<null | string>(null);
  const [experience, setExperience] = useState<null | string>(null);
  const [organization, setOrganization] = useState<null | string>(null);
  const [medicalspecialties, setMedicalSpecialties] = useState<null | string>(
    null
  );
  const [career, setCareer] = useState<null | string>(null);
  const [state, setState] = useState<null | string>(null);
  const [country, setCountry] = useState<null | string>(null);
  const [city, setCity] = useState<null | string>(null);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState<{ password?: string, confirmPassword?: string }>({
    password: undefined,
    confirmPassword: undefined
  });
  const [showPasswordsMatch, setShowPasswordsMatch] = useState(false);

  const [dialog, setDialog] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleChangePasswordFormSubmit = async () => {
    if (formData.password !== formData.confirmPassword) {
      setDialog({ type: "error", message: "Passwords do not match" });
      return
    }

    const userId = session.data?.user.uid
    const newPassword = formData.password

    const passChange = await customFetch("/user/changepassword", {
      uid: userId,
      password: newPassword
    })

    console.log(passChange)

    if (passChange.status == true) {
      setDialog({ type: "success", message: "Password changed successfully!" });
    }

  }


  const handleChangePasswordForm = (e) => {
    setShowPasswordsMatch(false)
    setFormData((data: { confirmPassword?: string, password?: string }) => ({ ...data, [e.target.name]: e.target.value }));

  }

  useEffect(() => {
    const setProfileData = async () => {
      try {
        if (session.data != null) {
          const userId = session.data?.user.id as string;
          const email = session.data?.user.email as string;

          let user = new User({ uid: userId, email: email });

          user = await user.getInstance();

          console.log(user);

          setFirstName(user.name.first);
          setLastName(user.name.last);
          setUsername(user.username);
          setPhoneNumber(user.phoneNumber);
          setTitle(user.title);
          if (user.profile) {
            setProfilePic(user.profile);
          }
          setNPI(user.npi);
          setGraduationYear(user.graduationyear);
          setCredentials(user.credentials);
          setPracticeSetting(user.practicesetting);
          setMedicalSpecialties(user.medicalspecialties);
          setCareer(user.career);
          setState(user.state);
          setCountry(user.country);
          setCity(user.city);
          setYpractice(user.ypractice);
          setExperience(user.experience);
          setOrganization(user.organization);
        }
      } catch (error) {
        throw error;
      } finally {
        setLoading(false);
      }
    };

    setProfileData();
  }, [session.status]);

  const handleFileInput = (files: FileList | null) => {
    if (files instanceof FileList && files[0] != null) {
      setPhoto(files[0]);
    }
  };


  const handleFormSubmit = async (e: any) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      // Set the default profile pic to the current one
      let imageUrl = profilePic;

      if (photo != null) {
        // Upload the news thumbnail
        const storageRef =
          "users/profiles/" +
          createRandomString(12) +
          "." +
          photo.type.split("/")[1];
        await FirebaseStorage.upload(photo, storageRef);
        imageUrl = await FirebaseStorage.getImageUrl(storageRef);

        // Update the session with the new profile
        session.update({ user: { image: imageUrl } });
      }

      const userId = session.data!.user.id as string;
      let user = new User({ uid: userId, email: null });
      user = await user.getInstance();

      user.username = username;
      user.name.first = firstName;
      user.name.last = lastName;
      user.phoneNumber = phoneNumber;
      user.title = title;
      user.profile = imageUrl;
      user.career = career;
      user.country = country;
      user.city = city;
      user.state = state;
      user.npi = npi;
      user.graduationyear = graduationyear;
      user.credentials = credentials;
      user.practicesetting = practicesetting;
      user.medicalspecialties = medicalspecialties;
      user.experience = experience;
      user.organization = organization;
      user.ypractice = ypractice;

      await user.mergeWithDB();

      session.update({ user: { image: user.profile } });
      setDialog({ type: "success", message: "Profile Updated!" });
      setIsLoading(false);
    } catch (error) {
      setDialog({
        type: "error",
        message: "An error occurred while updating Profile.",
      });
      setIsLoading(false);
    }
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="h-full flex-wrap gap-6 overflow-hidden p-10 sm:flex sm:flex-col">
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
      {/* Account settings */}
      <section className="flex flex-col gap-6 w-full rounded-lg bg-white px-5 py-6 sm:px-10">
        <section className="flex flex-wrap gap-10 sm:flex-nowrap">
          {/* Settings */}
          <div className="flex grow flex-col gap-6">
            <h2 className="font-alexandria text-2xl font-semibold">
              Account Settings
            </h2>
            <div className="flex flex-col gap-4.5">
              {/* Full name */}
              <label className="flex flex-col gap-1.5" htmlFor="full-name">
                <span className="text-sm/6">Full name</span>
                <div className="flex flex-wrap gap-8" id="full-name">
                  <div className="gap-2 rounded-lg border border-gray-100 px-4.5 has-[:focus]:border-abyss sm:flex sm:h-12 sm:grow sm:items-center">
                    <input
                      id="first-name"
                      type="text"
                      placeholder="First name"
                      className="grow text-base/6 focus:outline-none"
                      onChange={(e) => setFirstName(e.target.value)}
                      value={firstName as any}
                    />
                  </div>
                  <div className="hidden h-12 items-center gap-2 rounded-lg border border-gray-100 px-4.5 has-[:focus]:border-abyss sm:flex sm:grow">
                    <input
                      id="last-name"
                      type="text"
                      placeholder="Last name"
                      className="grow text-base/6 focus:outline-none"
                      onChange={(e) => setLastName(e.target.value)}
                      value={lastName as any}
                    />
                  </div>
                </div>
              </label>

              {/* Username */}
              <label
                className="flex flex-col flex-wrap gap-1.5"
                htmlFor="username"
              >
                <span className="text-sm/6">Username</span>
                <div className="flex h-12 w-1/3 items-center gap-2 rounded-lg border border-gray-100 px-4.5 has-[:focus]:border-abyss sm:w-full">
                  <input
                    id="username"
                    type="text"
                    placeholder="Enter your username"
                    className="grow text-base/6 focus:outline-none"
                    onChange={(e) => setUsername(e.target.value)}
                    value={username as any}
                  />
                </div>
              </label>
              {/* Phone number */}
              <label className="flex flex-col gap-1.5" htmlFor="phone-number">
                <span className="text-sm/6">Phone Number</span>
                <div className="flex h-12 w-1/3 items-center gap-2 rounded-lg border border-gray-100 px-4.5 has-[:focus]:border-abyss sm:w-full">
                  <input
                    id="phone-number"
                    type="text"
                    placeholder="Your phone number"
                    className="text-base/6 focus:outline-none sm:grow"
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    value={phoneNumber as any}
                  />
                </div>
              </label>

              {/* Experience */}
              <div className="flex w-full flex-col gap-1.5">
                <label htmlFor="experience" className="text-sm/6">
                  How long have you been in this health proffession?
                </label>
                <div className="flex w-1/3 items-center gap-2 rounded-lg border border-gray-100 px-4.5 has-[:focus]:border-abyss sm:w-full">
                  <select
                    className="h-12 grow text-base/6 focus:outline-none"
                    id="experience"
                    name="experience"
                    onChange={(e) => setExperience(e.target.value)}
                    value={experience as any}
                  >
                    {experience ?? (
                      <option disabled selected value={undefined}>
                        {" "}
                        -- select an option --{" "}
                      </option>
                    )}
                    {experienceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Organization */}
              <OrganizationInput organization={organization} setOrganization={setOrganization} />

              {/* Title */}
              <CountedField
                id="title"
                title="Title"
                max={50}
                onChange={(e) => {
                  setTitle(e.target.value);
                }}
                value={title as string}
              />
              <label className="flex flex-col gap-1.5" htmlFor="phone-number">
                <span className="text-sm/6">NPI (National Provider Identifier)</span>
                <div className="flex h-12 w-1/3 items-center gap-2 rounded-lg border border-gray-100 px-4.5 has-[:focus]:border-abyss sm:w-full">
                  <input
                    className="grow text-base/6 focus:outline-none"
                    type="text"
                    id="npi"
                    name="npi"
                    placeholder="4568795421"
                    onChange={(e) => setNPI(e.target.value)}
                    value={npi}
                  />
                </div>
              </label>

              <div className="flex flex-col gap-4 md:flex-row">
                <div className="flex w-[624px] flex-col gap-1.5">
                  <label htmlFor="graduationyear" className="text-sm/6">
                    Graduation Year
                  </label>
                  <div className="flex w-1/3 items-center gap-2 rounded-lg border border-gray-100 px-4.5 has-[:focus]:border-abyss sm:w-full">
                    <input
                      type="text"
                      className="h-12 grow text-base/6 focus:outline-none"
                      id="graduationyear"
                      name="graduationyear"
                      placeholder="1995"
                      onChange={(e) => setGraduationYear(e.target.value)}
                      value={graduationyear}
                    />
                  </div>
                </div>
                <div className="flex w-[624px] flex-col gap-1.5">
                  <label htmlFor="credentials" className="text-sm/6">
                    Credentials
                  </label>
                  <div className="flex w-1/3 items-center gap-2 rounded-lg border border-gray-100 px-4.5 has-[:focus]:border-abyss sm:w-full">
                    <select
                      className="h-12 grow text-base/6 focus:outline-none"
                      id="credentials"
                      name="credentials"
                      onChange={(e) => setCredentials(e.target.value)}
                      value={credentials}
                    >
                      {credentials ?? (
                        <option disabled selected value={undefined}>
                          {" "}
                          -- select an option --{" "}
                        </option>
                      )}
                      {credentialsOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>


              <div className="flex flex-col gap-4 md:flex-row">
                <div className="flex w-[624px] flex-col gap-1.5">
                  <label htmlFor="practicesetting" className="text-sm/6">
                    Practice Setting
                  </label>
                  <div className="flex w-1/3 items-center gap-2 rounded-lg border border-gray-100 px-4.5 has-[:focus]:border-abyss sm:w-full">
                    <select
                      className="h-12 grow text-base/6 focus:outline-none"
                      id="practicesetting"
                      name="practicesetting"
                      onChange={(e) => setPracticeSetting(e.target.value)}
                      value={practicesetting}
                    >
                      {practicesetting ?? (
                        <option disabled selected value={undefined}>
                          {" "}
                          -- select an option --{" "}
                        </option>
                      )}
                      {[
                        "Academic Full-Time",
                        "Community Mental Health Care",
                        "Federal or Government Agency (e.g. VA, NIH)",
                        "Long term care facility",
                        "Manager Care facility",
                        "Private Practice or Office Based",
                        "None applicable",
                        "Other",
                      ].map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="flex w-[624px] flex-col gap-1.5">
                  <label htmlFor="medicalspecialties" className="text-sm/6">
                    Medical Specialty
                  </label>
                  <div className="flex w-1/3 items-center gap-2 rounded-lg border border-gray-100 px-4.5 has-[:focus]:border-abyss sm:w-full">
                    <select
                      className="h-12 grow text-base/6 focus:outline-none"
                      id="medicalspecialties"
                      name="medicalspecialties"
                      onChange={(e) => setMedicalSpecialties(e.target.value)}
                      value={medicalspecialties}
                    >
                      {medicalspecialties ?? (
                        <option disabled selected value={undefined}>
                          {" "}
                          -- select an option --{" "}
                        </option>
                      )}
                      {medicalspecialtiesOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-4 md:flex-row">
                <div className="flex w-[624px] flex-col gap-1.5">
                  <label htmlFor="career" className="text-sm/6">
                    Career
                  </label>
                  <div className="flex w-1/3 items-center gap-2 rounded-lg border border-gray-100 px-4.5 has-[:focus]:border-abyss sm:w-full">
                    <select
                      className="h-12 grow text-base/6 focus:outline-none"
                      id="career"
                      name="career"
                      onChange={(e) => setCareer(e.target.value)}
                      value={career}
                    >
                      {career ?? (
                        <option disabled selected value={undefined}>
                          {" "}
                          -- select an option --{" "}
                        </option>
                      )}
                      {industryOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="flex w-[624px] flex-col gap-1.5">
                  <label htmlFor="state" className="text-sm/6">
                    State
                  </label>
                  <div className="flex w-1/3 items-center gap-2 rounded-lg border border-gray-100 px-4.5 has-[:focus]:border-abyss sm:w-full">
                    <input
                      type="text"
                      className="h-12 grow text-base/6 focus:outline-none"
                      id="state"
                      name="state"
                      placeholder="New York"
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                    />
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-4 md:flex-row">
                {/* Country */}
                <div className="flex w-[624px] flex-col gap-1.5">
                  <label htmlFor="country" className="text-sm/6">
                    County
                  </label>
                  <div className="flex w-1/3 items-center gap-2 rounded-lg border border-gray-100 px-4.5 has-[:focus]:border-abyss sm:w-full">
                    <select
                      className="h-12 grow text-base/6 focus:outline-none"
                      id="country"
                      name="country"
                      onChange={(e) => setCountry(e.target.value)}
                      value={country}
                    >
                      {country ?? (
                        <option disabled selected value={undefined}>
                          {" "}
                          -- select an option --{" "}
                        </option>
                      )}
                      {countryOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>


                <div className="flex w-[624px] flex-col gap-1.5">
                  <label htmlFor="city" className="text-sm/6">
                    City
                  </label>
                  <div className="flex w-1/3 items-center gap-2 rounded-lg border border-gray-100 px-4.5 has-[:focus]:border-abyss sm:w-full">
                    <input
                      type="text"
                      className="h-12 grow text-base/6 focus:outline-none"
                      id="city"
                      name="city"
                      placeholder="New york"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                    />
                  </div>
                </div>
              </div>
              <div className="flex w-[624px] flex-col gap-1.5">
                <label htmlFor="credentials" className="text-sm/6">
                  Years In Practice
                </label>
                <div className="flex w-1/3 items-center gap-2 rounded-lg border border-gray-100 px-4.5 has-[:focus]:border-abyss sm:w-full">
                  <select
                    className="h-12 grow text-base/6 focus:outline-none"
                    id="ypractice"
                    name="ypractice"
                    onChange={(e) => setYpractice(e.target.value)}
                    value={ypractice}
                  >
                    {credentials ?? (
                      <option disabled selected value={undefined}>
                        {" "}
                        -- select an option --{" "}
                      </option>
                    )}
                    {yearsOfPracticeOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>
          {/* Avatar */}
          <div className="flex h-fit flex-col gap-6 bg-gray-100 p-8">
            <div className="group relative min-h-16 w-50 min-w-16">
              <img
                src={photo ? URL.createObjectURL(photo) : profilePic}
                alt="Profile Avatar"
              />
              <div className="bg-coral" />
              <button
                onClick={() => {
                  if (inputRef.current != null) {
                    console.log(inputRef.current);
                    inputRef.current.click();
                  }
                }}
                className="invisible absolute bottom-0 flex h-12 w-full items-center justify-center gap-2 bg-black/50 p-3 group-hover:visible"
              >
                <input
                  type="file"
                  ref={inputRef}
                  className="hidden"
                  onChange={(e) => {
                    handleFileInput(e.target.files);
                  }}
                />
                <svg
                  fill="none"
                  viewBox="0 0 24 24"
                  className="h-6 w-6 stroke-white"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M8.0625 7.68647L12 3.75L15.9375 7.68647"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M12 14.2499V3.75269"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M20.25 14.25V19.5C20.25 19.6989 20.171 19.8897 20.0303 20.0303C19.8897 20.171 19.6989 20.25 19.5 20.25H4.5C4.30109 20.25 4.11032 20.171 3.96967 20.0303C3.82902 19.8897 3.75 19.6989 3.75 19.5V14.25"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="text-sm/5 font-medium text-white">
                  Upload Photo
                </span>
              </button>
            </div>
            <p className="max-w-50 text-wrap text-center text-xs">
              Image size should be under 1MB and image ration needs to be 1:1
            </p>
          </div>
        </section>

        {/* Submit Button */}
        <button
          onClick={handleFormSubmit}
          className={`w-fit rounded-md bg-abyss px-10 py-2.5 font-bold text-white drop-shadow-mild ${isLoading ? "flex justify-center bg-gray-400" : ""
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
              Saving...
            </>
          ) : (
            "Save Changes"
          )}
        </button>
      </section>

      {/* Change VR/PC Applications password */}
      <section className="flex mt-10 sm:mt-0 w-full flex-col gap-6 rounded-lg bg-white px-8 py-4">
        <h2 className="font-alexandria text-2xl font-semibold">
          Change VR/PC Applications Password
        </h2>
        <div className="flex flex-col gap-4">
          <PasswordField
            id="password"
            title="New Password"
            placeholder="New Password"
            onChange={handleChangePasswordForm}
            name="password"
          />
          <PasswordField
            id="confirmPassword"
            name="confirmPassword"
            title="Confirm Password"
            placeholder="Confirm new Password"
            onChange={handleChangePasswordForm}
          />
        </div>
        {showPasswordsMatch ? <p className="text-sm text-red-500">Passwords do not match</p> : <></>}
        <button onClick={handleChangePasswordFormSubmit} className="h-12 w-fit rounded-lg bg-abyss px-6 font-semibold text-white">
          Save Changes
        </button>
      </section>
    </div>
  );
}
