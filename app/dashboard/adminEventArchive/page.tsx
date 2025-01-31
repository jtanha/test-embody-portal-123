"use client";

import Loading from "@/components/Loading/Loading";
import { ActivityInfoModel } from "@/components/models/ActivityInfoModel";
import { EventsModel, EventTypes } from "@/components/models/EventsModel";
import User from "@/components/models/UserModel";
import { customFetch } from "@/components/providers/customFetch";
import userAvatar from "@/public/assets/avatars/user.png";
import eventProfile from "@/public/assets/event/prof.jpg";
import { PresentionChart } from "iconsax-react";
import moment from "moment";
import Link from "next/link";
import { useEffect, useState } from "react";
import CourseImage from "@/public/assets/courses/course.jpg";
import { EditIcon } from "lucide-react";

// set the Time Status in three state - (Ongoing | On Hold | Held)
function getTimeStatus(startTime, endTime) {
  const now = moment();
  const startMoment = moment.unix(startTime._seconds);
  const endMoment = moment.unix(endTime._seconds);

  if (now.isAfter(endMoment)) return 0; // Held
  if (now.isBefore(startMoment)) return 1; // On Hold
  return 2; // Ongoing
}

export default function Page() {
  const [events, setEvents] = useState<EventsModel[]>([]);
  const [newEvents, setNewEvents] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  const eventsPerPage = 6; // Number of events per page

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await customFetch(`/event/list`);
        setEvents(response.events);
        setTotalPages(Math.ceil(response.events.length / eventsPerPage));
        console.log(response.events);

        setLoading(false);
      } catch (error) {
        console.error("Error fetching events:", error);
      }
    };

    fetchEvents();
  }, []);

  useEffect(() => {
    const getUsersProfile = async () => {
      const users = await User.query();
      let updatedEvents = []; // This will hold all updated events with the users

      // Loop through all events and assign users based on the attendees
      for (const event of events) {
        const getUsers = [];

        Object.keys(event.attendees).forEach((email) => {
          users.forEach((user) => {
            if (email === user.email) {
              getUsers.push(user); // Add matching user to getUsers
            }
          });
        });

        let thumb = "";

        if (event.type == EventTypes.presentation) {
          // thumb = eventProfile.src
          thumb = "https://firebasestorage.googleapis.com/v0/b/embodyxr-7d310.appspot.com/o/temp%2Fcourse.jpg?alt=media&token=36dba653-00ad-49df-bd74-e29db4adccf7"
        } else {
          // const activityInfoData = await customFetch(
          //   "/activities?activityName=" + event.activity
          // );
          // const acInfo = activityInfoData.activity as ActivityInfoModel;
          // thumb = CourseImage.src;
          thumb = "https://firebasestorage.googleapis.com/v0/b/embodyxr-7d310.appspot.com/o/temp%2Fcourse.jpg?alt=media&token=36dba653-00ad-49df-bd74-e29db4adccf7";
        }


        // Create the updated event with the users attached and push it into the array
        updatedEvents.push({ ...event, users: getUsers, thumbnail: thumb });
      }

      // Update state with all the updated events at once
      setNewEvents(updatedEvents);
    };

    getUsersProfile();
  }, [events]);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  if (loading) {
    return <Loading />;
  }

  const indexOfLastEvent = currentPage * eventsPerPage;
  const indexOfFirstEvent = indexOfLastEvent - eventsPerPage;
  const currentEvents = newEvents.slice(indexOfFirstEvent, indexOfLastEvent);

  return (
    <main className="h-screen w-full px-10 pt-10">
      {/* Header */}
      <div className="flex items-center justify-between">

        <div className="flex flex-col">
          <h1 className="text-4xl font-bold">Events Archive</h1>
          <p className="text-sm">Explore past events, sessions, and resources to continue learning and growing your clinical expertise.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard/adminEventArchive/presentation"
            className="flex gap-x-1 rounded-md bg-[#21527C] px-5 py-3 font-semibold text-white shadow-md"
          >
            <PresentionChart />
            Add Presentation
          </Link>
          <Link
            href="/dashboard/adminEventArchive/classroom"
            className="flex gap-x-1 rounded-md bg-[#3B86A4] px-5 py-3 font-semibold text-white shadow-md"
          >
            <PresentionChart />
            Add Classroom
          </Link>
        </div>
      </div>

      {/* Table */}
      <div className="mt-10 w-full overflow-hidden rounded-lg border border-[#21527C] shadow-lg">
        <table className="border-5 w-full border-collapse divide-y-2 rounded-lg border-[#21527C]">
          <thead className="bg-[#21527C]">
            <tr className="text-white">
              <th className="w-1/4 px-6 py-3 text-center font-semibold">
                Programs
              </th>
              <th className="px-6 py-3 text-center font-semibold">
                Session Type
              </th>
              <th className="px-6 py-3 text-center font-semibold">
                Publishing Date
              </th>
              <th className="px-6 py-3 text-center font-semibold">End Date</th>
              <th className="px-6 py-3 text-center font-semibold">Time</th>
              <th className="px-6 py-3 text-center font-semibold">Status</th>
              <th className="px-6 py-3 text-center font-semibold">Attendees</th>
              <th className="w-1/12 px-6 py-3 text-left font-semibold">
                Transcript
              </th>
              <th className="px-6 py-3 text-center font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="text-gray-700">
            {currentEvents.map((event, index) => (
              <tr key={index} className="border-b border-gray-200">
                <td className="flex items-center space-x-3 px-6 py-4">
                  <img
                    className="h-10 w-10 rounded-full"
                    src={event.thumbnail}
                    alt="Program Image"
                  />
                  <div>
                    <div className="font-bold">{event.title}</div>
                    <div className="text-sm text-gray-500">{event.program}</div>
                  </div>
                </td>
                <td className="px-6 py-4 text-center font-semibold">
                  <span
                    className={`rounded-full bg-blue-100 px-3 py-1 text-center text-sm font-semibold text-blue-800`}
                  >
                    {event.type}
                  </span>
                </td>
                <td className="px-6 py-4 text-center font-semibold">
                  {moment(event.startTime._seconds * 1000).format("YYYY-MM-DD")}
                </td>
                <td className="px-6 py-4 text-center font-semibold">
                  {moment(event.endTime._seconds * 1000).format("YYYY-MM-DD")}
                </td>
                <td className="px-6 py-4 text-center">
                  {moment(event.startTime._seconds * 1000).format("HH:mm")} -{" "}
                  {moment(event.endTime._seconds * 1000).format("HH:mm")}
                </td>
                <td className="px-6 py-4 text-center">
                  <span
                    className={`rounded-full px-3 py-1 text-center text-sm font-semibold ${getTimeStatus(event.startTime, event.endTime) == 0 ? "bg-[#FCC5C599] text-[#FF6969]" : getTimeStatus(event.startTime, event.endTime) !== 1 ? "bg-[#FFF3DD] text-[#AA8345]" : "bg-blue-100 text-blue-800"}`}
                  >
                    {getTimeStatus(event.startTime, event.endTime) == 0
                      ? "Done"
                      : getTimeStatus(event.startTime, event.endTime) == 1
                        ? "Scheduled"
                        : "In Progress"}
                  </span>
                </td>
                <td className="flex items-center justify-center px-6 py-4">
                  {event.users.length > 3
                    ? event?.users?.slice(0, 3).map((user) => {
                      return (
                        <img
                          key={user.id}
                          className={`z-50 ml-[-10px] h-8 w-8 rounded-full`}
                          src={
                            user && user.profile
                              ? user.profile
                              : userAvatar.src
                          }
                          alt="Attendee Image"
                          title={user.name.first + " " + user.name.last}
                        />
                      );
                    })
                    : event?.users?.map((user) => {
                      return (
                        <img
                          key={user.id}
                          className={`z-50 ml-[-10px] h-8 w-8 rounded-full`}
                          src={
                            user && user.profile
                              ? user.profile
                              : userAvatar.src
                          }
                          alt="Attendee Image"
                          title={user.name.first + " " + user.name.last}
                        />
                      );
                    })}
                  {event.users.length > 3 && (
                    <span className="z-40 -ml-2 rounded-full bg-[#ECECED] px-2 py-1 font-semibold text-[#35353A]">
                      +{event.users.length - 3}
                    </span>
                  )}
                </td>
                <td className="py-4 pl-12 text-right">
                  <a href={""} className="text-blue-500 hover:text-blue-700">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="32"
                      height="32"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d="M9 11v6l2-2M9 17l-2-2"
                        stroke="#FF8A65"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      ></path>
                      <path
                        d="M22 10v5c0 5-2 7-7 7H9c-5 0-7-2-7-7V9c0-5 2-7 7-7h5"
                        stroke="#FF8A65"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      ></path>
                      <path
                        d="M22 10h-4c-3 0-4-1-4-4V2l8 8Z"
                        stroke="#FF8A65"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      ></path>
                    </svg>
                  </a>
                </td>
                <td className="py-4 pl-12 text-right">
                  <Link href={"/dashboard/adminEventArchive/edit-classroom?eid=" + event.eid} className="text-blue-500 hover:text-blue-700">
                    <EditIcon/>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="mt-10 flex justify-center space-x-2">
        <button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border-2 border-[#21527C] bg-blue-200 text-gray-700 hover:bg-blue-300 disabled:opacity-50"
        >
          &lt;
        </button>

        {[...Array(totalPages)].map((_, index) => (
          <button
            key={index}
            onClick={() => handlePageChange(index + 1)}
            className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-md ${currentPage === index + 1
              ? "bg-blue-700 text-white"
              : "bg-blue-200 text-gray-700 hover:bg-blue-300"
              }`}
          >
            {index + 1}
          </button>
        ))}

        <button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border-2 border-[#21527C] bg-blue-200 text-gray-700 hover:bg-blue-300 disabled:opacity-50"
        >
          &gt;
        </button>
      </div>
    </main>
  );
}
