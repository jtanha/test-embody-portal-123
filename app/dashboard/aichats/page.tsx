"use client";

import userAvatar from "@/public/assets/avatars/user.png";
import moment from "moment";
import { useState, useEffect } from "react";
import { customFetch } from "@/components/providers/customFetch";

interface ConversationData {
  cid: string;
  conversation: string[];
  visitedDate: { _seconds: number; _nanoseconds: number };
  patientId: string;
  patient: {
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber: string;
    aiNurseConclusion: string;
    lastVisitDate: { _seconds: number; _nanoseconds: number };
  };
}

interface Chat {
  id: string;
  title: string;
  patientName: string;
  email: string;
  thumbnail: string;
  publishingDate: number;
  messageCount: number;
  status: string;
  aiNurseConclusion: string;
  fullData: ConversationData;
}

export default function Page() {
  const [chats, setChats] = useState<Chat[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedChat, setSelectedChat] = useState<Chat | null>(null);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    const fetchConversations = async () => {
      try {
        setLoading(true);
        const data = await customFetch("/conversations");

        // Transform API response to Chat format
        const transformedChats: Chat[] = data.conversations.map((conv: ConversationData) => ({
          id: conv.cid,
          title: `${conv.patient.firstName} ${conv.patient.lastName}`,
          patientName: `${conv.patient.firstName} ${conv.patient.lastName}`,
          email: conv.patient.email,
          thumbnail: userAvatar.src,
          publishingDate: conv.patient.lastVisitDate._seconds,
          messageCount: conv.conversation.length,
          status: conv.conversation.length > 0 ? "Active" : "Pending",
          aiNurseConclusion: conv.patient.aiNurseConclusion,
          fullData: conv,
        }));

        setChats(transformedChats);
        setError(null);
      } catch (err) {
        console.error("Failed to fetch conversations:", err);
        setError("Failed to load conversations");
        setChats([]);
      } finally {
        setLoading(false);
      }
    };

    fetchConversations();
  }, []);

  const chatsPerPage = 6;
  const totalPages = Math.ceil(chats.length / chatsPerPage);

  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber);
  };

  const filteredChats = chats.filter((chat) => {
    if (searchQuery) {
      return chat.title.toLowerCase().includes(searchQuery.toLowerCase());
    }
    return true;
  });

  const indexOfLastChat = currentPage * chatsPerPage;
  const indexOfFirstChat = indexOfLastChat - chatsPerPage;
  const currentChats = filteredChats.slice(indexOfFirstChat, indexOfLastChat);

  const handleRowClick = (chat: Chat) => {
    setSelectedChat(chat);
    setShowDetails(true);
  };

  if (loading) {
    return (
      <main className="h-screen w-full px-10 pt-10">
        <div className="flex items-center justify-center h-full">
          <p className="text-xl">Loading...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="h-screen w-full px-10 pt-10">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <h1 className="text-4xl font-bold text-abyss">AI Chats</h1>
          <p className="text-sm text-gray-600">
            View conversations and AI nurse evaluation results
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="mt-5 flex gap-4">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by patient name"
          className="w-1/3 rounded-md border border-sea border-opacity-40 px-4 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-sea focus:ring-opacity-50"
        />
      </div>

      {/* Error Message */}
      {error && (
        <div className="mt-5 p-4 bg-red-50 border border-red-300 text-red-700 rounded-lg">
          {error}
        </div>
      )}

      {/* Table */}
      <div className="mt-10 w-full overflow-hidden rounded-lg border border-sea border-opacity-30 shadow-lg">
        <table className="border-5 w-full border-collapse divide-y divide-sea divide-opacity-30 rounded-lg">
          <thead className="bg-abyss">
            <tr className="text-white">
              <th className="w-1/4 px-6 py-3 text-center font-semibold">
                Patient Name
              </th>
              <th className="px-6 py-3 text-center font-semibold">
                Last Visit Date
              </th>
              <th className="px-6 py-3 text-center font-semibold">Messages</th>
              <th className="px-6 py-3 text-center font-semibold">Status</th>
              <th className="px-6 py-3 text-center font-semibold">Email</th>
              <th className="w-1/12 px-6 py-3 text-left font-semibold">
                View Details
              </th>
            </tr>
          </thead>
          <tbody className="text-gray-700">
            {currentChats.map((chat) => (
              <tr
                key={chat.id}
                className="border-b border-sea border-opacity-20 hover:bg-fog cursor-pointer transition"
                onClick={() => handleRowClick(chat)}
              >
                <td className="flex items-center space-x-3 px-6 py-4">
                  <img
                    className="h-10 w-10 rounded-full"
                    src={chat.thumbnail}
                    alt="Patient Image"
                  />
                  <div>
                    <div className="font-bold text-abyss">{chat.patientName}</div>
                    <div className="text-sm text-gray-500">{chat.email}</div>
                  </div>
                </td>
                <td className="px-6 py-4 text-center font-semibold text-abyss">
                  {moment(chat.publishingDate * 1000).format("YYYY-MM-DD HH:mm")}
                </td>
                <td className="px-6 py-4 text-center text-abyss">
                  {chat.messageCount}
                </td>
                <td className="px-6 py-4 text-center">
                  <span
                    className={`rounded-full px-3 py-1 text-center text-sm font-semibold ${
                      chat.status === "Active"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {chat.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-center text-sm text-abyss">
                  {chat.email}
                </td>
                <td className="py-4 pl-12 text-left">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRowClick(chat);
                    }}
                    className="text-sea hover:text-abyss transition"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle
                        cx="12"
                        cy="12"
                        r="3"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                    </svg>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Empty State */}
      {currentChats.length === 0 && !loading && (
        <div className="mt-10 text-center text-gray-500">
          <p>No conversations found</p>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-10 flex justify-center space-x-2">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border-2 border-sea border-opacity-40 bg-fog text-abyss hover:bg-sea hover:bg-opacity-20 hover:text-abyss disabled:opacity-50 transition"
          >
            &lt;
          </button>

          {[...Array(totalPages)].map((_, index) => (
            <button
              key={index}
              onClick={() => handlePageChange(index + 1)}
              className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-md transition ${
                currentPage === index + 1
                  ? "bg-abyss text-white"
                  : "bg-fog text-abyss hover:bg-sea hover:bg-opacity-20"
              }`}
            >
              {index + 1}
            </button>
          ))}

          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border-2 border-sea border-opacity-40 bg-fog text-abyss hover:bg-sea hover:bg-opacity-20 hover:text-abyss disabled:opacity-50 transition"
          >
            &gt;
          </button>
        </div>
      )}

      {/* Details Modal */}
      {showDetails && selectedChat && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-2xl w-full h-5/6 max-w-5xl overflow-hidden flex flex-col">
            {/* Header */}
            <div className="bg-abyss px-8 py-6 flex justify-between items-center">
              <div>
                <h2 className="text-3xl font-bold text-white">{selectedChat.patientName}</h2>
                <p className="text-sky text-sm mt-1">{selectedChat.email}</p>
              </div>
              <button
                onClick={() => {
                  setShowDetails(false);
                  setSelectedChat(null);
                }}
                className="text-white hover:bg-white hover:bg-opacity-20 rounded-full w-10 h-10 flex items-center justify-center transition text-2xl"
              >
                ✕
              </button>
            </div>

            {/* Content */}
            <div className="overflow-y-auto flex-1 p-8 bg-fog">
              {/* Patient Info Cards */}
              <div className="mb-8">
                <h3 className="text-lg font-bold text-abyss mb-4">Patient Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="bg-white p-4 rounded-lg border border-sea border-opacity-30 shadow-sm hover:shadow-md transition">
                    <p className="text-abyss text-xs font-semibold uppercase tracking-wide">Messages</p>
                    <p className="text-3xl font-bold text-abyss mt-3">{selectedChat.messageCount}</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg border border-sea border-opacity-30 shadow-sm hover:shadow-md transition">
                    <p className="text-abyss text-xs font-semibold uppercase tracking-wide">Status</p>
                    <div className="mt-3">
                      <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${selectedChat.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {selectedChat.status}
                      </span>
                    </div>
                  </div>
                  <div className="bg-white p-4 rounded-lg border border-sea border-opacity-30 shadow-sm hover:shadow-md transition">
                    <p className="text-abyss text-xs font-semibold uppercase tracking-wide">Last Visit</p>
                    <p className="text-sm font-semibold text-abyss mt-3">
                      {moment(selectedChat.publishingDate * 1000).format("MMM DD, YYYY")}
                    </p>
                  </div>
                  <div className="bg-white p-4 rounded-lg border border-sea border-opacity-30 shadow-sm hover:shadow-md transition">
                    <p className="text-abyss text-xs font-semibold uppercase tracking-wide">Time</p>
                    <p className="text-sm font-semibold text-abyss mt-3">
                      {moment(selectedChat.publishingDate * 1000).format("HH:mm")}
                    </p>
                  </div>
                </div>
              </div>

              {/* AI Nurse Conclusion */}
              <div className="mb-8 bg-white p-6 rounded-lg border-l-4 border-sea shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="text-2xl flex-shrink-0"></div>
                  <div className="w-full">
                    <h3 className="text-lg font-bold text-abyss mb-3">AI Nurse Assessment</h3>
                    <p className="text-gray-700 leading-relaxed text-sm">
                      {selectedChat.aiNurseConclusion}
                    </p>
                  </div>
                </div>
              </div>

              {/* Conversation */}
              <div>
                <h3 className="text-lg font-bold text-abyss mb-4">Conversation History</h3>
                <div className="bg-white rounded-lg p-6 space-y-4 max-h-96 overflow-y-auto border border-sea border-opacity-20 shadow-sm">
                  {selectedChat.fullData.conversation.length > 0 ? (
                    selectedChat.fullData.conversation.map((msg, idx) => {
                      let parsedMsg: any;
                      try {
                        parsedMsg = JSON.parse(msg);
                      } catch {
                        parsedMsg = { role: "unknown", content: msg };
                      }

                      const isUser = parsedMsg.role === "user";

                      return (
                        <div
                          key={idx}
                          className={`flex gap-3 ${isUser ? "justify-end" : "justify-start"}`}
                        >
                          {!isUser && (
                            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-sea flex items-center justify-center text-white text-xs font-bold">
                              AI
                            </div>
                          )}
                          <div
                            className={`max-w-sm lg:max-w-md px-4 py-3 rounded-lg ${
                              isUser
                                ? "bg-abyss text-white rounded-br-none"
                                : "bg-fog border border-sea border-opacity-30 text-gray-800 rounded-bl-none"
                            }`}
                          >
                            <p className="text-sm leading-relaxed">
                              {parsedMsg.content || msg}
                            </p>
                            <p className={`text-xs mt-2 ${isUser ? "text-sky" : "text-abyss text-opacity-60"}`}>
                              {moment().format("HH:mm")}
                            </p>
                          </div>
                          {isUser && (
                            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-abyss flex items-center justify-center text-white text-xs font-bold">
                              👤
                            </div>
                          )}
                        </div>
                      );
                    })
                  ) : (
                    <div className="text-center py-8">
                      <p className="text-gray-400 text-sm">No conversation messages</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
