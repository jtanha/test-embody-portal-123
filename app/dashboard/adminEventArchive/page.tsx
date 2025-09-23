"use client";

import { Dialog, DialogContent } from "@/components/Dialog";
import Loading from "@/components/Loading/Loading";
import { EventsModel, EventTypes } from "@/components/models/EventsModel";
import User from "@/components/models/UserModel";
import { customFetch } from "@/components/providers/customFetch";
import userAvatar from "@/public/assets/avatars/user.png";
import { CloseCircle, PresentionChart, Verify } from "iconsax-react";
import { EditIcon, Trash2Icon } from "lucide-react";
import moment from "moment";
import Link from "next/link";
import { useEffect, useState } from "react";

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
  const [filteredEvents, setFilteredEvents] = useState<any[]>([]);
  const [types, setTypes] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isDeleted, setIsDeleted] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [eventToDelete, setEventToDelete] = useState<string | null>(null);

  const eventsPerPage = 6; // Number of events per page

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await customFetch(`/event/list`);
        setEvents(response.events);
        setTotalPages(Math.ceil(response.events.length / eventsPerPage));
        console.log("All events:", response.events);

        // فقط simulation ها
        const simulationEvents = response.events.filter(
          (event: any) => event.type === "aiTwins"
        );
        console.log("Simulation events:", simulationEvents);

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
          thumb =
            "https://firebasestorage.googleapis.com/v0/b/embodyxr-7d310.appspot.com/o/temp%2Fcourse.jpg?alt=media&token=9b3567f4-0e91-4c37-beb9-965c3dacc811";
        } else {
          // const activityInfoData = await customFetch(
          //   "/activities?activityName=" + event.activity
          // );
          // const acInfo = activityInfoData.activity as ActivityInfoModel;
          // thumb = CourseImage.src;
          thumb =
            "https://firebasestorage.googleapis.com/v0/b/embodyxr-7d310.appspot.com/o/temp%2Fcourse.jpg?alt=media&token=9b3567f4-0e91-4c37-beb9-965c3dacc811";
        }

        // Create the updated event with the users attached and push it into the array
        updatedEvents.push({ ...event, users: getUsers, thumbnail: thumb });
      }

      // Update state with all the updated events at once
      setNewEvents(updatedEvents);
    };

    getUsersProfile();
  }, [events]);

  useEffect(() => {
    if (newEvents.length > 0) {
      const uniqueTypes = [...new Set(newEvents.map((e) => e.type))];
      setTypes(uniqueTypes);

      let filtered = newEvents.filter((event) => {
        let matchesSearch = true;
        if (searchQuery) {
          matchesSearch = event.title
            ? event.title.toLowerCase().includes(searchQuery.toLowerCase())
            : false;
        }
        const matchesType = filterType === "all" || event.type === filterType;
        return matchesSearch && matchesType;
      });

      // Sort by startTime descending
      filtered.sort((a, b) => b.startTime._seconds - a.startTime._seconds);

      setFilteredEvents(filtered);
      setTotalPages(Math.ceil(filtered.length / eventsPerPage));
      setCurrentPage(1);
    }
  }, [newEvents, searchQuery, filterType]);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const handleDelete = async (eventId: string) => {
    try {
      setIsDeleting(true);
      const response = await customFetch("/event/delete", {
        eventId: eventId,
      });

      // Update the events list by filtering out the deleted event
      setEvents((prevEvents) =>
        prevEvents.filter((event) => event.eid !== eventId)
      );
      setNewEvents((prevEvents) =>
        prevEvents.filter((event) => event.eid !== eventId)
      );
      // Filtered events will update via useEffect

      // Show success dialog
      setIsDeleted(true);
    } catch (error) {
      console.error("Error deleting event:", error);
    } finally {
      setIsDeleting(false);
      setShowDeleteConfirm(false);
      setEventToDelete(null);
    }
  };

  const handleDeleteClick = (eventId: string) => {
    setEventToDelete(eventId);
    setShowDeleteConfirm(true);
  };

  if (loading) {
    return <Loading />;
  }

  const indexOfLastEvent = currentPage * eventsPerPage;
  const indexOfFirstEvent = indexOfLastEvent - eventsPerPage;
  const currentEvents = filteredEvents.slice(indexOfFirstEvent, indexOfLastEvent);

  return (
    <main className="h-screen w-full px-10 pt-10">
      {/* Delete Confirmation Dialog */}
      <Dialog open={showDeleteConfirm}>
        <DialogContent className="-gap-y-3 grid h-fit w-full justify-items-center gap-9 border-0 bg-[#21527CCC]">
          <div className="m-auto flex h-32 w-32 items-center justify-center rounded-full bg-[#F1F9FA4D]">
            <CloseCircle size={50} />
          </div>
          <h1 className="-mt-5 text-center text-2xl text-white">
            Do you want to Delete this{" "}
            <span className="font-extrabold text-red-500">Event</span>?
          </h1>
          <div className="flex w-full gap-4">
            <button
              onClick={() => eventToDelete && handleDelete(eventToDelete)}
              className="m-auto flex w-1/3 cursor-pointer items-center justify-center gap-x-2 rounded-md bg-red-500 py-3 text-white"
            >
              Yes <Verify size={20} />
            </button>
            <button
              onClick={() => {
                setShowDeleteConfirm(false);
                setEventToDelete(null);
              }}
              className="m-auto flex w-1/3 cursor-pointer items-center justify-center gap-x-2 rounded-md bg-green-500 py-3 text-white"
            >
              No <CloseCircle size={20} />
            </button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Success Dialog */}
      <Dialog open={isDeleted}>
        <DialogContent className="-gap-y-3 grid h-fit w-full justify-items-center gap-9 border-0 bg-[#21527CCC]">
          <div className="m-auto flex h-32 w-32 items-center justify-center rounded-full bg-[#F1F9FA4D]">
            <Verify size={50} />
          </div>
          <h1 className="-mt-3 text-center text-2xl text-white">
            Event <span className="font-extrabold text-[#01C07D]">Deleted</span>
          </h1>
          <button
            onClick={() => setIsDeleted(false)}
            className="m-auto -mt-5 flex w-1/3 cursor-pointer justify-center gap-x-2 rounded-md bg-[#01C07D] py-3 text-white"
          >
            Ok <Verify size={20} />
          </button>
        </DialogContent>
      </Dialog>

      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <h1 className="text-4xl font-bold">Events Archive</h1>
          <p className="text-sm">
            Explore past events, sessions, and resources to continue learning
            and growing your clinical expertise.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/dashboard/adminEventArchive/aitwins"
            className="flex gap-x-1 rounded-md bg-[#21527C] px-5 py-3 font-semibold text-white shadow-md"
          >
            <PresentionChart />
            Add AI Twins
          </Link>
          <Link
            href="/dashboard/adminEventArchive/presentation"
            className="flex gap-x-1 rounded-md bg-[#21527C]/90 px-5 py-3 font-semibold text-white shadow-md"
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

      {/* Search and Filter */}
      <div className="mt-5 flex gap-4">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by title"
          className="w-1/3 rounded-md border border-[#21527C] px-4 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#21527C]"
        />
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="rounded-md border border-[#21527C] bg-[#21527C] px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-[#21527C]"
        >
          <option value="all">All Types</option>
          {types.map((type) => (
            <option key={type} value={type}>
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="mt-10 w-full overflow-hidden rounded-lg border border-[#21527C] shadow-lg">
        <table className="border-5 w-full border-collapse divide-y-2 rounded-lg border-[#21527C]">
          <thead className="bg-[#21527C]">
            <tr className="text-white">
              <th className="w-1/4 px-6 py-3 text-center font-semibold">
                Title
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
                <td className="px-6 py-4 text-center">
                  <div className="flex justify-center gap-2">
                    {event.type != "remote" && (
                      <>
                        <Link
                          href={
                            "/dashboard/adminEventArchive/edit-" +
                            (event.type == EventTypes.presentation
                              ? "presentation"
                              : "classroom") +
                            "?eid=" +
                            event.eid
                          }
                          className="text-blue-500 hover:text-blue-700"
                        >
                          <EditIcon className="h-5 w-5" />
                        </Link>
                        <button
                          onClick={() => handleDeleteClick(event.eid)}
                          disabled={isDeleting}
                          className="text-red-500 hover:text-red-700 disabled:opacity-50"
                        >
                          <Trash2Icon className="h-5 w-5" />
                        </button>
                      </>
                    )}
                  </div>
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
            className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-md ${
              currentPage === index + 1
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