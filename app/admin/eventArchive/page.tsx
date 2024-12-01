"use client"

import { useEffect, useState } from 'react';
import axios from 'axios';
import { PresentionChart } from 'iconsax-react';

export default function Page() {
  const [events, setEvents] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await axios.get(
          `https://api.example.com/events?page=${currentPage}`
        );
        setEvents(response.data.events);
        setTotalPages(response.data.totalPages);
      } catch (error) {
        console.error('Error fetching events:', error);
      }
    };

    fetchEvents();
  }, [currentPage]);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  return (
    <main className="h-screen w-full px-10 pt-10">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-4xl font-bold">Event Archive</h1>
        <div className="flex items-center gap-3">
          <button className="flex gap-x-1 rounded-md bg-[#21527C] px-5 py-3 font-semibold text-white shadow-md">
            <PresentionChart />
            Add Presentation
          </button>
          <button className="flex gap-x-1 rounded-md bg-[#3B86A4] px-5 py-3 font-semibold text-white shadow-md">
            <PresentionChart />
            Add Presentation
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="mt-10 w-full overflow-hidden rounded-lg border border-[#21527C] shadow-lg">
        <table className="border-5 w-full border-collapse divide-y-2 rounded-lg border-[#21527C]">
          <thead className="bg-[#21527C]">
            <tr className="text-white">
              <th className="w-1/4 px-6 py-3 text-left font-semibold">Programs</th>
              <th className="px-6 py-3 text-left font-semibold">Publishing Date</th>
              <th className="px-6 py-3 text-left font-semibold">Time</th>
              <th className="px-6 py-3 text-left font-semibold">Status</th>
              <th className="px-6 py-3 text-left font-semibold">Attendees</th>
              <th className="px-6 py-3 text-center font-semibold">Transcript</th>
            </tr>
          </thead>
          <tbody className="text-gray-700">
            {events.map((event) => (
              <tr key={event.id} className="border-b border-gray-200">
                <td className="flex items-center space-x-3 px-6 py-4">
                  <img
                    className="h-10 w-10 rounded-full"
                    src={event.programImage}
                    alt="Program Image"
                  />
                  <div>
                    <div className="font-bold">{event.programName}</div>
                    <div className="text-sm text-gray-500">{event.activityName}</div>
                  </div>
                </td>
                <td className="px-6 py-4 font-semibold">{event.publishingDate}</td>
                <td className="px-6 py-4">{event.time}</td>
                <td className="px-6 py-4">
                  <span className={`rounded-full px-3 py-1 text-sm font-semibold ${event.status === 'Ongoing' ? 'bg-blue-100 text-blue-800' : 'bg-orange-100 text-orange-800'}`}>
                    {event.status}
                  </span>
                </td>
                <td className="flex items-center space-x-1 px-6 py-4">
                  {event.attendees.slice(0, 3).map((attendee, index) => (
                    <img
                      key={index}
                      className="h-8 w-8 rounded-full"
                      src={attendee.image}
                      alt="Attendee Image"
                    />
                  ))}
                  {event.attendees.length > 3 && (
                    <span className="font-semibold text-gray-500">
                      +{event.attendees.length - 3}
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 text-center">
                  <a href={event.transcriptUrl} className="text-blue-500 hover:text-blue-700">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 4v16m8-8H4"
                      />
                    </svg>
                  </a>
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
          className="flex cursor-pointer h-10 w-10 items-center justify-center rounded-md border-2 border-[#21527C] bg-blue-200 text-gray-700 hover:bg-blue-300 disabled:opacity-50"
        >
          &lt;
        </button>

        {[...Array(totalPages)].map((_, index) => (
          <button
            key={index}
            onClick={() => handlePageChange(index + 1)}
            className={`flex cursor-pointer h-10 w-10 items-center justify-center rounded-md ${
              currentPage === index + 1
                ? 'bg-blue-700 text-white'
                : 'bg-blue-200 text-gray-700 hover:bg-blue-300'
            }`}
          >
            {index + 1}
          </button>
        ))}

        <button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="flex cursor-pointer h-10 w-10 items-center justify-center rounded-md border-2 border-[#21527C] bg-blue-200 text-gray-700 hover:bg-blue-300 disabled:opacity-50"
        >
          &gt;
        </button>
      </div>
    </main>
  );
}
