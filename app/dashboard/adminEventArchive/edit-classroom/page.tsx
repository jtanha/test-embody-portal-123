  "use client";

  import { Dialog, DialogContent, DialogHeader } from "@/components/Dialog";
  import { EventsModel } from "@/components/models/EventsModel";
  import {
    GetProgramsResponse,
    ProgramModel,
  } from "@/components/models/ProgramModel";
  import User, { Roles } from "@/components/models/UserModel";
  import { customFetch } from "@/components/providers/customFetch";
  import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
  import { DocumentData, DocumentReference, where } from "firebase/firestore";
  import { Add, CloseSquare, Verify } from "iconsax-react";
  import moment from "moment";
  import { useSession } from "next-auth/react";
  import Link from "next/link";
  import { useRouter, useSearchParams } from "next/navigation";
  import { Suspense, useEffect, useState } from "react";

  function Page() {
    return (
      <Suspense>
        <EditClassroomPage />
      </Suspense>
    );
  }

  const EditClassroomPage = () => {
    const eventId = useSearchParams().get("eid");

    const [userData, setUserData] = useState(null);
    const [inputEmail, setInputEmail] = useState("");
    const [isVisibale, setIsVisibale] = useState(false);
    const [isError, setIsError] = useState(false);
    const [askCreate, setAskCreate] = useState(false);
    const [isLoading, setIsloading] = useState(false);
    const [isCreated, setIsCreated] = useState(false);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [datetime1, setDatetime1] = useState("");
    const [datetime2, setDatetime2] = useState("");
    const [programs, setPrograms] = useState<GetProgramsResponse[]>([]);
    const [activities, setActivities] = useState<GetProgramsResponse[] | null>(
      null
    );
    const [programsEvent, setProgramsEvent] = useState("");
    const [language, setLanguage] = useState("");
    const [selectedHostId, setSelectedHostId] = useState<string | undefined>();
    const [activity, setActivity] = useState("Activity");
    const [type, setType] = useState("");

    const [findEmails, setFindEmails] = useState(false);

    const session = useSession();

    const router = useRouter();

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
    }, [inputEmail, userData]);

    useEffect(() => {
      const temp = programs.filter((program) => program.pid == programsEvent);
      setActivities(temp);
    }, [programsEvent]);

    useEffect(() => {
      const fetchProgramName = async () => {
        // Fetch Programs from database
        const programsResponse = await customFetch("/programs/all/v3");
        setPrograms(programsResponse.data.programs);

        // Fetch users from database
        const user = await User.query();
        setUserData(user.values().toArray());

        return true;
      };

      const fetchEvent = async () => {
        const eventResponse = await customFetch("/event", { eid: eventId });
        const event = eventResponse.data as EventsModel;

        const startTime = moment(
          new Date(event.startTime["_seconds"] * 1000)
        ).format("YYYY-MM-DDTHH:mm");
        const endTime = moment(new Date(event.endTime["_seconds"] * 1000)).format(
          "YYYY-MM-DDTHH:mm"
        );

        setTitle(event.title);
        setDescription(event.description);
        setDatetime1(startTime);
        setDatetime2(endTime);
        setProgramsEvent(event.activity);
        setActivity(event.activity);
        setType(event.type || "");

        //Set the program if exists
        if (event.programRef != undefined) {
          const programId = event.programRef["_path"].segments[1];
          setProgramsEvent(programId);
        }

        // Set the activity if exists
        if (event.activityRef != undefined) {
          const programId = event.activityRef["_path"].segments[1];
          setActivity(programId);
        }

        const users: User[] = [];
        const tt = new Map<string, DocumentReference<DocumentData, DocumentData>>(
          Object.entries(event.attendees)
        );

        for (const [email, r] of Object.entries(event.attendees)) {
          const usersQuery = await User.query(where("email", "==", email));
          const user = usersQuery.values().toArray()[0];
          users.push(user);
        }

        setAddedUsers(users);
        if (users.length > 0) {
          setIsVisibale(true);
        }

        return true;
      };

      const fetchPageData = async () => {
        await fetchProgramName();
        await fetchEvent();
      };

      fetchPageData();
    }, []);

    const inputEmailHandler = (e) => {
      setInputEmail(e.target.value);
    };

    const addEmailBtnHandler = (e) => {
      e.preventDefault();

      if (searchedUser != null) {
        for (const u of addedUsers) {
          if (u.email == searchedUser.email) {
            return;
          }
        }

        setAddedUsers((prevUsers) => [...prevUsers, searchedUser]);
        setIsVisibale(true);
        setInputEmail("");
      }
    };

    const submitHandler = async (e) => {
      e.preventDefault();
      setIsloading(true);
      setFindEmails(true);
      setAskCreate(false);

      if (
        title == "" ||
        description == "" ||
        datetime1 == "" ||
        datetime2 == "" ||
        programsEvent == "" ||
        activity == "" ||
        type == ""
      ) {
        setIsError(true);
      } else {
        // Process Attendees
        let att: { id: string; email: string }[] = [];
        for (const u of addedUsers) {
          att.push({ id: u.uid, email: u.email });
        }

        // Process Time
        const startTime = moment(datetime1, "YYYY-MM-DDTHH:mm")
          .utc()
          .format("YYYY-MM-DDTHH:mm");
        const endTime = moment(datetime2, "YYYY-MM-DDTHH:mm")
          .utc()
          .format("YYYY-MM-DDTHH:mm");

        let data = {
          eid: eventId,
          title: title,
          description: description,
          programId: programsEvent,
          activityId: activity,
          type: type,
          startDateTime: startTime,
          endDateTime: endTime,
          attendees: att,
          hostId: session?.data?.user?.uid,
        };

        if (selectedHostId != undefined) {
          data.hostId = selectedHostId;
        }

        const res = await customFetch("/event/edit-classroom-v2", data);
        console.log(res);

        setIsCreated(true);
        setIsloading(false);
        setFindEmails(false);

        router.push("/dashboard/adminEventArchive");
      }
    };

    // if (loading) {
    //   return <Loading />;
    // }

    return (
      <div className="w-full px-8">
        {/* Error Dialog */}
        <Dialog open={isError}>
          <DialogContent className="min-w-[850px] gap-9 bg-fog">
            <DialogHeader className="h-fit justify-center gap-4 border-b-4 pb-2">
              <h1 className="text-center text-xl font-semibold">
                Please Complete Data for schedule classroom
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

        {/* Ask To Create Event Dialog */}
        <Dialog open={askCreate}>
          <DialogContent className="-gap-y-3 grid w-full justify-items-center gap-9 border-0 bg-[#21527CCC]">
            <div className="m-auto flex h-32 w-32 items-center justify-center rounded-full bg-[#F1F9FA4D]">
              <Add size={42} />
            </div>
            <h1 className="text-center text-2xl text-white">Update Event ?</h1>
            <p className="text-center text-sm text-white">
              You are updating an event
              <span className="font-extrabold text-red-700">{title}</span> on{" "}
              <span className="font-extrabold text-red-700">
                {datetime1.split("T")[0]}
              </span>
              , at{" "}
              <span className="font-extrabold text-red-700">
                {datetime1.split("T")[1]}
              </span>{" "}
              with{" "}
              <span className="font-extrabold text-red-700">
                {addedUsers.length}
              </span>{" "}
              participants.
            </p>
            <button
              onClick={submitHandler}
              className="m-auto flex w-1/3 cursor-pointer justify-center gap-x-2 rounded-md bg-[#01C07D] py-3 text-white"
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
                <div className="flex cursor-pointer items-center justify-center gap-x-2">
                  Yes <Verify size={20} />
                </div>
              )}
            </button>
            <button
              onClick={() => setAskCreate(false)}
              className="m-auto -mt-5 flex cursor-pointer items-center justify-center gap-x-2 rounded-md bg-transparent text-white"
            >
              No <CloseSquare size={20} />
            </button>
          </DialogContent>
        </Dialog>

        {/* Success Dialog */}
        <Dialog open={isCreated}>
          <DialogContent className="-gap-y-3 grid w-full justify-items-center gap-9 border-0 bg-[#21527CCC]">
            <div className="m-auto flex h-32 w-32 items-center justify-center rounded-full bg-[#F1F9FA4D]">
              <Verify size={50} />
            </div>
            <h1 className="text-center text-2xl text-white">
              Your Event{" "}
              <span className="font-extrabold text-[#01C07D]">Added</span>
            </h1>
            <p className="text-center text-sm text-white">
              Event Updated
              <span className="font-extrabold text-red-700">{title}</span> on{" "}
              <span className="font-extrabold text-red-700">
                {datetime1.split("T")[0]}
              </span>
              , at{" "}
              <span className="font-extrabold text-red-700">
                {datetime1.split("T")[1]}
              </span>{" "}
              with{" "}
              <span className="font-extrabold text-red-700">
                {addedUsers.length}
              </span>{" "}
              participants.
            </p>
            <Link
              href={"/dashboard/adminEventArchive"}
              className="m-auto flex w-1/3 cursor-pointer justify-center gap-x-2 rounded-md bg-[#01C07D] py-3 text-white"
            >
              Ok <Verify size={20} />
            </Link>
          </DialogContent>
        </Dialog>

        <h2 className="mb-10 mt-12 text-2xl font-semibold text-midnight md:mt-19 md:text-3xl lg:text-5xl">
          Edit Scheduled Classroom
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
                value={title}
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
                value={description}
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
                value={datetime1}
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
                value={datetime2}
                name="time"
                placeholder="10:00 AM"
                className="rounded-md border border-neutral-200 p-2 text-midnight placeholder-neutral-200 focus:outline-none"
                required
                onChange={(e) => setDatetime2(e.target.value)}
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
                  value={programsEvent}
                  className="w-full rounded-md p-2 text-midnight placeholder-neutral-200 focus:outline-none"
                  required
                  onChange={(e) => setProgramsEvent(e.target.value)}
                >
                  <option value="">Select Program</option>
                  {programs.map((item: ProgramModel, index: number) => (
                    <option key={index} value={item.pid}>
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
                  value={activity}
                  className="text-midnights w-full rounded-md p-2 placeholder-neutral-200 focus:outline-none"
                  required
                  onChange={(e) => setActivity(e.target.value)}
                >
                  <option value="">Select Activity</option>
                  {activities && activities.length > 0 ? (
                    activities[0].activities.map((activity, index: number) => (
                      <option key={index} value={activity}>
                        {activities[0].activitiesInfo[index].title}
                      </option>
                    ))
                  ) : (
                    <option value={"please selecet program"}>
                      {"please selecet program"}
                    </option>
                  )}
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
                  value={language}
                  className="w-full rounded-md p-2 text-midnight placeholder-neutral-200 focus:outline-none"
                  required
                  onChange={(e) => setLanguage(e.target.value)}
                >
                  <option value="Language 1">English</option>
                </select>
              </div>
            </div>

            <div className="mb-8 flex flex-col">
              <label htmlFor="type" className="mb-1 text-sm text-midnight">
                Type <span className="text-red-500">*</span>
              </label>
              <div className="w-full rounded-md border border-neutral-200 pr-2">
                <select
                  id="type"
                  name="type"
                  value={type}
                  className="w-full rounded-md p-2 text-midnight placeholder-neutral-200 focus:outline-none"
                  required
                  onChange={(e) => setType(e.target.value)}
                >
                  <option value="">Select Type</option>
                  <option value="classroom">Classroom</option>
                  <option value="video">Video</option>
                  <option value="simulation">Simulation</option>
                </select>
              </div>
            </div>

            <div className="relative mb-8 flex flex-col">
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

                {showhint ? (
                  <div
                    className={
                      "absolute top-18 z-50 cursor-pointer rounded bg-white px-4 py-2 drop-shadow-lg"
                    }
                    onClick={() => {
                      if (searchedUser != null) {
                        setInputEmail(searchedUser.email);
                        setShowHint(false);
                      }
                    }}
                  >
                    <span>{searchedUser != null ? searchedUser.email : ""}</span>
                  </div>
                ) : (
                  <></>
                )}

                <button
                  className="rounded-md bg-abyss px-4 py-2 text-white"
                  onClick={addEmailBtnHandler}
                >
                  Add
                </button>
              </div>
              <ToggleGroup
                type="single"
                className="flex w-full flex-col space-y-1"
              >
                {isVisibale &&
                  addedUsers.map((item, index) => (
                    <div key={index} className="mt-3 flex w-full justify-between">
                      <p>{item.email}</p>
                      <div className="flex space-x-4">
                        {session.data.user.role == Roles.admin ? (
                          <ToggleGroupItem
                            className="data-[state=on]:bg-sea data-[state=on]:text-white"
                            onClick={() => setSelectedHostId(item.cmeId)}
                            value={item.cmeId}
                          >
                            Host
                          </ToggleGroupItem>
                        ) : (
                          <></>
                        )}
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
                onClick={() => setAskCreate(true)}
                className="flex rounded-md bg-gradient-to-b from-sea to-abyss px-14 py-2 text-white md:px-20"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };
  export default Page;
