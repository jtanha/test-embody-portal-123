/* eslint-disable @next/next/no-img-element */
"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/Dialog";
import EyeIcon from "@/components/icons/EyeIcon";
import Loading from "@/components/Loading/Loading";
import User from "@/components/models/UserModel";
import { customFetch } from "@/components/providers/customFetch";
import { FirebaseStorage } from "@/components/providers/FirebaseStorage";
import { createRandomString } from "@/components/providers/randomString";
import { useSession } from "next-auth/react";
import { ChangeEventHandler, useEffect, useRef, useState } from "react";

import DynamicFieldsRenderer from "@/components/auth/DynamicFieldsRenderer";
import { useOrgSchema } from "@/components/auth/useOrgSchema";
import QRCodeAuth from "@/components/QRCodeAuth/QRCodeAuth";

/** -------------------- Helpers -------------------- **/
/** ورودی‌های داینامیک رو بر اساس اسکیمای سازمان به نوع‌های قابل ذخیره تبدیل می‌کنه */
function sanitizeOrgFields(
  raw: Record<string, any>,
  schema: { name: string; type: string; multiple?: boolean }[]
) {
  const out: Record<string, any> = {};
  for (const f of schema || []) {
    let v = raw?.[f.name];

    // اگر اشتباها event پاس داده شده باشه، value رو استخراج کن
    if (v && typeof v === "object" && ("nativeEvent" in v || "target" in v)) {
      v = (v as any).target?.value ?? null;
    }

    // skip مقادیر خالی
    if (v == null || v === "") continue;

    switch (f.type) {
      case "number":
        if (!Number.isNaN(Number(v))) out[f.name] = Number(v);
        break;
      case "boolean":
      case "checkbox":
        out[f.name] = !!v;
        break;
      case "multiselect":
        if (Array.isArray(v)) out[f.name] = v.map(String);
        else if (typeof v === "string") out[f.name] = [v];
        break;
      case "file":
        // فایل را مستقیم در Firestore ذخیره نکن. اینجا فقط نادیده می‌گیریم یا می‌تونی URL آپلودشده را ست کنی.
        break;
      default:
        out[f.name] = String(v);
    }
  }
  return out;
}

