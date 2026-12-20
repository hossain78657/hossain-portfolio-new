
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Plus, Trash2, Save, RefreshCw, Pencil, X } from "lucide-react";

type Experience = {
  id: string;
  company: string;
  job_title: string;
  employment_type: string;
  start_date: string;
  end_date: string | null;
  is_current: boolean;
  description: string;
};

const emptyForm = {
  company: "",
  job_title: "",
  employment_type: "Full-time",
  start_date: "",
  end_date: "",
  is_current: false,
  description: "",
};

const inputClass =
  "w-full rounded-xl border border-white/10 bg-[#111] px-4 py-3 text-white outline-none focus:border-[#D4AF37]";

export default function ExperienceManagement() {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [form, setForm] = useState({ ...emptyForm });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadExperiences() {
      const { data, error } = await supabase
        .from("experiences")
        .select("*")
        .order("start_date", { ascending: false });

      if (cancelled) return;

      if (error) {
        setMessage(error.message);
      } else {
        setExperiences((data ?? []) as Experience[]);
      }

      setLoading(false);
    }

    loadExperiences();

    return () => {
      cancelled = true;
    };
  }, []);

  function updateField(
    field: keyof typeof emptyForm,
    value: string | boolean
  ) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function resetForm() {
    setForm({ ...emptyForm });
    setEditingId(null);
  }

  async function saveExperience() {
    if (!form.company.trim() || !form.job_title.trim()) {
      setMessage("Company and Job Title are required.");
      return;
    }

    setSaving(true);
    setMessage("");

    const payload = {
      ...form,
      company: form.company.trim(),
      job_title: form.job_title.trim(),
      end_date: form.is_current || !form.end_date ? null : form.end_date,
    };

    const result = editingId
      ? await supabase.from("experiences").update(payload).eq("id", editingId)
      : await supabase.from("experiences").insert(payload);

    if (result.error) {
      setMessage("Error: " + result.error.message);
    } else {
      setMessage("Experience saved successfully!");
      resetForm();

      const { data } = await supabase
        .from("experiences")
        .select("*")
        .order("start_date", { ascending: false });

      setExperiences((data ?? []) as Experience[]);
    }

    setSaving(false);
  }

  function editExperience(item: Experience) {
    setForm({
      company: item.company,
      job_title: item.job_title,
      employment_type: item.employment_type ?? "Full-time",
      start_date: item.start_date ?? "",
      end_date: item.end_date ?? "",
      is_current: item.is_current ?? false,
      description: item.description ?? "",
    });

    setEditingId(item.id);
    setMessage("");
  }

  async function deleteExperience(id: string) {
    if (!window.confirm("Are you sure you want to delete this experience?")) {
      return;
    }

    const { error } = await supabase
      .from("experiences")
      .delete()
      .eq("id", id);

    if (error) {
      setMessage("Error: " + error.message);
    } else {
      setExperiences((prev) => prev.filter((item) => item.id !== id));
      setMessage("Experience deleted successfully!");

      if (editingId === id) resetForm();
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-gray-400">
        <RefreshCw className="mr-2 animate-spin" size={20} />
        Loading Experiences...
      </div>
    );
  }

  return (
    <div className="space-y-8 rounded-2xl border border-white/10 bg-[#0b0b0b] p-5 text-white md:p-8">
      <div>
        <h2 className="text-2xl font-bold text-[#D4AF37]">
          Experience Management
        </h2>
        <p className="mt-2 text-sm text-gray-400">
          Add and manage your work experience.
        </p>
      </div>

      <div className="space-y-5 rounded-xl border border-white/10 bg-[#111] p-5">
        <h3 className="text-lg font-semibold">
          {editingId ? "Edit Experience" : "Add New Experience"}
        </h3>

        <div>
          <label className="mb-2 block text-sm text-gray-300">
            Company / Organization
          </label>
          <input
            className={inputClass}
            value={form.company}
            onChange={(e) => updateField("company", e.target.value)}
            placeholder="Company name"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm text-gray-300">
            Job Title
          </label>
          <input
            className={inputClass}
            value={form.job_title}
            onChange={(e) => updateField("job_title", e.target.value)}
            placeholder="Frontend Developer"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm text-gray-300">
            Employment Type
          </label>
          <select
            className={inputClass}
            value={form.employment_type}
            onChange={(e) =>
              updateField("employment_type", e.target.value)
            }
          >
            <option>Full-time</option>
            <option>Part-time</option>
            <option>Freelance</option>
            <option>Internship</option>
            <option>Contract</option>
            <option>Self-employed</option>
          </select>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Start Date
            </label>
            <input
              type="date"
              className={inputClass}
              value={form.start_date}
              onChange={(e) => updateField("start_date", e.target.value)}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-300">
              End Date
            </label>
            <input
              type="date"
              className={inputClass}
              value={form.end_date}
              disabled={form.is_current}
              onChange={(e) => updateField("end_date", e.target.value)}
            />
          </div>
        </div>

        <label className="flex items-center gap-3 text-sm text-gray-300">
          <input
            type="checkbox"
            checked={form.is_current}
            onChange={(e) => {
              updateField("is_current", e.target.checked);
              if (e.target.checked) updateField("end_date", "");
            }}
            className="h-4 w-4 accent-[#D4AF37]"
          />
          I currently work here
        </label>

        <div>
          <label className="mb-2 block text-sm text-gray-300">
            Description
          </label>
          <textarea
            rows={4}
            className={inputClass}
            value={form.description}
            onChange={(e) => updateField("description", e.target.value)}
            placeholder="Describe your responsibilities and achievements..."
          />
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={saveExperience}
            disabled={saving}
            className="flex items-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-3 font-bold text-black disabled:opacity-50"
          >
            {saving ? (
              <RefreshCw className="animate-spin" size={18} />
            ) : (
              <Save size={18} />
            )}
            {saving ? "Saving..." : editingId ? "Update Experience" : "Add Experience"}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="flex items-center gap-2 rounded-xl border border-white/20 px-5 py-3"
            >
              <X size={18} /> Cancel
            </button>
          )}
        </div>

        {message && (
          <p className="text-sm text-[#D4AF37]" role="status">
            {message}
          </p>
        )}
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold">
          Your Experiences ({experiences.length})
        </h3>

        {experiences.length === 0 ? (
          <p className="rounded-xl border border-dashed border-white/20 p-6 text-center text-gray-500">
            No experiences added yet.
          </p>
        ) : (
          experiences.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-white/10 bg-[#111] p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h4 className="text-lg font-bold text-[#D4AF37]">
                    {item.job_title}
                  </h4>
                  <p className="mt-1 text-white">{item.company}</p>
                  <p className="mt-1 text-sm text-gray-400">
                    {item.employment_type} · {item.start_date || "Date not set"}
                    {" – "}
                    {item.is_current ? "Present" : item.end_date || "Present"}
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => editExperience(item)}
                    className="rounded-lg border border-white/10 p-2 text-[#D4AF37]"
                    aria-label="Edit experience"
                  >
                    <Pencil size={18} />
                  </button>

                  <button
                    type="button"
                    onClick={() => deleteExperience(item.id)}
                    className="rounded-lg border border-white/10 p-2 text-red-400"
                    aria-label="Delete experience"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>

              {item.description && (
                <p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-gray-400">
                  {item.description}
                </p>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
