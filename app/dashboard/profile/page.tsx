/* eslint-disable @next/next/no-img-element */
"use client";

import EyeIcon from "@/components/icons/EyeIcon";
import User from "@/components/models/UserModel";
import { AuthContext } from "@/components/providers/AuthProvider";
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
      <div className="flex h-12 items-center gap-2 rounded-lg border border-gray-100 px-4.5 has-[:focus]:border-abyss">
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

  const authContext = useContext(AuthContext)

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

  useEffect(() => {
    const setProfileData = async () => {
      try {
        if (session != null) {
          console.log(session);
          
          const userId = session.data?.user.uid as string;
          const email = session.data?.user.email as string

          let user = new User({ uid: userId, email: email });
    
          user = await user.getInstance();
          
          setFirstName(user.name.first);
          setLastName(user.name.last);
          setUsername(user.username);
          setPhoneNumber(user.phoneNumber);
          setTitle(user.title);
          if (user.profile) {
            setProfilePic(await FirebaseStorage.getImageUrl(user.profile)); 
          }
        }

        
        
      } catch (error) {
        throw error;
      }
    }    
    
    setProfileData();
  }, [session, authContext])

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

    if (firstName == null || lastName == null || username == null || phoneNumber == null || title == null || photo == null || session == null) {
      return;
    }

    // Upload the news thumbnail
    const storageRef = "users/profiles/" + createRandomString(12) + "." + photo.type.split("/")[1];
    await FirebaseStorage.upload(photo, storageRef);
    const imageUrl = await FirebaseStorage.getImageUrl(storageRef)

    const userId = session.data!.user.uid as string;
    let user = new User({ uid: userId, email: null });
    user = await user.getInstance();

    user.username = username;
    user.phoneNumber = phoneNumber;
    user.title = title;
    user.profile = imageUrl

    const savedUser = await user.mergeWithDB()

    session.update({ user: {image: user.profile} })
    console.log("ok");
    


  }



  return (
    <div className="flex h-full flex-col gap-6 p-10">
      {/* Account settings */}
      <section className="flex flex-col gap-6 rounded-lg bg-white px-10 py-6">
        <section className="flex gap-10">
          {/* Settings */}
          <div className="flex grow flex-col gap-6">
            <h2 className="font-alexandria text-2xl font-semibold">
              Account Settings
            </h2>
            <div className="flex flex-col gap-4.5">
              {/* Full name */}
              <label className="flex flex-col gap-1.5" htmlFor="full-name">
                <span className="text-sm/6">Full name</span>
                <div className="flex gap-8" id="full-name">
                  <div className="flex h-12 grow items-center gap-2 rounded-lg border border-gray-100 px-4.5 has-[:focus]:border-abyss">
                    <input
                      id="first-name"
                      type="text"
                      placeholder="First name"
                      className="grow text-base/6 focus:outline-none"
                      onChange={(e) => setFirstName(e.target.value)}
                      value={firstName as any}
                    />
                  </div>
                  <div className="flex h-12 grow items-center gap-2 rounded-lg border border-gray-100 px-4.5 has-[:focus]:border-abyss">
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
              <label className="flex flex-col gap-1.5" htmlFor="username">
                <span className="text-sm/6">Username</span>
                <div className="flex h-12 items-center gap-2 rounded-lg border border-gray-100 px-4.5 has-[:focus]:border-abyss">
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
                <div className="flex h-12 items-center gap-2 rounded-lg border border-gray-100 px-4.5 has-[:focus]:border-abyss">
                  <input
                    id="phone-number"
                    type="text"
                    placeholder="Your phone number"
                    className="grow text-base/6 focus:outline-none"
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    value={phoneNumber as any}
                  />
                </div>
              </label>
              {/* Title */}
              <CountedField id="title" title="Title" max={50} onChange={(e) => { setTitle(e.target.value); } } value={(title as string)} />
            </div>
          </div>
          {/* Avatar */}
          <div className="flex h-fit flex-col gap-6 bg-gray-100 p-8">
            <div className="group relative w-50 min-w-16">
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

        <button onClick={handleFormSubmit} className="h-12 w-fit rounded-lg bg-abyss px-6 font-semibold text-white">
          Save Changes
        </button>
      </section>
      {/* Change password */}
      <section className="flex flex-col gap-6 rounded-lg bg-white px-8 py-4">
        <h2 className="font-alexandria text-2xl font-semibold">
          Change Password
        </h2>
        {/* Inputs */}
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
      </section>
    </div>
  );
}
