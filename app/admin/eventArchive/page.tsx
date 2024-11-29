"use client";
import { PresentionChart } from "iconsax-react";

export default function page() {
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
              <th className="w-1/4 px-6 py-3 text-left font-semibold">
                Programs
              </th>
              <th className="px-6 py-3 text-left font-semibold">
                Publishing Date
              </th>
              <th className="px-6 py-3 text-left font-semibold">Time</th>
              <th className="px-6 py-3 text-left font-semibold">Status</th>
              <th className="px-6 py-3 text-left font-semibold">Attendees</th>
              <th className="px-6 py-3 text-center font-semibold">
                Transcript
              </th>
            </tr>
          </thead>
          <tbody className="text-gray-700">
            <tr className="border-b border-gray-200">
              <td className="flex items-center space-x-3 px-6 py-4">
                <img
                  className="h-10 w-10 rounded-full"
                  src="https://via.placeholder.com/40"
                  alt="Program Image"
                />
                <div>
                  <div className="font-bold">Program</div>
                  <div className="text-sm text-gray-500">Activity Name</div>
                </div>
              </td>
              <td className="px-6 py-4 font-semibold">08/12/2024</td>
              <td className="px-6 py-4">8:30 - 9:30</td>
              <td className="px-6 py-4">
                <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-800">
                  Ongoing
                </span>
              </td>
              <td className="flex items-center space-x-1 px-6 py-4">
                <img
                  className="h-8 w-8 rounded-full"
                  src="https://via.placeholder.com/32"
                  alt="Attendee Image"
                />
                <img
                  className="h-8 w-8 rounded-full"
                  src="https://via.placeholder.com/32"
                  alt="Attendee Image"
                />
                <img
                  className="h-8 w-8 rounded-full"
                  src="https://via.placeholder.com/32"
                  alt="Attendee Image"
                />
                <span className="font-semibold text-gray-500">+3</span>
              </td>
              <td className="px-6 py-4 text-center">
                <a href="#" className="text-blue-500 hover:text-blue-700">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                </a>
              </td>
            </tr>

            <tr className="border-b border-gray-200">
              <td className="flex items-center space-x-3 px-6 py-4">
                <img
                  className="h-10 w-10 rounded-full"
                  src="https://via.placeholder.com/40"
                  alt="Program Image"
                />
                <div>
                  <div className="font-bold">Program</div>
                  <div className="text-sm text-gray-500">Activity Name</div>
                </div>
              </td>
              <td className="px-6 py-4 font-semibold">08/12/2024</td>
              <td className="px-6 py-4">8:30 - 9:30</td>
              <td className="px-6 py-4">
                <span className="rounded-full bg-orange-100 px-3 py-1 text-sm font-semibold text-orange-800">
                  On Hold
                </span>
              </td>
              <td className="flex items-center space-x-1 px-6 py-4">
                <img
                  className="h-8 w-8 rounded-full"
                  src="https://via.placeholder.com/32"
                  alt="Attendee Image"
                />
                <img
                  className="h-8 w-8 rounded-full"
                  src="https://via.placeholder.com/32"
                  alt="Attendee Image"
                />
                <img
                  className="h-8 w-8 rounded-full"
                  src="https://via.placeholder.com/32"
                  alt="Attendee Image"
                />
                <span className="font-semibold text-gray-500">+3</span>
              </td>
              <td className="px-6 py-4 text-center">
                <a href="#" className="text-blue-500 hover:text-blue-700">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                </a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="mt-10 flex justify-center space-x-2">
        <button className="flex h-10 w-10 items-center justify-center rounded-md border-2 border-[#21527C] bg-blue-200 text-gray-700 hover:bg-blue-300">
          &lt;
        </button>

        <button className="flex h-10 w-10 items-center justify-center rounded-md bg-blue-700 text-white">
          1
        </button>
        <button className="flex h-10 w-10 items-center justify-center rounded-md bg-blue-200 text-gray-700 hover:bg-blue-300">
          2
        </button>
        <button className="flex h-10 w-10 items-center justify-center rounded-md bg-blue-200 text-gray-700 hover:bg-blue-300">
          3
        </button>
        <button className="flex h-10 w-10 items-center justify-center rounded-md bg-blue-200 text-gray-700 hover:bg-blue-300">
          4
        </button>

        <span className="flex h-10 w-10 items-center justify-center text-gray-700">
          ...
        </span>

        <button className="flex h-10 w-10 items-center justify-center rounded-md bg-blue-200 text-gray-700 hover:bg-blue-300">
          40
        </button>

        <button className="flex h-10 w-10 items-center justify-center rounded-md bg-blue-200 text-gray-700 hover:bg-blue-300">
          &gt;
        </button>
      </div>
    </main>
  );
}
