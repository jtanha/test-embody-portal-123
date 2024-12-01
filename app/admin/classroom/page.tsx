"use client";

import { customFetch } from "@/components/providers/customFetch";
import { useEffect, useState } from "react";

function Classroom() {
  const [userData, setUserData] = useState(null);
  const [inputEmail, setInputEmail] = useState("");
  const [addedEmails, setAddedEmails] = useState([]);
  const [isVisibale, setIsVisibale] = useState(false);
  const [programs, setPrograms] = useState([]);
  // const [emails, setEmails] = useState([]);

  useEffect(() => {
    const fetchProgramName = async () => {
      const programsResponse = await customFetch("/programs/all");
      setPrograms(programsResponse.programs);

      const activitiesRes = await customFetch("/evaluation/activity");
      console.log(activitiesRes);
    };
    fetchProgramName();
  }, []);

  // useEffect(() => {
  //   const fetchUser = async () => {
  //     const user = await User.query();
  //     setUserData(user);
  //     console.log("Fetched User:", user);
  //   };
  //   fetchUser();
  // }, []);

  // I used where but it didnt work
  // useEffect(() => {
  //   const fetchUserByEmail = async () => {
  //     const querySnapshot = await User.query()
  //       .where("email", "==", inputEmail)
  //       .get();
  //     console.log("Fetched User email:", querySnapshot);
  //   };
  //   console.log(inputEmail);
  //   fetchUserByEmail();
  // }, [inputEmail]);

  const inputEmailHandler = (e) => {
    setInputEmail(e.target.value);
  };

  const addEmailBtnHandler = (e) => {
    e.preventDefault();
    if (inputEmail.trim()) {
      setAddedEmails((prevEmail) => [...prevEmail, inputEmail]);
      setInputEmail("");
      setIsVisibale(true);
    }
  };

  return (
    <div className="px-8">
      <h2 className="mb-10 mt-12 text-2xl font-semibold text-midnight md:mt-19 md:text-3xl lg:text-5xl">
        Schedule Classroom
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
            />
          </div>

          <div className="mb-8 flex flex-col">
            <label htmlFor="program" className="mb-1 text-sm text-midnight">
              Program <span className="text-red-500">*</span>
            </label>
            <div className="w-full rounded-md border border-neutral-200 pr-2">
              <select
                id="program"
                name="program"
                className="w-full rounded-md p-2 text-midnight placeholder-neutral-200 focus:outline-none"
                required
              >
                <option value="">Select Program</option>
                {programs.map((item: any, index: number) => (
                  <option key={index} value={item.program_info.programName}>
                    {item.program_info.programName}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mb-8 flex flex-col">
            <label htmlFor="activity" className="mb-1 text-sm text-midnight">
              Activity <span className="text-red-500">*</span>
            </label>
            <div className="w-full rounded-md border border-neutral-200 pr-2">
              <select
                id="activity"
                name="activity"
                className="text-midnights w-full rounded-md p-2 placeholder-neutral-200 focus:outline-none"
                required
              >
                <option value="">Select Activity</option>
                <option value="Activity 1">Activity 1</option>
                <option value="Activity 2">Activity 2</option>
                <option value="Activity 3">Activity 3</option>
              </select>
            </div>
          </div>

          <div className="mb-8 flex flex-col">
            <label htmlFor="language" className="mb-1 text-sm text-midnight">
              Language <span className="text-red-500">*</span>
            </label>
            <div className="w-full rounded-md border border-neutral-200 pr-2">
              <select
                id="language"
                name="language"
                className="w-full rounded-md p-2 text-midnight placeholder-neutral-200 focus:outline-none"
                required
              >
                <option value="Language 1">English</option>
              </select>
            </div>
          </div>

          <div className="mb-8 flex flex-col">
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
                onChange={inputEmailHandler}
                className="w-full rounded-md border border-neutral-200 p-2 text-midnight placeholder-neutral-400 focus:outline-none"
                required
              />
              <button
                className="rounded-md bg-abyss px-4 py-2 text-white"
                onClick={addEmailBtnHandler}
              >
                Add
              </button>
            </div>
            {isVisibale &&
              addedEmails.map((item, index) => (
                <div key={index} className="mt-3 flex justify-between">
                  <p>{item}</p>
                  <span
                    onClick={() => {
                      setAddedEmails((prev) =>
                        prev.filter((_, i) => i !== index)
                      );
                    }}
                    className="w-[62.64px] cursor-pointer rounded-md bg-red-500 py-1 text-center text-white"
                  >
                    X
                  </span>
                </div>
              ))}
          </div>
          <div className="flex justify-end">
            <button
              type="submit"
              className="rounded-md bg-gradient-to-b from-sea to-abyss px-14 py-2 text-white md:px-20"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Classroom;
