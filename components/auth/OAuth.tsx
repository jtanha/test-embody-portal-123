"use client";

import { cn } from "@/lib/utils";
import React, { useContext } from "react";

import AppleIcon from "@/components/icons/AppleIcon";
import FacebookIcon from "@/components/icons/FacebookIcon";
import GoogleIcon from "@/components/icons/GoogleIcon";
import { AuthContext } from "../providers/AuthProvider";
import { useRouter } from "next/navigation";

type OAuthProps = React.HTMLAttributes<HTMLDivElement>;



export default function OAuth({ className }: OAuthProps) {
  
  const { signInWithGoogle, signInWithFacebook, signInWithApple } = useContext(AuthContext)!;
  const router = useRouter();


  const signupWithGoogle = async () => {
    const res = await signInWithGoogle()

    if (res) {
      router.push("/dashboard");
    }

    return;
  };

  const signupWithFacebook = async () => {
    const res = await signInWithFacebook()

    if (res) {
      router.push("/dashboard");
    }

    return;
  }

  const signupWithApple = async () => {
    const res = await signInWithApple()

    if (res) {
      router.push("/dashboard");
    }

    return;
  }

  const OAUTH_LINKS: {
    Icon: (props: any) => React.ReactElement;
    name: string;
    fun: () => void | Promise<void>;
  }[] = [
      { Icon: GoogleIcon, name: "Google", fun: signupWithGoogle },
      { Icon: FacebookIcon, name: "Facebook", fun: signupWithFacebook },
      { Icon: AppleIcon, name: "Apple", fun: signupWithApple },
    ];

  return (
    <div
      className={cn(
        "flex flex-col justify-evenly gap-6 md:flex-row",
        className
      )}
    >
      {OAUTH_LINKS.map(({ Icon, name, fun }, index) => (
        <button
          key={index}
          className="flex items-center border border-[#E9EAF0] bg-white"
          onClick={fun}
        >
          <div className="flex items-center justify-center border border-[#E9EAF0] p-3">
            <Icon className="h-5 w-5" />
          </div>
          <p className="w-full min-w-36 text-center text-sm/6">{name}</p>
        </button>
      ))}
    </div>
  );
}
