import React, { useEffect, useMemo, useState } from "react";
import {
  FaArrowLeft,
  FaArrowRight,
  FaReply,
  FaSearch,
  FaUser,
  FaClock,
  FaEnvelope,
} from "react-icons/fa";
import { useAuth } from "../../managers/AuthManager";

export const allRepliesHero = {
  heroTitle: "",
  heroSubtitle: "",
  showHero: true,
};

const ITEMS_PER_PAGE = 6;

function formatDateTime(value) {
  if (!value) return "N/A";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleString();
}

export default function AllReplies() {
  const { api } = useAuth();

  const [messages, setMessages] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState({ error: "" });

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        setLoading(true);
        setStatus({ error: "" });

        const response = await api.get("/contact/all-contact-messages");

        const payload = response?.data;
        const rawMessages = Array.isArray(payload)
          ? payload
          : Array.isArray(payload?.messages)
            ? payload.messages
            : Array.isArray(payload?.data)
              ? payload.data
              : [];

        const normalizedMessages = rawMessages
          .map((msg) => ({
            ...msg,
            replies: Array.isArray(msg?.replies)
              ? [...msg.replies].sort(
                  (a, b) =>
                    new Date(b?.timestamp || 0) - new Date(a?.timestamp || 0),
                )
              : [],
          }))
          .filter(
            (msg) => Array.isArray(msg.replies) && msg.replies.length > 0,
          );

        setMessages(normalizedMessages);
      } catch (error) {
        console.error("Failed to fetch replies:", error);
        setStatus({
          error: error?.response?.data?.message || "Failed to load replies.",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchMessages();
  }, [api]);

  const filteredMessages = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();

    return messages.filter((message) => {
      const messageText =
        message?.message_text?.toLowerCase?.() ||
        message?.message?.toLowerCase?.() ||
        "";
      const firstName = message?.firstName?.toLowerCase?.() || "";
      const lastName = message?.lastName?.toLowerCase?.() || "";
      const email = message?.email?.toLowerCase?.() || "";
      const replyText = Array.isArray(message?.replies)
        ? message.replies.some((reply) =>
            (reply?.message || "").toLowerCase().includes(term),
          )
        : false;

      return (
        messageText.includes(term) ||
        firstName.includes(term) ||
        lastName.includes(term) ||
        email.includes(term) ||
        replyText
      );
    });
  }, [messages, searchTerm]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredMessages.length / ITEMS_PER_PAGE),
  );

  const currentMessages = filteredMessages.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(1);
    }
  }, [currentPage, totalPages]);

  const goToNextPage = () =>
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));

  const goToPreviousPage = () =>
    setCurrentPage((prev) => Math.max(prev - 1, 1));

  return (
    <main className="min-h-screen bg-white">
      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        <section>
          <div className="mx-auto w-full">
            <span className="text-indigo-700 font-light">
              Contact replies &rarr;
            </span>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
              All replies
            </h1>
            <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
              Review all conversations that already contain replies, with sender
              details and reply history.
            </p>
          </div>
        </section>

        <section className="pt-8 sm:pt-10">
          <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-gray-900/10 sm:p-6 lg:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-semibold tracking-tight text-gray-900">
                  Reply history
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  Browse replied messages and inspect all sent responses.
                </p>
              </div>

              <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                All Replies
              </span>
            </div>

            <div className="mt-8">
              <div className="relative w-full lg:max-w-md">
                <FaSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search replied messages..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full rounded-2xl bg-white py-3 pl-11 pr-4 text-sm text-gray-900 placeholder:text-gray-400 ring-1 ring-gray-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600/40"
                />
              </div>
            </div>

            {status.error && (
              <div className="mt-6 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700 ring-1 ring-red-200">
                {status.error}
              </div>
            )}

            {loading ? (
              <div className="mt-8 rounded-2xl bg-gray-50 px-4 py-5 text-sm text-gray-600 ring-1 ring-gray-200">
                Loading replies...
              </div>
            ) : currentMessages.length === 0 ? (
              <div className="mt-8 rounded-2xl bg-gray-50 px-4 py-5 text-sm text-gray-600 ring-1 ring-gray-200">
                No replies found.
              </div>
            ) : (
              <div className="mt-8 space-y-6">
                {currentMessages.map((msg) => (
                  <div
                    key={msg._id}
                    className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-200"
                  >
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start gap-3">
                          <div className="mt-1 rounded-full bg-indigo-50 p-3 text-indigo-700">
                            <FaEnvelope />
                          </div>

                          <div className="min-w-0 flex-1">
                            <h3 className="text-base font-semibold text-gray-900">
                              {msg.message_text ||
                                msg.message ||
                                "No message text"}
                            </h3>

                            <div className="mt-3 grid gap-2 sm:grid-cols-2">
                              <p className="flex items-center text-sm text-gray-600">
                                <FaUser className="mr-2 text-indigo-600" />
                                {msg.firstName} {msg.lastName}
                              </p>

                              <p className="flex items-center text-sm text-gray-600">
                                <FaClock className="mr-2 text-green-600" />
                                {formatDateTime(msg.createdAt)}
                              </p>
                            </div>

                            <p className="mt-2 text-xs text-gray-500">
                              {msg.email}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="inline-flex items-center rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                        <FaReply className="mr-2" />
                        {msg.replies?.length || 0} Replies
                      </div>
                    </div>

                    <div className="mt-5 space-y-3">
                      {msg.replies.map((reply, index) => (
                        <div
                          key={`${reply?.timestamp || "reply"}-${index}`}
                          className="rounded-xl border-l-4 border-green-500 bg-green-50 p-4"
                        >
                          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                            <p className="text-sm font-semibold text-gray-900">
                              {reply?.name || "Admin"}
                            </p>

                            <p className="text-xs text-gray-500">
                              {formatDateTime(reply?.timestamp)}
                            </p>
                          </div>

                          {reply?.email && (
                            <p className="mt-1 text-xs text-gray-500">
                              {reply.email}
                            </p>
                          )}

                          <p className="mt-2 text-sm leading-7 text-gray-700">
                            {reply?.message || ""}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {!loading && filteredMessages.length > 0 && (
              <div className="mt-10 flex flex-col gap-3 border-t border-gray-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <button
                  onClick={goToPreviousPage}
                  disabled={currentPage === 1}
                  className="inline-flex items-center justify-center rounded-full bg-white px-4 py-2 text-sm font-semibold text-gray-900 ring-1 ring-gray-300 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <FaArrowLeft className="mr-2" />
                  Previous
                </button>

                <p className="text-sm text-gray-600">
                  Page <span className="font-semibold">{currentPage}</span> of{" "}
                  <span className="font-semibold">{totalPages}</span>
                </p>

                <button
                  onClick={goToNextPage}
                  disabled={currentPage === totalPages}
                  className="inline-flex items-center justify-center rounded-full bg-indigo-700 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-600 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Next
                  <FaArrowRight className="ml-2" />
                </button>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
