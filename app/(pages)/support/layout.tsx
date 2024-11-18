"use client";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/Dialog";
import SearchIcon from "@/components/icons/SearchIcon";
import { getOpenTickets, submitTicket } from "@/components/models/TicketModel";
import User from "@/components/models/UserModel";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = useSession();

  const [isLoggedIn, setLoggedIn] = useState(false);
  const [title, setTitle] = useState(null);
  const [description, setDescription] = useState(null);
  const [users, setUsers] = useState<User[] | undefined>(undefined);

  useEffect(() => {
    if (session.status == "authenticated") {
      setLoggedIn(true);
    } else {
      setLoggedIn(false);
    }
  }, [session]);

  const sentTicket = async () => {
    const userId = session.data!.user.id as string;
    
    if (title !== null && description !== null) {
      ("use server");
      await submitTicket(userId, title, description);
    }
  };
  return (
    <main className="flex flex-col items-center gap-14 pb-28 pt-18 xl:px-40">
      {/* Heading */}
      <section className="flex w-fit flex-col items-center gap-5">
        {/* Header */}
        <div className="flex flex-col items-center gap-2.5">
          <h1 className="text-center font-alexandria text-4xl/[3.25rem] font-bold">
            Support Center
          </h1>
          <p className="max-w-[555px] text-center text-base/7">
            Browse through our frequently asked questions, tutorials, and other
            self-help resources to find the answers you need.
          </p>
        </div>
        {/* Search */}
        <div className="flex w-[653px]">
          <div className="flex w-full gap-5 rounded-s-2xl bg-white py-4.5 pe-2 ps-6">
            <SearchIcon className="h-6 w-6" />
            <input
              type="text"
              className="w-full text-lg/6 font-semibold focus:outline-none"
              placeholder="Search"
            />
          </div>
          <button className="h-full w-fit rounded-e-2xl bg-abyss px-7 py-2.5 text-lg font-semibold text-fog">
            Search
          </button>
        </div>
        <div className="flex h-fit w-fit gap-3.5">
          <span className="text-base font-semibold text-abyss">
            Suggestions:
          </span>
          <ul className="flex gap-3.5">
            <li>
              <span className="text-base font-semibold underline">
                How to Join Live Session?
              </span>
            </li>
            <li>
              <span className="text-base font-semibold underline">
                Why my website is slow?
              </span>
            </li>
          </ul>
        </div>
      </section>

      {children}

      {/* Ticket */}
      <section className="flex w-full flex-col items-center gap-12">
        {/* Header */}
        <div className="flex flex-col items-center gap-2.5">
          <h2 className="text-center font-alexandria text-[1.625rem]/[2.75rem] font-semibold">
            Still have questions? We&#39;re here to help!
          </h2>
          <p className="max-w-[555px] text-center text-lg/8 font-medium">
            Chat with our support team by clicking the chat button in the right.
            We&#39;re here to assist you!
          </p>
        </div>
        {/* Send ticket */}
        <Dialog>
          <DialogTrigger className="flex h-fit w-fit gap-4 rounded-2xl bg-abyss px-12 py-6">
            <svg
              fill="none"
              viewBox="0 0 24 24"
              className="h-6 w-6 stroke-white"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4.9997 12.001L4.3957 6.56397C4.2227 5.00797 5.8247 3.86497 7.23969 4.53597L19.1837 10.194C20.7087 10.916 20.7087 13.086 19.1837 13.808L7.23969 19.467C5.8247 20.137 4.2227 18.995 4.3957 17.439L4.9997 12.001ZM4.9997 12.001H11.9997"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-base font-bold text-white">
              Send a ticket
            </span>
          </DialogTrigger>

          {isLoggedIn ? (
            <DialogContent className="min-w-[850px] gap-9 bg-fog">
              <DialogHeader className="h-fit justify-start gap-4 border-b-4 pb-2">
                <DialogTitle className="text-start">
                  Ask Your Question
                </DialogTitle>
              </DialogHeader>
              <div className="flex flex-col gap-6">
                <label className="flex flex-col gap-4">
                  <span className="text-xl/6 font-semibold">
                    Question Title
                  </span>
                  <input
                    type="text"
                    id="token-title"
                    className="rounded-2xl border border-sky px-5 py-2.5 text-sm/4 disabled:bg-white"
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </label>
                <label className="flex flex-col gap-4">
                  <span className="text-xl/6 font-semibold">
                    Question Description
                  </span>
                  <textarea
                    id="token-response"
                    aria-multiline={true}
                    className="min-h-80 rounded-2xl border border-sky bg-white p-6"
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </label>
                <DialogClose className="font-font-medium self-end rounded-full bg-abyss px-10 py-2.5 text-sm/6 text-fog shadow-lg">
                  <button onClick={sentTicket}>Ask Question</button>
                </DialogClose>
              </div>
            </DialogContent>
          ) : (
            <DialogContent className="min-w-[850px] gap-9 bg-fog">
              <DialogHeader className="h-fit justify-start gap-4 border-b-4 pb-2">
                <DialogTitle className="text-start">
                  For Send ticket to Support you should login first...
                </DialogTitle>
              </DialogHeader>
            </DialogContent>
          )}
        </Dialog>
      </section>
    </main>
  );
}
