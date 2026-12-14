
"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import {
  LogOut,
  Mail,
  MessageSquare,
  RefreshCw,
  Trash2,
  Search,
  Eye,
  X,
  Reply,
} from "lucide-react";

type ContactMessage = {
  id: string;
  name: string;
  email: string;
  message: string;
  created_at: string;
};

export default function AdminDashboard() {
  const router = useRouter();

  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [emailFilter, setEmailFilter] = useState("");
  const [selectedMessage, setSelectedMessage] =
    useState<ContactMessage | null>(null);
  const [newMessageAlert, setNewMessageAlert] = useState(false);

  const knownMessageIds = useRef<Set<string>>(new Set());

  const loadMessages = useCallback(async (showLoader = true) => {
    if (showLoader) setLoading(true);
    setError("");

    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError || !user) {
        router.replace("/admin/login");
        return;
      }

      const { data, error: fetchError } = await supabase
        .from("contact_messages")
        .select("*")
        .order("created_at", { ascending: false });

      if (fetchError) {
        setError(fetchError.message);
      } else {
        const latestMessages = data ?? [];

        const hasPreviousMessages =
          knownMessageIds.current.size > 0;

        const hasNewMessage = latestMessages.some(
          (item) => !knownMessageIds.current.has(item.id)
        );

        if (hasPreviousMessages && hasNewMessage) {
          setNewMessageAlert(true);
        }

        knownMessageIds.current = new Set(
          latestMessages.map((item) => item.id)
        );

        setMessages(latestMessages);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      if (showLoader) setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void loadMessages();
    }, 0);

    const poller = setInterval(() => {
      void loadMessages(false);
    }, 15000);

    return () => {
      clearTimeout(timer);
      clearInterval(poller);
    };
  }, [loadMessages]);

  const filteredMessages = useMemo(() => {
    const query = search.trim().toLowerCase();

    return messages.filter((item) => {
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.email.toLowerCase().includes(query) ||
        item.message.toLowerCase().includes(query);

      const matchesEmail =
        !emailFilter ||
        item.email.toLowerCase().endsWith(emailFilter);

      return matchesSearch && matchesEmail;
    });
  }, [messages, search, emailFilter]);

  const todayMessages = messages.filter(
    (item) =>
      new Date(item.created_at).toDateString() ===
      new Date().toDateString()
  ).length;

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this message?"
    );

    if (!confirmed) return;

    setDeletingId(id);

    try {
      const { error: deleteError } = await supabase
        .from("contact_messages")
        .delete()
        .eq("id", id);

      if (deleteError) {
        alert(`Delete failed: ${deleteError.message}`);
      } else {
        setMessages((previous) =>
          previous.filter((item) => item.id !== id)
        );

        knownMessageIds.current.delete(id);

        setSelectedMessage((previous) =>
          previous?.id === id ? null : previous
        );
      }
    } catch {
      alert("Something went wrong while deleting.");
    } finally {
      setDeletingId(null);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.replace("/admin/login");
    router.refresh();
  };

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#080808] px-3 py-6 text-white sm:px-5 sm:py-10">
      <div className="mx-auto w-full max-w-7xl">

        {/* Header */}
        <header className="mb-8 flex flex-col justify-between gap-5 sm:mb-10 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <p className="mb-2 text-sm text-[#D4AF37]">
              HOSSAIN AHMAD
            </p>

            <h1 className="text-2xl font-bold sm:text-3xl md:text-4xl">
              Admin <span className="text-[#D4AF37]">Dashboard</span>
            </h1>

            <p className="mt-2 text-sm text-gray-400 sm:text-base">
              Manage your portfolio contact messages.
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-500/30 px-5 py-3 text-red-400 transition hover:bg-red-500/10 sm:w-auto"
          >
            <LogOut size={18} />
            Logout
          </button>
        </header>

        {/* New Message Notification */}
        {newMessageAlert && (
          <div className="mb-6 flex items-center justify-between gap-3 rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 p-4">
            <p className="text-sm text-[#D4AF37]">
              🔔 You have received a new message!
            </p>

            <button
              onClick={() => setNewMessageAlert(false)}
              aria-label="Dismiss notification"
              className="shrink-0 rounded-lg p-1 text-gray-300 transition hover:bg-white/10 hover:text-white"
            >
              <X size={20} />
            </button>
          </div>
        )}

        {/* Dashboard Statistics */}
        <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 sm:gap-5">

          {/* Total Messages */}
          <div className="min-w-0 rounded-2xl border border-white/10 bg-[#111] p-4 sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-2">
              <p className="text-sm text-gray-400 sm:text-base">
                Total Messages
              </p>
              <MessageSquare className="shrink-0 text-[#D4AF37]" />
            </div>

            <h2 className="text-3xl font-bold sm:text-4xl">
              {messages.length}
            </h2>
          </div>

          {/* Today's Messages */}
          <div className="min-w-0 rounded-2xl border border-white/10 bg-[#111] p-4 sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-2">
              <p className="text-sm text-gray-400 sm:text-base">
                Today&apos;s Messages
              </p>
              <MessageSquare className="shrink-0 text-[#D4AF37]" />
            </div>

            <h2 className="text-3xl font-bold text-[#D4AF37] sm:text-4xl">
              {todayMessages}
            </h2>
          </div>

          {/* Inbox Status */}
          <div className="min-w-0 rounded-2xl border border-white/10 bg-[#111] p-4 sm:col-span-2 sm:p-6 md:col-span-1">
            <div className="mb-4 flex items-center justify-between gap-2">
              <p className="text-sm text-gray-400 sm:text-base">
                Inbox Status
              </p>
              <Mail className="shrink-0 text-[#D4AF37]" />
            </div>

            <h2 className="text-xl font-semibold text-green-400">
              Connected
            </h2>
          </div>
        </section>

        {/* Contact Messages */}
        <section className="min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-[#111]">

          <div className="flex flex-col justify-between gap-4 border-b border-white/10 p-4 sm:flex-row sm:items-center sm:p-6">
            <div>
              <h2 className="text-lg font-semibold sm:text-xl">
                Contact Messages
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Messages received from your portfolio.
              </p>
            </div>

            <button
              onClick={() => void loadMessages()}
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm transition hover:border-[#D4AF37] disabled:opacity-50 sm:w-auto"
            >
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>

          <div className="space-y-4 p-4 sm:p-6">

            {/* Search and Filter */}
            <div className="grid min-w-0 grid-cols-1 gap-3 md:grid-cols-[1fr_220px]">
              <div className="relative min-w-0">
                <Search
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                />

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search name, email or message..."
                  className="w-full min-w-0 rounded-xl border border-white/10 bg-black/40 py-3 pl-11 pr-3 text-sm text-white outline-none focus:border-[#D4AF37] sm:pr-4"
                />
              </div>

              <select
                value={emailFilter}
                onChange={(e) => setEmailFilter(e.target.value)}
                className="w-full min-w-0 rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none focus:border-[#D4AF37]"
              >
                <option value="">All Email Providers</option>
                <option value="@gmail.com">@gmail.com</option>
                <option value="@yahoo.com">@yahoo.com</option>
                <option value="@outlook.com">@outlook.com</option>
                <option value="@hotmail.com">@hotmail.com</option>
              </select>
            </div>

            <p className="text-sm text-gray-500">
              Showing {filteredMessages.length} of {messages.length} messages
            </p>

            {/* Loading / Error / Empty / Messages */}
            {loading ? (
              <p className="py-10 text-center text-gray-400">
                Loading messages...
              </p>
            ) : error ? (
              <p className="break-words rounded-xl bg-red-500/10 p-5 text-red-400">
                {error}
              </p>
            ) : filteredMessages.length === 0 ? (
              <p className="py-10 text-center text-gray-400">
                No matching messages found.
              </p>
            ) : (
              <div className="space-y-4">
                {filteredMessages.map((item) => (
                  <article
                    key={item.id}
                    className="min-w-0 rounded-xl border border-white/10 bg-black/40 p-4 sm:p-5"
                  >
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                      <h3 className="break-all font-semibold text-[#D4AF37]">
                        {item.name}
                      </h3>

                      <span className="text-xs text-gray-500">
                        {new Date(item.created_at).toLocaleString()}
                      </span>
                    </div>

                    <a
                      href={`mailto:${item.email}`}
                      className="mt-2 inline-block break-all text-sm text-blue-400 hover:underline"
                    >
                      {item.email}
                    </a>

                    <p className="mt-4 whitespace-pre-wrap break-words text-sm leading-7 text-gray-300 sm:text-base">
                      {item.message.length > 180
                        ? `${item.message.slice(0, 180)}...`
                        : item.message}
                    </p>

                    <div className="mt-5 flex flex-col justify-end gap-3 sm:flex-row">
                      <button
                        onClick={() => setSelectedMessage(item)}
                        className="flex items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/30 px-4 py-2 text-sm text-[#D4AF37] transition hover:bg-[#D4AF37]/10"
                      >
                        <Eye size={16} />
                        View Details
                      </button>

                      <button
                        onClick={() => void handleDelete(item.id)}
                        disabled={deletingId !== null}
                        className="flex items-center justify-center gap-2 rounded-lg border border-red-500/30 px-4 py-2 text-sm text-red-400 transition hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <Trash2 size={16} />
                        {deletingId === item.id
                          ? "Deleting..."
                          : "Delete"}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Message Details Popup */}
      {selectedMessage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-4"
          onClick={() => setSelectedMessage(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="message-details-title"
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#D4AF37]/30 bg-[#111] p-4 shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between gap-3">
              <h2
                id="message-details-title"
                className="text-xl font-bold text-[#D4AF37] sm:text-2xl"
              >
                Message Details
              </h2>

              <button
                onClick={() => setSelectedMessage(null)}
                aria-label="Close details"
                className="shrink-0 rounded-lg p-2 text-gray-400 transition hover:bg-white/10 hover:text-white"
              >
                <X size={22} />
              </button>
            </div>

            <div className="space-y-5">
              <div>
                <p className="text-sm text-gray-500">Sender Name</p>
                <p className="mt-1 break-words font-semibold">
                  {selectedMessage.name}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Email Address</p>
                <a
                  href={`mailto:${selectedMessage.email}`}
                  className="mt-1 inline-block break-all text-blue-400 hover:underline"
                >
                  {selectedMessage.email}
                </a>
              </div>

              <div>
                <p className="text-sm text-gray-500">Received At</p>
                <p className="mt-1 text-sm text-gray-300">
                  {new Date(
                    selectedMessage.created_at
                  ).toLocaleString()}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Full Message</p>

                <div className="mt-2 break-words rounded-xl border border-white/10 bg-black/40 p-4 text-sm leading-7 text-gray-300 whitespace-pre-wrap sm:p-5 sm:text-base">
                  {selectedMessage.message}
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-col justify-end gap-3 sm:flex-row">
              <a
                href={`mailto:${selectedMessage.email}?subject=${encodeURIComponent(
                  "Re: Your Portfolio Message"
                )}`}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-3 text-sm font-semibold text-black transition hover:bg-[#e5c45b]"
              >
                <Reply size={18} />
                Reply via Email
              </a>

              <button
                onClick={() => setSelectedMessage(null)}
                className="rounded-xl border border-white/10 px-5 py-3 text-sm text-gray-300 transition hover:bg-white/10"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
