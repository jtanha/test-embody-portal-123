"use client";
import { useState } from "react";
import ArrowIcon from "@/components/icons/ArrowIcon";

export default function SignInForm({ handleSign }) {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);

    const formData = new FormData(event.target);

    try {
      await handleSign(formData); // ارسال فرم به صورت async
    } finally {
      setLoading(false); // غیر فعال کردن لودینگ بعد از اتمام
    }
  };

<form action={handleSign} className="flex flex-col gap-6">
            {session?.user?.role}
            <div className="flex flex-col gap-4">
              
            </div>
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <Checkbox id="termsOfService" name="termsOfService">
                Remember me
              </Checkbox>
              {/* <LoadingButton /> */}
              <button
                type="submit"
                className="flex h-12 items-center justify-center gap-3 self-end whitespace-nowrap rounded-2xl bg-coral px-6 font-semibold text-white drop-shadow-mild"
              >
                {loading && (
                  <div className="loader mr-2 h-4 w-4 animate-spin rounded-full border-t-2 border-white"></div>
                )}
                <span className="hidden sm:block">Sign In</span>
                <ArrowIcon className="h-6 w-6" />
              </button>
            </div>
          </form>

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="flex flex-col gap-4">
        {/* Email */}
              <Field
                id="email"
                name="email"
                type="text"
                title="Email address"
                autoComplete="email"
                placeholder="Email address"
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
              </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="flex h-12 items-center justify-center gap-3 self-end whitespace-nowrap rounded-2xl bg-coral px-6 font-semibold text-white drop-shadow-mild"
      >
        {loading ? (
          <div className="loader mr-2 h-4 w-4 animate-spin rounded-full border-t-2 border-white"></div>
        ) : (
          <>
            <span className="hidden sm:block">Sign In</span>
            <ArrowIcon className="h-6 w-6" />
          </>
        )}
      </button>
    </form>
  );
}
