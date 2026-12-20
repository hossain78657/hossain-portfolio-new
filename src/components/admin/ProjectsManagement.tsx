
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import {
  Plus,
  Pencil,
  Trash2,
  Save,
  X,
  RefreshCw,
  Eye,
  EyeOff,
} from "lucide-react";

type Project = {
  id: string;
  title: string;
  category: string | null;
  description: string | null;
  tech: string[] | null;
  icon: string | null;
  github_url: string | null;
  sort_order: number;
  is_active: boolean;
};

const emptyForm = {
  title: "",
  category: "",
  description: "",
  tech: "",
  icon: "Code2",
  github_url: "",
  sort_order: 0,
  is_active: true,
};

export default function ProjectsManagement() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadProjects = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .order("sort_order", { ascending: true });

    if (error) {
      alert(error.message);
    } else {
      setProjects((data ?? []) as Project[]);
    }

    setLoading(false);
  };

  useEffect(() => {
    let cancelled = false;

    const fetchProjects = async () => {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .order("sort_order", { ascending: true });

      if (cancelled) return;

      if (error) {
        console.error(error.message);
      } else {
        setProjects((data ?? []) as Project[]);
      }

      setLoading(false);
    };

    fetchProjects();

    return () => {
      cancelled = true;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.title.trim()) {
      alert("Project title is required.");
      return;
    }

    setSaving(true);

    const projectData = {
      title: form.title.trim(),
      category: form.category.trim(),
      description: form.description.trim(),
      tech: form.tech
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      icon: form.icon,
      github_url: form.github_url.trim() || null,
      sort_order: Number(form.sort_order),
      is_active: form.is_active,
    };

    const result = editingId
      ? await supabase
          .from("projects")
          .update(projectData)
          .eq("id", editingId)
      : await supabase.from("projects").insert(projectData);

    if (result.error) {
      alert(result.error.message);
    } else {
      alert(editingId ? "Project updated successfully!" : "Project added successfully!");
      setForm(emptyForm);
      setEditingId(null);
      setShowForm(false);
      await loadProjects();
    }

    setSaving(false);
  };

  const handleEdit = (project: Project) => {
    setForm({
      title: project.title,
      category: project.category ?? "",
      description: project.description ?? "",
      tech: (project.tech ?? []).join(", "),
      icon: project.icon ?? "Code2",
      github_url: project.github_url ?? "",
      sort_order: project.sort_order ?? 0,
      is_active: project.is_active,
    });

    setEditingId(project.id);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this project?")) return;

    const { error } = await supabase
      .from("projects")
      .delete()
      .eq("id", id);

    if (error) {
      alert(error.message);
    } else {
      await loadProjects();
    }
  };

  const toggleActive = async (project: Project) => {
    const { error } = await supabase
      .from("projects")
      .update({ is_active: !project.is_active })
      .eq("id", project.id);

    if (error) {
      alert(error.message);
    } else {
      await loadProjects();
    }
  };

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none focus:border-yellow-500";

  return (
    <div className="space-y-6 text-white">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">Projects Management</h2>
          <p className="mt-1 text-sm text-gray-400">
            Add, edit and manage your portfolio projects.
          </p>
        </div>

        <button
          onClick={() => {
            setForm(emptyForm);
            setEditingId(null);
            setShowForm(!showForm);
          }}
          className="flex items-center gap-2 rounded-xl bg-yellow-500 px-5 py-3 font-semibold text-black transition hover:bg-yellow-400"
        >
          {showForm ? <X size={18} /> : <Plus size={18} />}
          {showForm ? "Close Form" : "Add Project"}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-white/10 bg-white/5 p-6"
        >
          <h3 className="text-xl font-semibold">
            {editingId ? "Edit Project" : "Add New Project"}
          </h3>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Project Title *
              </label>
              <input
                className={inputClass}
                value={form.title}
                onChange={(e) =>
                  setForm({ ...form, title: e.target.value })
                }
                placeholder="Project name"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Category
              </label>
              <input
                className={inputClass}
                value={form.category}
                onChange={(e) =>
                  setForm({ ...form, category: e.target.value })
                }
                placeholder="E-commerce Website"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Technology (comma separated)
              </label>
              <input
                className={inputClass}
                value={form.tech}
                onChange={(e) =>
                  setForm({ ...form, tech: e.target.value })
                }
                placeholder="Next.js, TypeScript, Tailwind CSS"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Icon
              </label>
              <select
                className={inputClass}
                value={form.icon}
                onChange={(e) =>
                  setForm({ ...form, icon: e.target.value })
                }
              >
                <option value="Code2">Code2</option>
                <option value="ShoppingBag">ShoppingBag</option>
                <option value="Users">Users</option>
                <option value="CheckSquare">CheckSquare</option>
                <option value="BookOpen">BookOpen</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm text-gray-300">
                GitHub URL
              </label>
              <input
                className={inputClass}
                value={form.github_url}
                onChange={(e) =>
                  setForm({ ...form, github_url: e.target.value })
                }
                placeholder="https://github.com/username"
                type="url"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Sort Order
              </label>
              <input
                className={inputClass}
                type="number"
                value={form.sort_order}
                onChange={(e) =>
                  setForm({ ...form, sort_order: Number(e.target.value) })
                }
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Description
            </label>
            <textarea
              className={inputClass}
              rows={4}
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              placeholder="Write project description..."
            />
          </div>

          <label className="flex items-center gap-3 text-sm text-gray-300">
            <input
              type="checkbox"
              checked={form.is_active}
              onChange={(e) =>
                setForm({ ...form, is_active: e.target.checked })
              }
            />
            Show this project on website
          </label>

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={saving}
              className="flex items-center gap-2 rounded-xl bg-yellow-500 px-6 py-3 font-semibold text-black disabled:opacity-50"
            >
              <Save size={18} />
              {saving ? "Saving..." : editingId ? "Update Project" : "Save Project"}
            </button>

            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                setEditingId(null);
                setForm(emptyForm);
              }}
              className="rounded-xl border border-white/20 px-6 py-3"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-400">
          Total Projects: {projects.length}
        </p>

        <button
          onClick={loadProjects}
          className="flex items-center gap-2 text-sm text-yellow-400"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {loading ? (
        <p className="py-10 text-center text-gray-400">Loading projects...</p>
      ) : projects.length === 0 ? (
        <p className="rounded-xl border border-white/10 p-8 text-center text-gray-400">
          No projects found. Add your first project.
        </p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project) => (
            <div
              key={project.id}
              className="rounded-2xl border border-white/10 bg-white/5 p-5"
            >
              <div className="mb-4 flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold">{project.title}</h3>
                  <p className="mt-1 text-sm text-yellow-400">
                    {project.category}
                  </p>
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs ${
                    project.is_active
                      ? "bg-green-500/10 text-green-400"
                      : "bg-gray-500/10 text-gray-400"
                  }`}
                >
                  {project.is_active ? "Active" : "Hidden"}
                </span>
              </div>

              <p className="mb-4 line-clamp-3 text-sm leading-7 text-gray-400">
                {project.description}
              </p>

              <div className="mb-5 flex flex-wrap gap-2">
                {(project.tech ?? []).map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 px-3 py-1 text-xs text-gray-300"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 border-t border-white/10 pt-4">
                <button
                  onClick={() => handleEdit(project)}
                  className="flex items-center gap-2 rounded-lg bg-blue-500/10 px-3 py-2 text-sm text-blue-400"
                >
                  <Pencil size={15} />
                  Edit
                </button>

                <button
                  onClick={() => toggleActive(project)}
                  className="flex items-center gap-2 rounded-lg bg-yellow-500/10 px-3 py-2 text-sm text-yellow-400"
                >
                  {project.is_active ? <EyeOff size={15} /> : <Eye size={15} />}
                  {project.is_active ? "Hide" : "Show"}
                </button>

                <button
                  onClick={() => handleDelete(project.id)}
                  className="flex items-center gap-2 rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-400"
                >
                  <Trash2 size={15} />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
