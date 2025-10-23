"use client";

import userAvatar from "@/public/assets/avatars/user.png";
import moment from "moment";
import { useState } from "react";

// Static data for rendering
const staticChats = [
  {
    id: "1",
    title: "Clinical Case Discussion",
    program: "Orthopedic Surgery",
    thumbnail: "https://firebasestorage.googleapis.com/v0/b/embodyxr-7d310.appspot.com/o/temp%2Fcourse.jpg?alt=media&token=9b3567f4-0e91-4c37-beb9-965c3dacc811",
    publishingDate: 1704067200, // 2024-01-01 in seconds
    time: "14:30",
    status: "Active",
    users: [
      { id: "1", name: { first: "John", last: "Doe" }, profile: "" },
      { id: "2", name: { first: "Jane", last: "Smith" }, profile: "" },
      { id: "3", name: { first: "Mike", last: "Johnson" }, profile: "" },
    ]
  },
  {
    id: "2",
    title: "Patient Care Protocol",
    program: "Emergency Medicine",
    thumbnail: "https://firebasestorage.googleapis.com/v0/b/embodyxr-7d310.appspot.com/o/temp%2Fcourse.jpg?alt=media&token=9b3567f4-0e91-4c37-beb9-965c3dacc811",
    publishingDate: 1704153600, // 2024-01-02 in seconds
    time: "10:15",
    status: "Archived",
    users: [
      { id: "4", name: { first: "Sarah", last: "Williams" }, profile: "" },
      { id: "5", name: { first: "Tom", last: "Brown" }, profile: "" },
    ]
  },
  {
    id: "3",
    title: "Surgical Technique Review",
    program: "General Surgery",
    thumbnail: "https://firebasestorage.googleapis.com/v0/b/embodyxr-7d310.appspot.com/o/temp%2Fcourse.jpg?alt=media&token=9b3567f4-0e91-4c37-beb9-965c3dacc811",
    publishingDate: 1704240000, // 2024-01-03 in seconds
    time: "16:45",
    status: "Active",
    users: [
      { id: "6", name: { first: "Emily", last: "Davis" }, profile: "" },
      { id: "7", name: { first: "David", last: "Miller" }, profile: "" },
      { id: "8", name: { first: "Lisa", last: "Wilson" }, profile: "" },
      { id: "9", name: { first: "Chris", last: "Moore" }, profile: "" },
    ]
  },
];

export default function Page() {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");

  const chatsPerPage = 6;
  const totalPages = Math.ceil(staticChats.length / chatsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const filteredChats = staticChats.filter((chat) => {
    if (searchQuery) {
      return chat.title.toLowerCase().includes(searchQuery.toLowerCase());
    }
    return true;
  });

  const indexOfLastChat = currentPage * chatsPerPage;
  const indexOfFirstChat = indexOfLastChat - chatsPerPage;
  const currentChats = filteredChats.slice(indexOfFirstChat, indexOfLastChat);

  return (
    <main className="h-screen w-full px-10 pt-10">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <h1 className="text-4xl font-bold">AI Chats</h1>
          <p className="text-sm">
            Explore AI-powered conversations and collaborative sessions.
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="mt-5 flex gap-4">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by title"
          className="w-1/3 rounded-md border border-[#21527C] px-4 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#21527C]"
        />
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
                Publishing Date
              </th>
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
            {currentChats.map((chat, index) => (
              <tr key={index} className="border-b border-gray-200">
                <td className="flex items-center space-x-3 px-6 py-4">
                  <img
                    className="h-10 w-10 rounded-full"
                    src={chat.thumbnail}
                    alt="Program Image"
                  />
                  <div>
                    <div className="font-bold">{chat.title}</div>
                    <div className="text-sm text-gray-500">{chat.program}</div>
                  </div>
                </td>
                <td className="px-6 py-4 text-center font-semibold">
                  {moment(chat.publishingDate * 1000).format("YYYY-MM-DD")}
                </td>
                <td className="px-6 py-4 text-center">
                  {chat.time}
                </td>
                <td className="px-6 py-4 text-center">
                  <span
                    className={`rounded-full px-3 py-1 text-center text-sm font-semibold ${
                      chat.status === "Active"
                        ? "bg-[#FFF3DD] text-[#AA8345]"
                        : "bg-[#FCC5C599] text-[#FF6969]"
                    }`}
                  >
                    {chat.status}
                  </span>
                </td>
                <td className="flex items-center justify-center px-6 py-4">
                  {chat.users.length > 3
                    ? chat?.users?.slice(0, 3).map((user) => {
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
                    : chat?.users?.map((user) => {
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
                  {chat.users.length > 3 && (
                    <span className="z-40 -ml-2 rounded-full bg-[#ECECED] px-2 py-1 font-semibold text-[#35353A]">
                      +{chat.users.length - 3}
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
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                      <path
                        d="M22 10v5c0 5-2 7-7 7H9c-5 0-7-2-7-7V9c0-5 2-7 7-7h5"
                        stroke="#FF8A65"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                      <path
                        d="M22 10h-4c-3 0-4-1-4-4V2l8 8Z"
                        stroke="#FF8A65"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                  </a>
                </td>
                <td className="px-6 py-4 text-center">
                  <div className="flex justify-center gap-2">
                    {/* Actions will go here */}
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
