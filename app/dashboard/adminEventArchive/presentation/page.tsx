"use client";

import { Dialog, DialogContent, DialogHeader } from "@/components/Dialog";
import Loading from "@/components/Loading/Loading";
import User, { Roles } from "@/components/models/UserModel";
import { customFetch } from "@/components/providers/customFetch";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import moment from "moment-timezone"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import Link from "next/link";
import { Verify } from "iconsax-react";

export default function Page() {
  const [userData, setUserData] = useState<User[]>(null);
  const [inputEmail, setInputEmail] = useState("");
  const [isVisibale, setIsVisibale] = useState(false);
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isLoading, setIsloading] = useState(false);
  const [isCreated, setIsCreated] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [datetime1, setDatetime1] = useState("");
  const [datetime2, setDatetime2] = useState("");
  const [findEmails, setFindEmails] = useState(false);
  const [selectedHostId, setSelectedHostId] = useState<string | undefined>()

  const session = useSession()

  // Email hints start --------------------------------------------------------------
  const [showhint, setShowHint] = useState<boolean>(false);
  const [searchedUser, setSearchedUser] = useState<User | null>(null);
  const [addedUsers, setAddedUsers] = useState<User[]>([]);

  useEffect(() => {
    if (inputEmail.length >= 3) {
      for (const user of userData) {

        if (user.toString().includes(inputEmail)) {

          setShowHint(true);
          setSearchedUser(user);
          break;
        } else {
          setShowHint(false);
          setSearchedUser(null);
        }

        if (user.email === inputEmail) {
          setShowHint(false);
        }
      }
    } else {

      setShowHint(false);
      setSearchedUser(null);
    }
  }, [inputEmail])


  useEffect(() => {
    const fetchUser = async () => {
      const user = await User.query();
      setUserData(user.values().toArray());

      setLoading(false);
    };
    fetchUser();
  }, []);

  const inputEmailHandler = (e) => {
    setInputEmail(e.target.value);
  };

  const addEmailBtnHandler = (e) => {
    e.preventDefault()

    if (searchedUser != null) {
      for (const u of addedUsers) {
        if (u.email == searchedUser.email) {
          return
        }
      }

      setAddedUsers((prevUsers) => [...prevUsers, searchedUser]);
      console.log(addedUsers);
      setIsVisibale(true)
      setInputEmail("");
    }
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    setIsloading(true);
    setFindEmails(true);

    if (
      title == "" ||
      description == "" ||
      datetime1 == "" ||
      datetime2 == ""
    ) {
      setIsError(true);
    } else {

      // Pre proccess the users
      let att: { id: string, email: string }[] = [];
      for (const u of addedUsers) {
        att.push({ id: u.uid, email: u.email });
      }

      // Process Time
      const startTime = moment(datetime1, "YYYY-MM-DDTHH:mm").utc().format("YYYY-MM-DDTHH:mm");
      const endTime = moment(datetime2, "YYYY-MM-DDTHH:mm").utc().format("YYYY-MM-DDTHH:mm");

      let data = {
        title: title,
        description: description,
        startDateTime: startTime,
        endDateTime: endTime,
        attendees: att,
        hostId: session.data.user.uid
      };


      if (selectedHostId != undefined) {
        data.hostId = selectedHostId
      }

      const res = await customFetch("/event/schedule-presentation", data)

      setIsCreated(true);
      setIsloading(false);
      setFindEmails(false);

    }
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="px-8 w-full">
      {/* Error Dialog */}
      <Dialog open={isError}>
        <DialogContent className="min-w-[850px] gap-9 bg-fog">
          <DialogHeader className="h-fit justify-center gap-4 border-b-4 pb-2">
            <h1 className="text-center text-xl font-semibold">
              Please Complete Data to schedule a presentation meeting
            </h1>
          </DialogHeader>
          <button
            onClick={() => setIsError(false)}
            className="m-auto w-1/3 rounded-md bg-blue-800 py-3 text-white"
          >
            Close
          </button>
        </DialogContent>
      </Dialog>
      {/* Success Dialog */}
      <Dialog open={isCreated}>
        <DialogContent className="min-w-[850px] gap-9 bg-fog">
          <DialogHeader className="h-fit justify-center gap-4 border-b-4 pb-2">
            <h1 className="text-center text-xl font-semibold">
              Your Presentation meeting is scheduled!
            </h1>
          </DialogHeader>
          <Link
            href={"/dashboard/adminEventArchive"}
            className="m-auto flex w-1/3 cursor-pointer justify-center gap-x-2 rounded-md bg-[#01C07D] py-3 text-white"
          >
            Ok <Verify size={20} />
          </Link>
        </DialogContent>
      </Dialog>

      <h2 className="mb-10 mt-12 text-2xl font-semibold text-midnight md:mt-19 md:text-3xl lg:text-5xl">
        Schedule Presentation
      </h2>
      <div className="rounded-lg bg-white">
        <form className="px-4 py-5">
          <div className="mb-8 flex flex-col">
            <label htmlFor="title" className="mb-1 text-sm text-midnight">
              Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="title"
              name="title"
              placeholder="Title"
              className="rounded-md border border-neutral-200 p-2 text-midnight placeholder-neutral-400 focus:outline-none"
              required
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="mb-8 flex flex-col">
            <label htmlFor="description" className="mb-1 text-sm text-midnight">
              Description <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="description"
              name="description"
              placeholder="Description"
              className="rounded-md border border-neutral-200 p-2 text-midnight placeholder-neutral-400 focus:outline-none"
              required
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="mb-8 flex flex-col">
            <label
              htmlFor="startDateAndTime"
              className="mb-1 text-sm text-midnight"
            >
              Start Date/ Time <span className="text-red-500">*</span>
            </label>
            <input
              type="datetime-local"
              id="date1"
              name="startDateAndTime"
              placeholder="11/28/2024"
              className="rounded-md border border-neutral-200 p-2 text-midnight placeholder-neutral-200 focus:outline-none"
              required
              onChange={(e) => setDatetime1(e.target.value)}
            />
          </div>

          <div className="mb-8 flex flex-col">
            <label htmlFor="time" className="mb-1 text-sm text-midnight">
              End Date/ Time <span className="text-red-500">*</span>
            </label>
            <input
              type="datetime-local"
              id="date2"
              name="time"
              placeholder="10:00 AM"
              className="rounded-md border border-neutral-200 p-2 text-midnight placeholder-neutral-200 focus:outline-none"
              required
              onChange={(e) => setDatetime2(e.target.value)}
            />
          </div>

          <div className="mb-8 flex flex-col relative">
            <label htmlFor="attendees" className="mb-1 text-sm text-midnight">
              Attendees <span className="text-red-500">*</span>
            </label>
            <div className="flex w-full items-center gap-4">
              <input
                type="email"
                id="attendees"
                name="attendees"
                placeholder="Email"
                value={inputEmail}
                onInput={inputEmailHandler}
                autoComplete="off"
                autoCorrect="off"
                className="w-full rounded-md border border-neutral-200 p-2 text-midnight placeholder-neutral-400 focus:outline-none"
                required
              />

              {showhint ?
                <div className={"absolute z-50 drop-shadow-lg px-4 py-2 rounded top-18 bg-white cursor-pointer"}
                  onClick={() => {
                    if (searchedUser != null) {
                      setInputEmail(searchedUser.email)
                      setShowHint(false);
                    }
                  }}>
                  <span>{searchedUser != null ? searchedUser.email : ""}</span>
                </div>
                : <></>
              }

              <button
                className="rounded-md bg-abyss px-4 py-2 text-white"
                onClick={addEmailBtnHandler}
              >
                Add
              </button>
            </div>
            <ToggleGroup type="single" className="w-full flex flex-col space-y-1">
              {isVisibale &&
                addedUsers.map((item, index) => (
                  <div key={index} className="mt-3 w-full flex justify-between">
                    <p>{item.email}</p>
                    <div className="flex space-x-4">
                      {
                        session.data.user.role == Roles.admin ?
                          <ToggleGroupItem className="data-[state=on]:bg-sea data-[state=on]:text-white" onClick={() => setSelectedHostId(item.cmeId)} value={item.cmeId}>Host</ToggleGroupItem>
                          :
                          <></>
                      }
                      <span
                        onClick={() => {
                          setAddedUsers((prev) =>
                            prev.filter((_, i) => i !== index)
                          );
                        }}
                        className="w-[62.64px] cursor-pointer rounded-md bg-red-500 py-1 text-center text-white"
                      >
                        X
                      </span>
                    </div>
                  </div>
                ))}
            </ToggleGroup>
          </div>

          <div className="flex justify-end">
            <button
              onClick={submitHandler}
              className="flex rounded-md bg-gradient-to-b from-sea to-abyss px-14 py-2 text-white md:px-20"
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
                  saving...
                </>
              ) : (
                "Save"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

