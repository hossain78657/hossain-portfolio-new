
"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { supabase } from "@/lib/supabase";
import {
  Plus,
  Pencil,
  Trash2,
  RefreshCw,
  Eye,
  EyeOff,
  X,
  Save,
} from "lucide-react";

type BlogPost = {
  id: string;
  slug: string;
  title: string;
  category: string | null;
  description: string | null;
  content: string | null;
  icon: string | null;
  post_type: string | null;
  sort_order: number;
  is_published: boolean;
  created_at: string;
};

const initialForm = {
  title: "",
  slug: "",
  category: "Web Development",
  description: "",
  content: "",
  icon: "Code2",
  post_type: "Learning Article",
  sort_order: "0",
};

export default function BlogManagement() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(initialForm);

  const loadPosts = useCallback(async () => {
    setLoading(true);
    setError("");

    const { data, error } = await supabase
      .from("blog_posts")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error) {
      setError(error.message);
    } else {
      setPosts(data ?? []);
    }

    setLoading(false);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      void loadPosts();
    }, 0);

    return () => clearTimeout(timer);
  }, [loadPosts]);

  const updateField = (field: keyof typeof initialForm, value: string) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    if (field === "title" && !editingId) {
      setForm((previous) => ({
        ...previous,
        title: value,
        slug: value
          .toLowerCase()
          .trim()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, ""),
      }));
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setForm(initialForm);
    setError("");
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    const postData = {
      title: form.title.trim(),
      slug: form.slug
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9-]+/g, "-")
        .replace(/^-|-$/g, ""),
      category: form.category.trim(),
      description: form.description.trim(),
      content: form.content.trim(),
      icon: form.icon,
      post_type: form.post_type,
      sort_order: Number(form.sort_order) || 0,
      updated_at: new Date().toISOString(),
    };

    if (!postData.title || !postData.slug) {
      setError("Title and slug are required.");
      setSaving(false);
      return;
    }

    const result = editingId
      ? await supabase
          .from("blog_posts")
          .update(postData)
          .eq("id", editingId)
      : await supabase.from("blog_posts").insert(postData);

    if (result.error) {
      setError(result.error.message);
    } else {
      resetForm();
      await loadPosts();
    }

    setSaving(false);
  };

  const handleEdit = (post: BlogPost) => {
    setEditingId(post.id);

    setForm({
      title: post.title,
      slug: post.slug,
      category: post.category || "Web Development",
      description: post.description || "",
      content: post.content || "",
      icon: post.icon || "Code2",
      post_type: post.post_type || "Learning Article",
      sort_order: String(post.sort_order ?? 0),
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this blog post?")) {
      return;
    }

    setError("");

    const { error } = await supabase
      .from("blog_posts")
      .delete()
      .eq("id", id);

    if (error) {
      setError(error.message);
    } else {
      setPosts((previous) => previous.filter((post) => post.id !== id));

      if (editingId === id) resetForm();
    }
  };

  const togglePublish = async (post: BlogPost) => {
    setError("");

    const { error } = await supabase
      .from("blog_posts")
      .update({
        is_published: !post.is_published,
        updated_at: new Date().toISOString(),
      })
      .eq("id", post.id);

    if (error) {
      setError(error.message);
    } else {
      setPosts((previous) =>
        previous.map((item) =>
          item.id === post.id
            ? { ...item, is_published: !item.is_published }
            : item
        )
      );
    }
  };

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none transition focus:border-[#D4AF37]";

  return (
    <section className="space-y-6">
      {/* Form */}
      <div className="rounded-2xl border border-white/10 bg-[#111] p-5 sm:p-7">
        <div className="mb-6">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#D4AF37]">
            Blog Content
          </p>

          <h2 className="text-2xl font-bold">
            {editingId ? "Edit Blog Post" : "Add New Blog Post"}
          </h2>

          <p className="mt-2 text-sm text-gray-400">
            Create and manage your portfolio articles.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Post Title *
            </label>

            <input
              value={form.title}
              onChange={(e) => updateField("title", e.target.value)}
              placeholder="Getting Started with Next.js"
              className={inputClass}
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-300">
              URL Slug *
            </label>

            <input
              value={form.slug}
              onChange={(e) => updateField("slug", e.target.value)}
              placeholder="getting-started-with-nextjs"
              className={inputClass}
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Category
            </label>

            <input
              value={form.category}
              onChange={(e) => updateField("category", e.target.value)}
              placeholder="Web Development"
              className={inputClass}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Article Type
            </label>

            <select
              value={form.post_type}
              onChange={(e) => updateField("post_type", e.target.value)}
              className={inputClass}
            >
              <option>Learning Article</option>
              <option>Personal Article</option>
              <option>Tutorial</option>
              <option>Developer Tips</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Icon
            </label>

            <select
              value={form.icon}
              onChange={(e) => updateField("icon", e.target.value)}
              className={inputClass}
            >
              <option value="Code2">Code</option>
              <option value="BookOpen">Book</option>
              <option value="Lightbulb">Lightbulb</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Display Order
            </label>

            <input
              type="number"
              value={form.sort_order}
              onChange={(e) => updateField("sort_order", e.target.value)}
              className={inputClass}
            />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-2 block text-sm text-gray-300">
              Short Description
            </label>

            <textarea
              value={form.description}
              onChange={(e) => updateField("description", e.target.value)}
              rows={3}
              placeholder="Write a short description..."
              className={inputClass}
            />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-2 block text-sm text-gray-300">
              Article Content
            </label>

            <textarea
              value={form.content}
              onChange={(e) => updateField("content", e.target.value)}
              rows={10}
              placeholder="Write your complete blog article here..."
              className={inputClass}
            />
          </div>

          {error && (
            <p className="break-words rounded-xl bg-red-500/10 p-3 text-sm text-red-400 sm:col-span-2">
              {error}
            </p>
          )}

          <div className="flex flex-wrap gap-3 sm:col-span-2">
            <button
              type="submit"
              disabled={saving}
              className="flex items-center gap-2 rounded-xl bg-[#D4AF37] px-6 py-3 font-semibold text-black transition hover:bg-[#e5c45b] disabled:opacity-50"
            >
              {editingId ? <Save size={18} /> : <Plus size={18} />}
              {saving ? "Saving..." : editingId ? "Update Post" : "Add Post"}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="flex items-center gap-2 rounded-xl border border-white/10 px-5 py-3 text-gray-300 hover:bg-white/10"
              >
                <X size={18} />
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Posts List */}
      <div className="rounded-2xl border border-white/10 bg-[#111] p-5 sm:p-7">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold">All Blog Posts</h2>
            <p className="mt-1 text-sm text-gray-500">
              {posts.length} posts in your database
            </p>
          </div>

          <button
            onClick={() => void loadPosts()}
            disabled={loading}
            className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm hover:border-[#D4AF37]"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        {loading ? (
          <p className="py-10 text-center text-gray-400">
            Loading blog posts...
          </p>
        ) : posts.length === 0 ? (
          <p className="py-10 text-center text-gray-400">
            No blog posts found. Add your first post above.
          </p>
        ) : (
          <div className="space-y-4">
            {posts.map((post) => (
              <article
                key={post.id}
                className="rounded-xl border border-white/10 bg-black/40 p-4 sm:p-5"
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div className="min-w-0">
                    <h3 className="break-words text-lg font-semibold text-[#D4AF37]">
                      {post.title}
                    </h3>

                    <p className="mt-2 break-all text-xs text-gray-500">
                      /blog/{post.slug}
                    </p>

                    <p className="mt-3 text-sm leading-7 text-gray-400">
                      {post.description || "No description added."}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-2 text-xs">
                      <span className="rounded-full bg-[#D4AF37]/10 px-3 py-1 text-[#D4AF37]">
                        {post.category}
                      </span>

                      <span
                        className={`rounded-full px-3 py-1 ${
                          post.is_published
                            ? "bg-green-500/10 text-green-400"
                            : "bg-orange-500/10 text-orange-400"
                        }`}
                      >
                        {post.is_published ? "Published" : "Draft"}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => void togglePublish(post)}
                      className="flex items-center gap-2 rounded-lg border border-green-500/30 px-3 py-2 text-xs text-green-400 hover:bg-green-500/10"
                    >
                      {post.is_published ? (
                        <EyeOff size={15} />
                      ) : (
                        <Eye size={15} />
                      )}
                      {post.is_published ? "Hide" : "Publish"}
                    </button>

                    <button
                      onClick={() => handleEdit(post)}
                      className="flex items-center gap-2 rounded-lg border border-[#D4AF37]/30 px-3 py-2 text-xs text-[#D4AF37] hover:bg-[#D4AF37]/10"
                    >
                      <Pencil size={15} />
                      Edit
                    </button>

                    <button
                      onClick={() => void handleDelete(post.id)}
                      className="flex items-center gap-2 rounded-lg border border-red-500/30 px-3 py-2 text-xs text-red-400 hover:bg-red-500/10"
                    >
                      <Trash2 size={15} />
                      Delete
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
