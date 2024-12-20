// Import necessary libraries and components
"use client";
import Loading from "@/components/Loading/Loading";
import LiveVideo, { LiveVideoData } from "@/components/models/LiveVideo";
import User from "@/components/models/UserModel";
import userAvatar from "@/public/assets/avatars/user.png";
import eventProfile from "@/public/assets/event/prof.jpg";
import { VideoPlay } from "iconsax-react";
import moment from "moment";
import Link from "next/link";
import { useEffect, useState } from "react";

/**
 * Determines the status of an event based on its start and end times.
 * @param {Object} startTime - Event start time.
 * @param {Object} endTime - Event end time.
 * @returns {number} 0 for held, 1 for on hold, 2 for ongoing.
 */
function getTimeStatus(startTime, endTime) {
  const now = moment();
  const startMoment = moment.unix(startTime.seconds);
  const endMoment = moment.unix(endTime.seconds);

  if (now.isAfter(endMoment)) return 0; // Held
  if (now.isBefore(startMoment)) return 1; // On Hold
  return 2; // Ongoing
}

export default function Page() {
  // State variables
  const [liveVideos, setLiveVideos] = useState<LiveVideoData | null>(null);
  const [newEvents, setNewEvents] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState<User[] | null>(null);

  const eventsPerPage = 6; // Number of events displayed per page

  // Fetch data on component mount
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await LiveVideo.query();
        const events = response.values().toArray();
        setNewEvents(events);
        setTotalPages(Math.ceil(events.length / eventsPerPage));

        const userResponse = await User.query();
        setUsers(userResponse.values().toArray());
      } catch (error) {
        console.error("Error fetching events:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  // Change current page
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  // Display loading spinner if data is being fetched
  if (loading) return <Loading />;

  // Calculate indices for pagination
  const indexOfLastEvent = currentPage * eventsPerPage;
  const indexOfFirstEvent = indexOfLastEvent - eventsPerPage;
  const currentEvents = newEvents.slice(indexOfFirstEvent, indexOfLastEvent);

  return (
    <main className="h-screen w-full px-10 pt-10">
      {/* Header Section */}
      <div className="flex items-center justify-between">
        <h1 className="text-4xl font-bold">Live Events</h1>
        <Link
          href="/dashboard/live-event/create"
          className="flex gap-x-1 rounded-md bg-[#3B86A4] px-5 py-3 font-semibold text-white shadow-md"
        >
          <VideoPlay /> Add Live Video
        </Link>
      </div>

      {/* Table Section */}
      <div className="mt-10 w-full overflow-hidden rounded-lg border border-[#21527C] shadow-lg">
        <table className="w-full border-collapse divide-y-2 border-[#21527C]">
          <thead className="bg-[#21527C]">
            <tr className="text-white">
              <th className="w-1/4 px-6 py-3 text-center font-semibold">
                Live Video
              </th>
              <th className="w-1/4 px-6 py-3 text-center font-semibold">
                Session Type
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
            {currentEvents.map((event, index) => {
              const user = users?.find((u) => u.uid === event.hostId);
              const eventStatus = getTimeStatus(event.startTime, event.endTime);

              return (
                <tr key={index} className="border-b border-gray-200">
                  <td className="flex items-center space-x-3 px-6 py-4">
                    <img
                      className="h-10 w-10 rounded-full"
                      src={eventProfile.src}
                      alt="Program Image"
                    />
                    <div className="font-bold">{event.title}</div>
                  </td>
                  <td className="px-6 py-4 text-center font-semibold">
                    <span
                      className={`rounded-full bg-blue-100 px-3 py-1 text-center text-sm font-semibold text-blue-800`}
                    >
                      Video Live
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center font-semibold">
                    {moment(event.startTime.seconds * 1000).format(
                      "YYYY-MM-DD"
                    )}
                  </td>
                  <td className="px-6 py-4 text-center">
                    {moment(event.startTime.seconds * 1000).format("HH:mm")} -{" "}
                    {moment(event.endTime.seconds * 1000).format("HH:mm")}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span
                      className={`rounded-full px-3 py-1 text-sm font-semibold ${
                        eventStatus === 0
                          ? "bg-[#FCC5C599] text-[#FF6969]"
                          : eventStatus === 1
                            ? "bg-[#FFF3DD] text-[#AA8345]"
                            : "bg-blue-100 text-blue-800"
                      }`}
                    >
                      {eventStatus === 0
                        ? "Done"
                        : eventStatus === 1
                          ? "Scheduled"
                          : "In Progress"}
                    </span>
                  </td>
                  <td className="flex items-center justify-center gap-x-2 px-6 py-4">
                    {user ? (
                      <>
                        <img
                          className="h-10 w-10 rounded-full"
                          src={user.profile || userAvatar.src}
                          title={`${user.name.first} ${user.name.last}`}
                        />
                        <p>
                          {user.name.first} {user.name.last}
                        </p>
                      </>
                    ) : (
                      <p>Not Found</p>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination Section */}
      <div className="mt-10 flex justify-center space-x-2">
        <button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="flex h-10 w-10 items-center justify-center rounded-md border-2 border-[#21527C] bg-blue-200 text-gray-700 hover:bg-blue-300 disabled:opacity-50"
        >
          &lt;
        </button>

        {Array.from({ length: totalPages }, (_, index) => (
          <button
            key={index}
            onClick={() => handlePageChange(index + 1)}
            className={`flex h-10 w-10 items-center justify-center rounded-md ${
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
          className="flex h-10 w-10 items-center justify-center rounded-md border-2 border-[#21527C] bg-blue-200 text-gray-700 hover:bg-blue-300 disabled:opacity-50"
        >
          &gt;
        </button>
      </div>
    </main>
  );
}
