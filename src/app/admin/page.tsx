
"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

import AboutManagement from "@/components/admin/AboutManagement";
import ExperienceManagement from "@/components/admin/ExperienceManagement";
import ServicesManagement from "@/components/admin/ServicesManagement";
import ProjectsManagement from "@/components/admin/ProjectsManagement";
import BlogManagement from "@/components/admin/BlogManagement";

import {
  LogOut,
  MessageSquare,
  RefreshCw,
  Trash2,
  Search,
  Eye,
  X,
  Reply,
  Code2,
  Plus,
  Pencil,
  Layers,
  Database,
  BriefcaseBusiness,
  BookOpen,
} from "lucide-react";

type ContactMessage = {
  id: string;
  name: string;
  email: string;
  message: string;
  created_at: string;
};

type Skill = {
  id: string;
  name: string;
  category: string;
  level: string | null;
  sort_order: number;
  is_active: boolean;
};

const categories = [
  { value: "Frontend", label: "Frontend", icon: Code2 },
  { value: "Backend", label: "Backend", icon: Database },
  { value: "Others", label: "Others", icon: Layers },
];

type Tab =
  | "messages"
  | "skills"
  | "about"
  | "experience"
  | "services"
  | "projects"
  | "blog";

export default function AdminDashboard() {
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<Tab>("messages");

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

  const [skills, setSkills] = useState<Skill[]>([]);
  const [skillsLoading, setSkillsLoading] = useState(false);
  const [skillError, setSkillError] = useState("");
  const [savingSkill, setSavingSkill] = useState(false);
  const [editingSkill, setEditingSkill] = useState<string | null>(null);
  const [skillName, setSkillName] = useState("");
  const [skillCategory, setSkillCategory] = useState("Frontend");
  const [skillLevel, setSkillLevel] = useState("Learning");
  const [skillOrder, setSkillOrder] = useState("0");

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
        const hasPreviousMessages = knownMessageIds.current.size > 0;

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

  const loadSkills = useCallback(async () => {
    setSkillsLoading(true);
    setSkillError("");

    const { data, error } = await supabase
      .from("skills")
      .select("*")
      .order("sort_order", { ascending: true });

    if (error) {
      setSkillError(error.message);
    } else {
      setSkills(data ?? []);
    }

    setSkillsLoading(false);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      void loadMessages();
      void loadSkills();
    }, 0);

    const poller = setInterval(() => {
      void loadMessages(false);
    }, 15000);

    return () => {
      clearTimeout(timer);
      clearInterval(poller);
    };
  }, [loadMessages, loadSkills]);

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

  const resetSkillForm = () => {
    setEditingSkill(null);
    setSkillName("");
    setSkillCategory("Frontend");
    setSkillLevel("Learning");
    setSkillOrder("0");
  };

  const handleSkillSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!skillName.trim()) {
      setSkillError("Please enter a skill name.");
      return;
    }

    setSavingSkill(true);
    setSkillError("");

    const skillData = {
      name: skillName.trim(),
      category: skillCategory,
      level: skillLevel,
      sort_order: Number(skillOrder) || 0,
      is_active: true,
    };

    const result = editingSkill
      ? await supabase
          .from("skills")
          .update(skillData)
          .eq("id", editingSkill)
      : await supabase.from("skills").insert(skillData);

    if (result.error) {
      setSkillError(result.error.message);
    } else {
      resetSkillForm();
      await loadSkills();
    }

    setSavingSkill(false);
  };

  const handleEditSkill = (skill: Skill) => {
    setEditingSkill(skill.id);
    setSkillName(skill.name);
    setSkillCategory(skill.category);
    setSkillLevel(skill.level || "Learning");
    setSkillOrder(String(skill.sort_order ?? 0));

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDeleteSkill = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this skill?")) {
      return;
    }

    setSkillError("");

    const { error } = await supabase
      .from("skills")
      .delete()
      .eq("id", id);

    if (error) {
      setSkillError(error.message);
    } else {
      setSkills((previous) =>
        previous.filter((skill) => skill.id !== id)
      );

      if (editingSkill === id) resetSkillForm();
    }
  };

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

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none focus:border-[#D4AF37]";

  const tabClass = (tab: Tab) =>
    `flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition ${
      activeTab === tab
        ? "bg-[#D4AF37] text-black"
        : "border border-white/10 bg-[#111] text-gray-300"
    }`;

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#080808] px-3 py-6 text-white sm:px-5 sm:py-10">
      <div className="mx-auto w-full max-w-7xl">

        {/* Header */}
        <header className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm text-[#D4AF37]">
              HOSSAIN AHMAD
            </p>

            <h1 className="text-2xl font-bold sm:text-4xl">
              Admin <span className="text-[#D4AF37]">Dashboard</span>
            </h1>

            <p className="mt-2 text-sm text-gray-400">
              Manage your portfolio content.
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 rounded-xl border border-red-500/30 px-5 py-3 text-red-400 transition hover:bg-red-500/10"
          >
            <LogOut size={18} />
            Logout
          </button>
        </header>

        {/* Dashboard Tabs */}
        <div className="mb-8 flex flex-wrap gap-3">
          <button
            onClick={() => setActiveTab("messages")}
            className={tabClass("messages")}
          >
            <MessageSquare size={18} />
            Messages
          </button>

          <button
            onClick={() => setActiveTab("skills")}
            className={tabClass("skills")}
          >
            <Code2 size={18} />
            Skills Management
          </button>

          <button
            onClick={() => setActiveTab("about")}
            className={tabClass("about")}
          >
            <Layers size={18} />
            About Management
          </button>

          <button
            onClick={() => setActiveTab("experience")}
            className={tabClass("experience")}
          >
            <BriefcaseBusiness size={18} />
            Experience Management
          </button>

          <button
            onClick={() => setActiveTab("services")}
            className={tabClass("services")}
          >
            <BriefcaseBusiness size={18} />
            Services Management
          </button>

          <button
            onClick={() => setActiveTab("projects")}
            className={tabClass("projects")}
          >
            <Code2 size={18} />
            Projects Management
          </button>

          <button
            onClick={() => setActiveTab("blog")}
            className={tabClass("blog")}
          >
            <BookOpen size={18} />
            Blog Management
          </button>
        </div>

        {/* Messages Section */}
        {activeTab === "messages" && (
          <>
            {newMessageAlert && (
              <div className="mb-6 flex items-center justify-between rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 p-4">
                <p className="text-sm text-[#D4AF37]">
                  🔔 You have received a new message!
                </p>

                <button
                  onClick={() => setNewMessageAlert(false)}
                  aria-label="Dismiss notification"
                >
                  <X size={20} />
                </button>
              </div>
            )}

            <section className="mb-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
              {[
                { label: "Total Messages", value: messages.length },
                { label: "Today's Messages", value: todayMessages },
                { label: "Total Skills", value: skills.length },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/10 bg-[#111] p-6"
                >
                  <p className="mb-4 text-sm text-gray-400">
                    {stat.label}
                  </p>

                  <h2 className="text-3xl font-bold text-[#D4AF37]">
                    {stat.value}
                  </h2>
                </div>
              ))}
            </section>

            <section className="overflow-hidden rounded-2xl border border-white/10 bg-[#111]">
              <div className="flex flex-col justify-between gap-4 border-b border-white/10 p-4 sm:flex-row sm:items-center sm:p-6">
                <div>
                  <h2 className="text-xl font-semibold">
                    Contact Messages
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Messages received from your portfolio.
                  </p>
                </div>

                <button
                  onClick={() => void loadMessages()}
                  disabled={loading}
                  className="flex items-center justify-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm hover:border-[#D4AF37] disabled:opacity-50"
                >
                  <RefreshCw size={16} />
                  Refresh
                </button>
              </div>

              <div className="space-y-4 p-4 sm:p-6">
                <div className="grid gap-3 md:grid-cols-[1fr_220px]">
                  <div className="relative">
                    <Search
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                    />

                    <input
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search name, email or message..."
                      className={`${inputClass} pl-11`}
                    />
                  </div>

                  <select
                    value={emailFilter}
                    onChange={(e) => setEmailFilter(e.target.value)}
                    className={inputClass}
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
                        className="rounded-xl border border-white/10 bg-black/40 p-4 sm:p-5"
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

                        <p className="mt-4 whitespace-pre-wrap break-words text-sm leading-7 text-gray-300">
                          {item.message.length > 180
                            ? `${item.message.slice(0, 180)}...`
                            : item.message}
                        </p>

                        <div className="mt-5 flex flex-col justify-end gap-3 sm:flex-row">
                          <button
                            onClick={() => setSelectedMessage(item)}
                            className="flex items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/30 px-4 py-2 text-sm text-[#D4AF37] hover:bg-[#D4AF37]/10"
                          >
                            <Eye size={16} />
                            View Details
                          </button>

                          <button
                            onClick={() => void handleDelete(item.id)}
                            disabled={deletingId !== null}
                            className="flex items-center justify-center gap-2 rounded-lg border border-red-500/30 px-4 py-2 text-sm text-red-400 hover:bg-red-500/10 disabled:opacity-50"
                          >
                            <Trash2 size={16} />
                            {deletingId === item.id ? "Deleting..." : "Delete"}
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            </section>
          </>
        )}

        {/* Skills Management */}
        {activeTab === "skills" && (
          <section className="space-y-6">
            <div className="rounded-2xl border border-white/10 bg-[#111] p-5 sm:p-7">
              <div className="mb-6">
                <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#D4AF37]">
                  Portfolio Content
                </p>

                <h2 className="text-2xl font-bold">
                  {editingSkill ? "Edit Skill" : "Add New Skill"}
                </h2>

                <p className="mt-2 text-sm text-gray-400">
                  Add skills to your portfolio categories.
                </p>
              </div>

              <form
                onSubmit={handleSkillSubmit}
                className="grid gap-5 sm:grid-cols-2"
              >
                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    Skill Name
                  </label>

                  <input
                    value={skillName}
                    onChange={(e) => setSkillName(e.target.value)}
                    placeholder="Example: HTML"
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    Category
                  </label>

                  <select
                    value={skillCategory}
                    onChange={(e) => setSkillCategory(e.target.value)}
                    className={inputClass}
                  >
                    {categories.map((category) => (
                      <option key={category.value} value={category.value}>
                        {category.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    Skill Level
                  </label>

                  <select
                    value={skillLevel}
                    onChange={(e) => setSkillLevel(e.target.value)}
                    className={inputClass}
                  >
                    <option>Learning</option>
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                    <option>Expert</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    Display Order
                  </label>

                  <input
                    type="number"
                    value={skillOrder}
                    onChange={(e) => setSkillOrder(e.target.value)}
                    className={inputClass}
                  />
                </div>

                {skillError && (
                  <p className="rounded-xl bg-red-500/10 p-3 text-sm text-red-400 sm:col-span-2">
                    {skillError}
                  </p>
                )}

                <div className="flex flex-wrap gap-3 sm:col-span-2">
                  <button
                    type="submit"
                    disabled={savingSkill}
                    className="flex items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-6 py-3 font-semibold text-black transition hover:bg-[#e5c45b] disabled:opacity-50"
                  >
                    {editingSkill ? <Pencil size={18} /> : <Plus size={18} />}

                    {savingSkill
                      ? "Saving..."
                      : editingSkill
                        ? "Update Skill"
                        : "Add Skill"}
                  </button>

                  {editingSkill && (
                    <button
                      type="button"
                      onClick={resetSkillForm}
                      className="rounded-xl border border-white/10 px-5 py-3 text-gray-300 hover:bg-white/10"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111] p-5 sm:p-7">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-bold">Your Skills</h2>

                  <p className="mt-1 text-sm text-gray-500">
                    {skills.length} skills in your database
                  </p>
                </div>

                <button
                  onClick={() => void loadSkills()}
                  disabled={skillsLoading}
                  className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm hover:border-[#D4AF37]"
                >
                  <RefreshCw size={16} />
                  Refresh
                </button>
              </div>

              {skillError && (
                <p className="mb-4 rounded-xl bg-red-500/10 p-3 text-sm text-red-400">
                  {skillError}
                </p>
              )}

              {skillsLoading ? (
                <p className="py-10 text-center text-gray-400">
                  Loading skills...
                </p>
              ) : skills.length === 0 ? (
                <p className="py-10 text-center text-gray-400">
                  No skills added yet.
                </p>
              ) : (
                <div className="space-y-3">
                  {skills.map((skill) => (
                    <article
                      key={skill.id}
                      className="flex flex-col justify-between gap-4 rounded-xl border border-white/10 bg-black/40 p-4 sm:flex-row sm:items-center"
                    >
                      <div>
                        <h3 className="font-semibold text-white">
                          {skill.name}
                        </h3>

                        <div className="mt-2 flex flex-wrap gap-2 text-xs">
                          <span className="rounded-full bg-[#D4AF37]/10 px-3 py-1 text-[#D4AF37]">
                            {categories.find(
                              (item) => item.value === skill.category
                            )?.label || skill.category}
                          </span>

                          <span className="rounded-full bg-white/10 px-3 py-1 text-gray-300">
                            {skill.level || "Learning"}
                          </span>

                          {!skill.is_active && (
                            <span className="rounded-full bg-red-500/10 px-3 py-1 text-red-400">
                              Hidden
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEditSkill(skill)}
                          className="flex items-center gap-2 rounded-lg border border-[#D4AF37]/30 px-4 py-2 text-sm text-[#D4AF37] hover:bg-[#D4AF37]/10"
                        >
                          <Pencil size={15} />
                          Edit
                        </button>

                        <button
                          onClick={() => void handleDeleteSkill(skill.id)}
                          className="flex items-center gap-2 rounded-lg border border-red-500/30 px-4 py-2 text-sm text-red-400 hover:bg-red-500/10"
                        >
                          <Trash2 size={15} />
                          Delete
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* Other Management Sections */}
        {activeTab === "about" && <AboutManagement />}

        {activeTab === "experience" && <ExperienceManagement />}

        {activeTab === "services" && <ServicesManagement />}

        {activeTab === "projects" && <ProjectsManagement />}

        {activeTab === "blog" && <BlogManagement />}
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
                className="rounded-lg p-2 text-gray-400 hover:bg-white/10 hover:text-white"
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
                  {new Date(selectedMessage.created_at).toLocaleString()}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Full Message</p>

                <div className="mt-2 whitespace-pre-wrap break-words rounded-xl border border-white/10 bg-black/40 p-4 text-sm leading-7 text-gray-300 sm:p-5 sm:text-base">
                  {selectedMessage.message}
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-col justify-end gap-3 sm:flex-row">
              <a
                href={`mailto:${selectedMessage.email}?subject=${encodeURIComponent(
                  "Re: Your Portfolio Message"
                )}`}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-3 text-sm font-semibold text-black hover:bg-[#e5c45b]"
              >
                <Reply size={18} />
                Reply via Email
              </a>

              <button
                onClick={() => setSelectedMessage(null)}
                className="rounded-xl border border-white/10 px-5 py-3 text-sm text-gray-300 hover:bg-white/10"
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
