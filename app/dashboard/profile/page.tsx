/* eslint-disable @next/next/no-img-element */
"use client";

import Field from "@/components/form/Field";
import SelectField from "@/components/form/SelectField";
import EyeIcon from "@/components/icons/EyeIcon";
import User from "@/components/models/UserModel";
import { FirebaseStorage } from "@/components/providers/FirebaseStorage";
import { createRandomString } from "@/components/providers/randomString";
import { auth } from "@/firebase";
import { useSession } from "next-auth/react";
import Image from "next/image";
import { useContext, useEffect, useRef, useState } from "react";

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
  onChange: (e: any) => void,
  value: string,
}) {
  const [count, setCount] = useState(0);
  return (
    <label className="flex flex-col gap-1.5" htmlFor="title">
      <span className="text-sm/6">{title}</span>
      <div className="flex w-1/3 sm:w-full h-12 items-center gap-2 rounded-lg border border-gray-100 px-4.5 has-[:focus]:border-abyss">
        <input
          id={id}
          type="text"
          maxLength={max}
          defaultValue={""}
          onChange={(e) => {
            onChange(e);
            setCount(e.target.value.length)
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
  title,
  placeholder,
}: {
  id: string;
  title: string;
  placeholder: string;
}) {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <label className="flex flex-col gap-1.5" htmlFor={id}>
      <span className="text-sm/6">{title}</span>
      <div className="flex h-12 items-center gap-2 rounded-lg border border-gray-100 ps-4.5 has-[:focus]:border-abyss">
        <input
          id={id}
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
  const session = useSession()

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
  const [medicalspecialties, setMedicalSpecialties] = useState<null | string>(null);
  const [career, setCareer] = useState<null | string>(null);
  const [state, setState] = useState<null | string>(null);
  const [country, setCountry] = useState<null | string>(null);
  const [city, setCity] = useState<null | string>(null);

  useEffect(() => {
    const setProfileData = async () => {
      try {
        if (session.data != null) {

          const userId = session.data?.user.id as string;
          const email = session.data?.user.email as string

          let user = new User({ uid: userId, email: email });

          user = await user.getInstance();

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
        }



      } catch (error) {
        throw error;
      }
    }

    setProfileData();
  }, [session.status])

  // Change Password
  const [currentPassword, setCurrentPassword] = useState<null | string>(null);
  const [newPassword, setNewPassword] = useState<null | string>(null);
  const [confirmNewPassword, setConfirmNewPassword] = useState<null | string>(null);


  const handleFileInput = (files: FileList | null) => {
    if (files instanceof FileList && files[0] != null) {
      setPhoto(files[0])
    }
  }

  const handleFormSubmit = async (e: any) => {
    e.preventDefault();


      // Set the default profile pic to the current one
      let imageUrl = profilePic

      if (photo != null) {
        // Upload the news thumbnail
        const storageRef = "users/profiles/" + createRandomString(12) + "." + photo.type.split("/")[1];
        await FirebaseStorage.upload(photo, storageRef);
        imageUrl = await FirebaseStorage.getImageUrl(storageRef)

        // Update the session with the new profile
        session.update({ user: { image: imageUrl } })
      }

    const userId = session.data!.user.uid as string;
    let user = new User({ uid: userId, email: null });
    user = await user.getInstance();

    user.username = username;
    user.phoneNumber = phoneNumber;
    user.title = title;
    user.profile = imageUrl
    user.career = career;
    user.country = country;
    user.city = city;
    user.state = state;
    user.npi = npi;
    user.graduationyear = graduationyear;
    user.credentials = credentials;
    user.practicesetting = practicesetting;
    user.medicalspecialties = medicalspecialties;
    

    const savedUser = await user.mergeWithDB()

    session.update({ user: { image: user.profile } })
    console.log("ok");



  }



  return (
    <div className="sm:flex h-full flex-wrap sm:flex-col gap-6 p-10 overflow-hidden">
      {/* Account settings */}
      <section className="flex flex-col gap-6 rounded-lg bg-white sm:px-10 px-5 py-6">
        <section className="flex flex-wrap sm:flex-nowrap gap-10">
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
                  <div className="sm:flex sm:h-12 sm:grow sm:items-center gap-2 rounded-lg border border-gray-100 px-4.5 has-[:focus]:border-abyss">
                    <input
                      id="first-name"
                      type="text"
                      placeholder="First name"
                      className="grow text-base/6 focus:outline-none"
                      onChange={(e) => setFirstName(e.target.value)}
                      value={firstName as any}
                    />
                  </div>
                  <div className="sm:flex hidden h-12 sm:grow items-center gap-2 rounded-lg border border-gray-100 px-4.5 has-[:focus]:border-abyss">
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
              {/* last name Field */}
              <div className="flex w-5/12 sm:w-full h-12 sm:grow items-center gap-2 rounded-lg border border-gray-100 px-4.5 has-[:focus]:border-abyss">
                    <input
                      id="last-name"
                      type="text"
                      placeholder="Last name"
                      className="grow text-base/6 focus:outline-none"
                      onChange={(e) => setLastName(e.target.value)}
                      value={lastName as any}
                    />
                  </div>
              {/* Username */}
              <label className="flex flex-wrap flex-col gap-1.5" htmlFor="username">
                <span className="text-sm/6">Username</span>
                <div className="flex w-1/3 sm:w-full h-12 items-center gap-2 rounded-lg border border-gray-100 px-4.5 has-[:focus]:border-abyss">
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
                <div className="flex w-1/3 sm:w-full h-12 items-center gap-2 rounded-lg border border-gray-100 px-4.5 has-[:focus]:border-abyss">
                  <input
                    id="phone-number"
                    type="text"
                    placeholder="Your phone number"
                    className="sm:grow text-base/6 focus:outline-none"
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    value={phoneNumber as any}
                  />
                </div>
              </label>
              {/* Title */}
              <CountedField id="title" title="Title" max={50} onChange={(e) => { setTitle(e.target.value); }} value={(title as string)} />
              <label className="flex flex-col gap-1.5" htmlFor="phone-number">
                <span className="text-sm/6">NPI</span>
                <div className="flex w-1/3 sm:w-full h-12 items-center gap-2 rounded-lg border border-gray-100 px-4.5 has-[:focus]:border-abyss">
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
                <div className="flex flex-col gap-1.5 w-[624px]">

                  <label htmlFor="graduationyear" className="text-sm/6">Graduation Year</label>
                  <div className="flex w-1/3 sm:w-full items-center gap-2 rounded-lg border border-gray-100 px-4.5 has-[:focus]:border-abyss">
                    <input
                      type="text"
                      className="grow text-base/6 focus:outline-none h-12"
                      id="graduationyear"
                      name="graduationyear"
                      placeholder="1995"
                      onChange={(e) => setGraduationYear(e.target.value)}
                      value={graduationyear}
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5 w-[624px]">

                  <label htmlFor="credentials" className="text-sm/6">Credentials</label>
                  <div className="flex w-1/3 sm:w-full items-center gap-2 rounded-lg border border-gray-100 px-4.5 has-[:focus]:border-abyss">
                    <select
                      className="grow text-base/6 focus:outline-none h-12"
                      id="credentials"
                      name="credentials"
                      onChange={(e) => setCredentials(e.target.value)}
                      value={credentials}
                    >
                      {credentials ?? <option disabled selected value={undefined}> -- select an option -- </option>}
                      {["MD", "DO", "PA", "NP", "PharmD", "PhD", "RN", "None", "Other"].map((option) => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-4 md:flex-row">
                <div className="flex flex-col gap-1.5 w-[624px]">
                  <label htmlFor="practicesetting" className="text-sm/6">Practice Setting</label>
                  <div className="flex w-1/3 sm:w-full items-center gap-2 rounded-lg border border-gray-100 px-4.5 has-[:focus]:border-abyss">
                    <select
                      className="grow text-base/6 focus:outline-none h-12"
                      id="practicesetting"
                      name="practicesetting"
                      onChange={(e) => setPracticeSetting(e.target.value)}
                      value={practicesetting}
                    >
                      {
                        practicesetting ?? <option disabled selected value={undefined}> -- select an option -- </option>
                      }
                      {["Academic Full-Time",
                        "Community Mental Health Care",
                        "Federal or Government Agency (e.g. VA, NIH)",
                        "Long term care facility",
                        "Manager Care facility",
                        "Private Practice or Office Based",
                        "Other"].map((option) => (
                          <option key={option} value={option}>{option}</option>
                        ))}
                    </select>
                  </div>
                </div>
                <div className="flex flex-col gap-1.5 w-[624px]">
                  <label htmlFor="medicalspecialties" className="text-sm/6">Medical Specialties</label>
                  <div className="flex w-1/3 sm:w-full items-center gap-2 rounded-lg border border-gray-100 px-4.5 has-[:focus]:border-abyss">
                    <select
                      className="grow text-base/6 focus:outline-none h-12"
                      id="medicalspecialties"
                      name="medicalspecialties"
                      onChange={(e) => setMedicalSpecialties(e.target.value)}
                      value={medicalspecialties}
                    >
                      {medicalspecialties ?? <option disabled selected value={undefined}> -- select an option -- </option>}
                      {
                        [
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
                        ].map((option) => (
                          <option key={option} value={option}>{option}</option>
                        ))}
                    </select>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-4 md:flex-row">
                <div className="flex flex-col gap-1.5 w-[624px]">
                  <label htmlFor="career" className="text-sm/6">Career</label>
                  <div className="flex w-1/3 sm:w-full items-center gap-2 rounded-lg border border-gray-100 px-4.5 has-[:focus]:border-abyss">
                    <select
                      className="grow text-base/6 focus:outline-none h-12"
                      id="career"
                      name="career"
                      onChange={(e) => setCareer(e.target.value)}
                      value={career}
                    >
                      {career ?? <option disabled selected value={undefined}> -- select an option -- </option>}
                      {[
                        "Social Worker",
                        "Journalist",
                        "Attorney",
                        "Student - Medical",
                        "Student - Other",
                        "Pharmaceutical/Industry",
                        "Practicing Clinician",
                        "Other Career"
                      ].map((option) => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="flex flex-col gap-1.5 w-[624px]">
                  <label htmlFor="state" className="text-sm/6">State</label>
                  <div className="flex w-1/3 sm:w-full items-center gap-2 rounded-lg border border-gray-100 px-4.5 has-[:focus]:border-abyss">
                    <input
                      type="text"
                      className="grow text-base/6 focus:outline-none h-12"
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
                <div className="flex flex-col gap-1.5 w-[624px]">
                  <label htmlFor="country" className="text-sm/6">Country</label>
                  <div className="flex w-1/3 sm:w-full items-center gap-2 rounded-lg border border-gray-100 px-4.5 has-[:focus]:border-abyss">
                    <input
                      type="text" 
                      className="grow text-base/6 focus:outline-none h-12"
                      id="country"
                      name="country"
                      placeholder="United States"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5 w-[624px]">
                  <label htmlFor="city" className="text-sm/6">City</label>
                  <div className="flex w-1/3 sm:w-full items-center gap-2 rounded-lg border border-gray-100 px-4.5 has-[:focus]:border-abyss">
                    <input
                      type="text"
                      className="grow text-base/6 focus:outline-none h-12"
                      id="city"
                      name="city"
                      placeholder="New york"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Avatar */}
          <div className="flex h-fit flex-col gap-6 bg-gray-100 p-8">
            <div className="group relative w-50 min-w-16 min-h-16">
              {profilePic && (<img src={profilePic} className="" alt={""} />)}
              <div className="bg-coral" />
              <button
                onClick={
                  () => {
                    if (inputRef.current != null) {
                      console.log(inputRef.current);
                      inputRef.current.click();
                    }
                  }
                }
                className="invisible absolute bottom-0 flex h-12 w-full items-center justify-center gap-2 bg-black/50 p-3 group-hover:visible">
                <input type="file" ref={inputRef} className="hidden" onChange={(e) => {
                  handleFileInput(e.target.files);
                }} />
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
          className={`rounded-md w-fit bg-abyss px-10 py-2.5 font-bold text-white drop-shadow-mild `}        >
        </button>
      </section>
      {/* Change password */}
      {/* <section className="flex mt-10 sm:mt-0 flex-col gap-6 rounded-lg bg-white px-8 py-4">
        <h2 className="font-alexandria text-2xl font-semibold">
          Change Password
        </h2>
        <div className="flex flex-col gap-4">
          <PasswordField
            id="password"
            title="Current Password"
            placeholder="Password"
          />
          <PasswordField
            id="new-password"
            title="New Password"
            placeholder="New Password"
          />
          <PasswordField
            id="confirm-password"
            title="Confirm Password"
            placeholder="Confirm new Password"
          />
        </div>
        <button className="h-12 w-fit rounded-lg bg-abyss px-6 font-semibold text-white">
          Save Changes
        </button>
      </section> */}
    </div>
  );
}
