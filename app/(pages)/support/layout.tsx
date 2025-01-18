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
import { submitTicket } from "@/components/models/TicketModel";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";

// Define the AuthLayout component
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = useSession();

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [title, setTitle] = useState<string | null>(null);
  const [description, setDescription] = useState<string | null>(null);
  const [isCreated, setIsCreated] = useState(false);

  useEffect(() => {
    setIsLoggedIn(session.status === "authenticated");
  }, [session]);

  // Handle ticket submission
  const handleSubmitTicket = async () => {
    if (title && description) {
      const userId = session.data!.user.id as string;
      await submitTicket(userId, title, description);
      setIsCreated(true);
    }
  };

  return (
    <main className="flex flex-col items-center gap-14 pb-28 pt-18 xl:px-40">
      {/* Success Dialog */}
      <Dialog open={isCreated}>
        <DialogContent className="min-w-[850px] gap-9 bg-fog">
          <DialogHeader className="h-fit justify-center gap-4 border-b-4 pb-2">
            <h1 className="text-center text-xl font-semibold">
              Your Ticket Sent!
            </h1>
          </DialogHeader>
          <button
            onClick={() => setIsCreated(false)}
            className="m-auto w-1/3 rounded-md bg-blue-800 py-3 text-white"
          >
            OK
          </button>
        </DialogContent>
      </Dialog>
      {/* Heading Section */}
      <section className="flex w-fit flex-col items-center gap-5">
        <Header />
        <SearchSection />
        <Suggestions />
      </section>

      {children}

      {/* Ticket Section */}
      <TicketSection
        isLoggedIn={isLoggedIn}
        setTitle={setTitle}
        setDescription={setDescription}
        handleSubmitTicket={handleSubmitTicket}
      />
    </main>
  );
}

// Header Component
const Header = () => (
  <div className="flex flex-col items-center gap-2.5">
    <h1 className="text-center font-alexandria text-4xl/[3.25rem] font-bold">
      Support Center
    </h1>
    <p className="max-w-[770px] px-4 text-center text-base/7">
      Explore our detailed FAQs, step-by-step tutorials, and a range of self-help resources designed to assist you and provide the answers you need. We’re here to support you every step of the way.
    </p>
  </div>
);

// Search Section Component
const SearchSection = () => (
  <div className="flex w-full px-4 md:w-[653px]">
    <div className="flex w-full items-center gap-5 rounded-s-full bg-white pe-2 ps-6 md:rounded-s-2xl md:py-4.5">
      <SearchIcon className="h-6 w-6" />
      <input
        type="text"
        className="w-full text-lg/6 font-semibold focus:outline-none placeholder:text-sm"
        placeholder="Search FAQs, support topics, or troubleshooting guides..."
      />
    </div>
    <button className="h-full w-fit rounded-e-full bg-abyss px-7 py-2.5 text-lg font-semibold text-fog md:rounded-e-2xl">
      Search
    </button>
  </div>
);

// Suggestions Section Component
const Suggestions = () => (
  <div className="flex h-fit w-fit gap-3.5 px-4">
    <span className="text-sm font-semibold text-abyss md:text-base">
      Suggestions:
    </span>
    <ul className="flex gap-3.5">
      <li>
        <span className="text-sm font-semibold underline md:text-base">
          How to Join Live Session?
        </span>
      </li>
      <li>
        <span className="text-sm font-semibold underline md:text-base">
          Why is my website slow?
        </span>
      </li>
    </ul>
  </div>
);

// Ticket Section Component
const TicketSection = ({
  isLoggedIn,
  setTitle,
  setDescription,
  handleSubmitTicket,
}: {
  isLoggedIn: boolean;
  setTitle: (title: string) => void;
  setDescription: (description: string) => void;
  handleSubmitTicket: () => void;
}) => (
  <section className="flex w-full flex-col items-center gap-12">
    <div className="flex flex-col items-center gap-2.5">
      <h2 className="px-4 text-center font-alexandria text-[1.625rem]/[2.75rem] font-semibold">
        Still have questions? Were here to help!
      </h2>
      <p className="max-w-[555px] px-4 text-center text-lg/8 font-medium">
        Chat with our support team by clicking the chat button on the right. We
        are here to assist you!
      </p>
    </div>

    {/* Dialog for ticket submission */}
    <Dialog>
      <DialogTrigger className="flex h-fit w-fit gap-4 rounded-lg bg-abyss py-4 pl-6 pr-7 md:rounded-2xl md:px-12 md:py-6">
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
        <span className="text-base font-bold text-white">Send a ticket</span>
      </DialogTrigger>

      {/* Conditional content based on login status */}
      {isLoggedIn ? (
        <DialogContent className="min-w-[850px] gap-9 bg-fog">
          <DialogHeader className="h-fit justify-start gap-4 border-b-4 pb-2">
            <DialogTitle className="text-start">Ask Your Question</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-6">
            <TicketInput
              label="Question Title"
              onChange={(e) => setTitle(e.target.value)}
            />
            <TicketInput
              label="Question Description"
              isTextArea
              onChange={(e) => setDescription(e.target.value)}
            />
            <DialogClose className="font-font-medium self-end rounded-full bg-abyss px-10 py-2.5 text-sm/6 text-fog shadow-lg">
              <button onClick={handleSubmitTicket}>Ask Question</button>
            </DialogClose>
          </div>
        </DialogContent>
      ) : (
        <DialogContent className="min-w-[850px] gap-9 bg-fog">
          <DialogHeader className="h-fit justify-start gap-4 border-b-4 pb-2">
            <DialogTitle className="text-start">
              To send a ticket to Support, you need to log in first...
            </DialogTitle>
          </DialogHeader>
        </DialogContent>
      )}
    </Dialog>
  </section>
);

// Ticket Input Component
const TicketInput = ({
  label,
  isTextArea = false,
  onChange,
}: {
  label: string;
  isTextArea?: boolean;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
}) => (
  <label className="flex flex-col gap-4">
    <span className="text-xl/6 font-semibold">{label}</span>
    {isTextArea ? (
      <textarea
        aria-multiline={true}
        className="min-h-80 rounded-2xl border border-sky bg-white p-6"
        onChange={onChange}
      />
    ) : (
      <input
        type="text"
        className="rounded-2xl border border-sky px-5 py-2.5 text-sm/4"
        onChange={onChange}
      />
    )}
  </label>
);
