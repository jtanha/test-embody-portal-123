"use client";

import Loading from "@/components/Loading/Loading";
import LiveVideo, { LiveVideoData } from "@/components/models/LiveVideo";
import User from "@/components/models/UserModel";
import userAvatar from "@/public/assets/avatars/user.png";
import eventProfile from "@/public/assets/event/prof.jpg";
import { PresentionChart, VideoPlay } from "iconsax-react";
import moment from "moment";
import Link from "next/link";
import { useEffect, useState } from "react";

// set the Time Status in three state - (Ongoing | On Hold | Held)
function getTimeStatus(startTime, endTime) {
  const startMoment = moment.unix(startTime.seconds);
  const endMoment = moment.unix(endTime.seconds);

  const now = moment();

  // Held Status
  if (now.isAfter(endMoment)) {
    return 0;
  }

  // On Hold Status
  if (now.isBefore(startMoment)) {
    return 1;
  }

  // Ongoing Status
  return 2;
}

export default function Page() {
  const [liveVideos, setLiveVideos] = useState<LiveVideoData | null>(null);
  const [newEvents, setNewEvents] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState<User[] | null>(null);

  const eventsPerPage = 6; // Number of events per page

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await LiveVideo.query();
        setNewEvents(response.values().toArray());
        setTotalPages(
          Math.ceil(response.values().toArray().length / eventsPerPage)
        );
        console.log(response.values().toArray());

        const getUsers = await User.query();
        setUsers(getUsers.values().toArray());

        setLoading(false);
      } catch (error) {
        console.error("Error fetching events:", error);
      }
    };

    fetchEvents();
  }, []);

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
        <h1 className="text-4xl font-bold">Live Events</h1>
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard/live-event/create"
            className="flex gap-x-1 rounded-md bg-[#3B86A4] px-5 py-3 font-semibold text-white shadow-md"
          >
            <VideoPlay />
            Add Live Video
          </Link>
        </div>
      </div>

      {/* Table */}
      <div className="mt-10 w-full overflow-hidden rounded-lg border border-[#21527C] shadow-lg">
        <table className="border-5 w-full border-collapse divide-y-2 rounded-lg border-[#21527C]">
          <thead className="bg-[#21527C]">
            <tr className="text-white">
              <th className="w-1/4 px-6 py-3 text-center font-semibold">
                Live Video
              </th>
              <th className="px-6 py-3 text-center font-semibold">
                Publishing Date
              </th>
              <th className="px-6 py-3 text-center font-semibold">Time</th>
              <th className="px-6 py-3 text-center font-semibold">Status</th>
              <th className="px-6 py-3 text-center font-semibold">
                Created By
              </th>
            </tr>
          </thead>
          <tbody className="text-gray-700">
            {currentEvents.map((event, index) => (
              <tr key={index} className="border-b border-gray-200">
                <td className="flex items-center space-x-3 px-6 py-4">
                  <img
                    className="h-10 w-10 rounded-full"
                    src={eventProfile.src}
                    alt="Program Image"
                  />
                  <div>
                    <div className="font-bold">{event.title}</div>
                  </div>
                </td>
                <td className="px-6 py-4 text-center font-semibold">
                  {moment(event.startTime.seconds * 1000).format("YYYY-MM-DD")}
                </td>
                <td className="px-6 py-4 text-center">
                  {moment(event.startTime.seconds * 1000).format("HH:mm")} -{" "}
                  {moment(event.endTime.seconds * 1000).format("HH:mm")}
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
                <td className="flex gap-x-2 items-center justify-center px-6 py-4">
                  {(() => {
                    const user = users.find(
                      (user) => user.uid === event.hostId
                    );
                    if (user) {
                      return (
                        <>
                          <img
                            className="h-10 w-10 rounded-full"
                            src={user.profile || userAvatar.src}
                            title={
                              user.name.first + " " + user.name.last ||
                              "User Avatar"
                            }
                          />
                          <p>
                            {user.name.first + " " + user.name.last ||
                              "Unknown User"}
                          </p>
                        </>
                      );
                    }
                    return <p>Not Found</p>;
                  })()}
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