/** -------------------- UI Subcomponents -------------------- **/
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
  const [count, setCount] = useState(value?.length ?? 0);
  useEffect(() => setCount(value?.length ?? 0), [value]);
  return (
    <label className="flex flex-col gap-1.5" htmlFor={id}>
      <span className="text-sm/6">{title}</span>
      <div className="flex h-12 w-1/3 items-center gap-2 rounded-lg border border-gray-100 px-4.5 has-[:focus]:border-abyss sm:w-full">
        <input
          id={id}
          type="text"
          maxLength={max}
          onChange={(e) => {
            onChange(e);
            setCount(e.target.value.length);
          }}
          placeholder="Your title, profession or small biography"
          className="grow text-base/6 focus:outline-none"
          value={value ?? ""}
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
  onChange,
}: {
  id: string;
  title: string;
  name: string;
  placeholder: string;
  onChange: ChangeEventHandler<HTMLInputElement>;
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

/** -------------------- Page -------------------- **/
export default function ProfilePage() {
  const session = useSession();
  const inputRef = useRef<HTMLInputElement>(null);

  // ثابت‌ها
  const [firstName, setFirstName] = useState<string>("");
  const [lastName, setLastName] = useState<string>("");
  const [username, setUsername] = useState<string>("");
  const [phoneNumber, setPhoneNumber] = useState<string>("");
  const [title, setTitle] = useState<string>("");
  const [photo, setPhoto] = useState<File | null>(null);
  const [profilePic, setProfilePic] = useState<string | null>(null);
  const [country, setCountry] = useState<string>("");
  const [city, setCity] = useState<string>("");

  // داینامیک‌ها (orgFields) — کنترل‌شده
  const { fields: orgFieldsSchema, loading: orgLoading } = useOrgSchema();
  const [orgValues, setOrgValues] = useState<Record<string, any>>({});
  const onOrgChange = (name: string, value: any) =>
    setOrgValues((s) => ({ ...s, [name]: value }));

  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState<{ password?: string; confirmPassword?: string }>({
    password: undefined,
    confirmPassword: undefined,
  });
  const [showPasswordsMatch, setShowPasswordsMatch] = useState(false);

  const [dialog, setDialog] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // لود کاربر
  useEffect(() => {
    const setProfileData = async () => {
      try {
        if (session.data) {
          const userId = session.data.user.id as string;
          const email = session.data.user.email as string;

          let user = new User({ uid: userId, email });
          user = await user.getInstance();

          setFirstName(user.name.first ?? "");
          setLastName(user.name.last ?? "");
          setUsername(user.username ?? "");
          setPhoneNumber(user.phoneNumber ?? "");
          setTitle(user.title ?? "");
          if (user.profile) setProfilePic(user.profile);
          setCountry(user.country ?? "");
          setCity(user.city ?? "");

          // فیلدهای داینامیک
          setOrgValues(user.orgFields ?? {});
        }
      } catch (error) {
        console.error(error);
        setDialog({ type: "error", message: "Failed to load profile data." });
      } finally {
        setLoading(false);
      }
    };

    setProfileData();
  }, [session.status]);

  const handleFileInput = (files: FileList | null) => {
    if (files && files[0]) setPhoto(files[0]);
  };

  const handleFormSubmit = async (e: any) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      // آپلود عکس (اختیاری)
      let imageUrl = profilePic;
      if (photo) {
        const storageRef =
          "users/profiles/" +
          createRandomString(12) +
          "." +
          photo.type.split("/")[1];
        await FirebaseStorage.upload(photo, storageRef);
        imageUrl = await FirebaseStorage.getImageUrl(storageRef);
        session.update({ user: { image: imageUrl } });
      }

      const userId = session.data!.user.id as string;
      let user = new User({ uid: userId, email: null });
      user = await user.getInstance();

      // ثابت‌ها
      user.username = username;
      user.name.first = firstName;
      user.name.last = lastName;
      user.phoneNumber = phoneNumber;
      user.title = title;
      user.profile = imageUrl ?? null;
      user.country = country;
      user.city = city;

      // داینامیک‌ها: قبل از ذخیره sanitize
      const cleaned = sanitizeOrgFields(orgValues, orgFieldsSchema || []);
      user.orgFields = cleaned;

      await user.mergeWithDB();

      session.update({ user: { image: user.profile } });
      setDialog({ type: "success", message: "Profile Updated!" });
    } catch (error) {
      console.error(error);
      setDialog({
        type: "error",
        message: "An error occurred while updating Profile.",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleChangePasswordForm = (e: any) => {
    setShowPasswordsMatch(false);
    setFormData((data) => ({ ...data, [e.target.name]: e.target.value }));
  };

  const handleChangePasswordFormSubmit = async () => {
    if (formData.password !== formData.confirmPassword) {
      setShowPasswordsMatch(true);
      setDialog({ type: "error", message: "Passwords do not match" });
      return;
    }
    const userId = session.data?.user.uid;
    const newPassword = formData.password;
    try {
      const passChange = await customFetch("/user/changepassword", {
        uid: userId,
        password: newPassword,
      });
      if (passChange.status === true) {
        setDialog({ type: "success", message: "Password changed successfully!" });
      } else {
        setDialog({ type: "error", message: "Failed to change password." });
      }
    } catch (e) {
      setDialog({ type: "error", message: "Failed to change password." });
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="h-full flex-wrap gap-6 overflow-hidden p-10 sm:flex sm:flex-col">
      {/* Dialog */}
      {dialog && (
        <Dialog open>
          <DialogContent className="min-w-[850px] gap-9 bg-fog">
            <DialogHeader className="h-fit justify-center gap-4 border-b-4 pb-2">
              <DialogTitle className="text-center text-xl font-semibold">
                {dialog.message}
              </DialogTitle>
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
      <section className="flex w-full flex-col gap-6 rounded-lg bg-white px-5 py-6 sm:px-10">
        <section className="flex flex-wrap gap-10 sm:flex-nowrap">
          {/* Settings (ثابت‌ها + داینامیک‌ها) - 2/3 width */}
          <div className="flex flex-col gap-6 w-2/3 max-sm:w-full">
            <h2 className="font-alexandria text-2xl font-semibold">Account Settings</h2>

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
                      value={firstName}
                    />
                  </div>
                  <div className="hidden h-12 items-center gap-2 rounded-lg border border-gray-100 px-4.5 has-[:focus]:border-abyss sm:flex sm:grow">
                    <input
                      id="last-name"
                      type="text"
                      placeholder="Last name"
                      className="grow text-base/6 focus:outline-none"
                      onChange={(e) => setLastName(e.target.value)}
                      value={lastName}
                    />
                  </div>
                </div>
              </label>

              {/* Username */}
              <label className="flex flex-col flex-wrap gap-1.5" htmlFor="username">
                <span className="text-sm/6">Username</span>
                <div className="flex h-12 w-1/3 items-center gap-2 rounded-lg border border-gray-100 px-4.5 has-[:focus]:border-abyss sm:w-full">
                  <input
                    id="username"
                    type="text"
                    placeholder="Enter your username"
                    className="grow text-base/6 focus:outline-none"
                    onChange={(e) => setUsername(e.target.value)}
                    value={username}
                  />
                </div>
              </label>

              {/* Phone */}
              <label className="flex flex-col gap-1.5" htmlFor="phone-number">
                <span className="text-sm/6">Phone Number</span>
                <div className="flex h-12 w-1/3 items-center gap-2 rounded-lg border border-gray-100 px-4.5 has-[:focus]:border-abyss sm:w-full">
                  <input
                    id="phone-number"
                    type="text"
                    placeholder="Your phone number"
                    className="text-base/6 focus:outline-none sm:grow"
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    value={phoneNumber}
                  />
                </div>
              </label>

              {/* Title */}
              <CountedField
                id="title"
                title="Title"
                max={50}
                onChange={(e) => setTitle(e.target.value)}
                value={title}
              />

              {/* Country & City */}
              <div className="flex flex-col gap-4 md:flex-row">
                <div className="flex w-[624px] flex-col gap-1.5">
                  <label htmlFor="country" className="text-sm/6">
                    Country
                  </label>
                  <div className="flex w-1/3 items-center gap-2 rounded-lg border border-gray-100 px-4.5 has-[:focus]:border-abyss sm:w-full">
                    <input
                      id="country"
                      name="country"
                      className="h-12 grow text-base/6 focus:outline-none"
                      placeholder="United States"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                    />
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
                      placeholder="New York"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* ================== داینامیک‌ها از اسکیمای سازمان ================== */}
              <h1 className="py-10 text-start font-bold sm:text-2xl">
                CME Information
              </h1>

              {orgLoading ? (
                <div className="text-sm opacity-70">Loading organization fields…</div>
              ) : (
                orgFieldsSchema?.length > 0 && (
                  <DynamicFieldsRenderer
                    fields={orgFieldsSchema}
                    values={orgValues}
                    onChange={onOrgChange}
                  />
                )
              )}
              {/* =============================================================== */}
            </div>
          </div>

          {/* Avatar & QR Code - 1/3 width - مربعی */}
          <div className="flex h-fit flex-col gap-6 w-1/3 max-sm:w-full aspect-square items-center justify-center">
            {/* Avatar Section */}
            <div className="flex flex-col gap-6 bg-gray-100 w-full p-6">
              <div className="group relative min-h-[300px] w-full min-w-16">
                <img src={photo ? URL.createObjectURL(photo) : (profilePic ?? "")} alt="Profile Avatar" />
                <div className="bg-coral" />
                <button
                  onClick={() => inputRef.current?.click()}
                  className="invisible absolute bottom-0 flex h-12 w-full items-center justify-center gap-2 bg-black/50 p-3 group-hover:visible"
                >
                  <input
                    type="file"
                    ref={inputRef}
                    className="hidden"
                    onChange={(e) => handleFileInput(e.target.files)}
                  />
                  <svg fill="none" viewBox="0 0 24 24" className="h-6 w-6 stroke-white" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8.0625 7.68647L12 3.75L15.9375 7.68647" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M12 14.2499V3.75269" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M20.25 14.25V19.5C20.25 19.6989 20.171 19.8897 20.0303 20.0303C19.8897 20.171 19.6989 20.25 19.5 20.25H4.5C4.30109 20.25 4.11032 20.171 3.96967 20.0303C3.82902 19.8897 3.75 19.6989 3.75 19.5V14.25" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="text-sm/5 font-medium text-white">Upload Photo</span>
                </button>
              </div>
              <p className="max-w-40 text-wrap text-center text-xs">
                Image size should be under 1MB and image ratio needs to be 1:1
              </p>
            </div>

            {/* QR Code Section */}
            {session.data?.user?.id && (
              <QRCodeAuth userId={session.data.user.uid as string} />
            )}
          </div>
        </section>

        {/* Save */}
        <button
          onClick={handleFormSubmit}
          className={`w-fit rounded-md bg-abyss px-10 py-2.5 font-bold text-white drop-shadow-mild ${isSaving ? "flex justify-center bg-gray-400" : ""}`}
        >
          {isSaving ? (
            <>
              <svg
                className="mr-3 h-5 w-5 animate-spin text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938ل3-2.647z"></path>
              </svg>
              Saving...
            </>
          ) : (
            "Save Changes"
          )}
        </button>
      </section>

      {/* Change VR/PC Applications password */}
      <section className="mt-10 flex w-full flex-col gap-6 rounded-lg bg-white px-8 py-4 sm:mt-0">
        <h2 className="font-alexandria text-2xl font-semibold">Change VR/PC Applications Password</h2>
        <div className="flex flex-col gap-4">
          <PasswordField id="password" title="New Password" placeholder="New Password" onChange={handleChangePasswordForm} name="password" />
          <PasswordField id="confirmPassword" name="confirmPassword" title="Confirm Password" placeholder="Confirm new Password" onChange={handleChangePasswordForm} />
        </div>
        {showPasswordsMatch ? <p className="text-sm text-red-500">Passwords do not match</p> : null}
        <button onClick={handleChangePasswordFormSubmit} className="h-12 w-fit rounded-lg bg-abyss px-6 font-semibold text-white">
          Save Changes
        </button>
      </section>
    </div>
  );
}
