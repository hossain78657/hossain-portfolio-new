
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Plus, Trash2, Save, RefreshCw } from "lucide-react";

type AboutDetail = {
  title: string;
  description: string;
  icon: string;
};

type AboutContent = {
  eyebrow: string;
  title: string;
  subtitle: string;
  paragraph_one: string;
  paragraph_two: string;
  button_text: string;
  button_link: string;
  details: AboutDetail[];
};

const initialData: AboutContent = {
  eyebrow: "Get To Know Me",
  title: "About Me",
  subtitle: "Passionate About Building Digital Experiences.",
  paragraph_one: "",
  paragraph_two: "",
  button_text: "Let's Work Together",
  button_link: "#contact",
  details: [],
};

const inputClass =
  "w-full rounded-xl border border-white/10 bg-[#111] px-4 py-3 text-white outline-none focus:border-[#D4AF37]";

export default function AboutManagement() {
  const [form, setForm] = useState<AboutContent>(initialData);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  // Load About Content
  useEffect(() => {
    let cancelled = false;

    async function loadAbout() {
      const { data, error } = await supabase
        .from("about_content")
        .select("*")
        .eq("id", 1)
        .maybeSingle();

      if (cancelled) return;

      if (error) {
        setMessage(error.message);
      } else if (data) {
        setForm({
          eyebrow: data.eyebrow ?? "",
          title: data.title ?? "",
          subtitle: data.subtitle ?? "",
          paragraph_one: data.paragraph_one ?? "",
          paragraph_two: data.paragraph_two ?? "",
          button_text: data.button_text ?? "",
          button_link: data.button_link ?? "#contact",
          details: Array.isArray(data.details) ? data.details : [],
        });
      }

      setLoading(false);
    }

    loadAbout();

    return () => {
      cancelled = true;
    };
  }, []);

  // Update Main Fields
  function updateField(
    field: keyof Omit<AboutContent, "details">,
    value: string
  ) {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  }

  // Update About Card
  function updateDetail(
    index: number,
    field: keyof AboutDetail,
    value: string
  ) {
    setForm((prev) => ({
      ...prev,
      details: prev.details.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      ),
    }));
  }

  // Add New Card
  function addDetail() {
    setForm((prev) => ({
      ...prev,
      details: [
        ...prev.details,
        {
          title: "",
          description: "",
          icon: "Code2",
        },
      ],
    }));
  }

  // Remove Card
  function removeDetail(index: number) {
    setForm((prev) => ({
      ...prev,
      details: prev.details.filter((_, i) => i !== index),
    }));
  }

  // Save About Content
  async function saveAbout() {
    setSaving(true);
    setMessage("");

    const { error } = await supabase
      .from("about_content")
      .upsert({
        id: 1,
        ...form,
        updated_at: new Date().toISOString(),
      });

    if (error) {
      setMessage("Error: " + error.message);
    } else {
      setMessage("About section updated successfully!");
    }

    setSaving(false);
  }

  // Loading Screen
  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-gray-400">
        <RefreshCw className="mr-2 animate-spin" size={20} />
        Loading About Content...
      </div>
    );
  }

  return (
    <div className="space-y-8 rounded-2xl border border-white/10 bg-[#0b0b0b] p-5 text-white md:p-8">

      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-[#D4AF37]">
          About Management
        </h2>
        <p className="mt-2 text-sm text-gray-400">
          Manage your website About section from here.
        </p>
      </div>

      {/* Main Content */}
      <div className="space-y-5">
        <h3 className="text-lg font-semibold">Main Content</h3>

        <div>
          <label className="mb-2 block text-sm text-gray-300">
            Eyebrow Text
          </label>
          <input
            className={inputClass}
            value={form.eyebrow}
            onChange={(e) => updateField("eyebrow", e.target.value)}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm text-gray-300">
            Heading
          </label>
          <input
            className={inputClass}
            value={form.title}
            onChange={(e) => updateField("title", e.target.value)}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm text-gray-300">
            Subtitle
          </label>
          <input
            className={inputClass}
            value={form.subtitle}
            onChange={(e) => updateField("subtitle", e.target.value)}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm text-gray-300">
            First Paragraph
          </label>
          <textarea
            rows={4}
            className={inputClass}
            value={form.paragraph_one}
            onChange={(e) =>
              updateField("paragraph_one", e.target.value)
            }
          />
        </div>

        <div>
          <label className="mb-2 block text-sm text-gray-300">
            Second Paragraph
          </label>
          <textarea
            rows={4}
            className={inputClass}
            value={form.paragraph_two}
            onChange={(e) =>
              updateField("paragraph_two", e.target.value)
            }
          />
        </div>
      </div>

      {/* Button Settings */}
      <div className="space-y-5">
        <h3 className="text-lg font-semibold">Button Settings</h3>

        <div>
          <label className="mb-2 block text-sm text-gray-300">
            Button Text
          </label>
          <input
            className={inputClass}
            value={form.button_text}
            onChange={(e) =>
              updateField("button_text", e.target.value)
            }
          />
        </div>

        <div>
          <label className="mb-2 block text-sm text-gray-300">
            Button Link
          </label>
          <input
            className={inputClass}
            value={form.button_link}
            onChange={(e) =>
              updateField("button_link", e.target.value)
            }
          />
        </div>
      </div>

      {/* About Cards */}
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-lg font-semibold">
            About Details Cards
          </h3>

          <button
            type="button"
            onClick={addDetail}
            className="flex items-center gap-2 rounded-xl bg-[#D4AF37] px-4 py-2 text-sm font-semibold text-black"
          >
            <Plus size={17} />
            Add Card
          </button>
        </div>

        {form.details.map((detail, index) => (
          <div
            key={index}
            className="space-y-4 rounded-xl border border-white/10 bg-[#111] p-4"
          >
            <div className="flex items-center justify-between">
              <h4 className="font-semibold text-[#D4AF37]">
                Card {index + 1}
              </h4>

              <button
                type="button"
                onClick={() => removeDetail(index)}
                className="rounded-lg p-2 text-red-400 hover:bg-red-500/10"
                aria-label={`Remove card ${index + 1}`}
              >
                <Trash2 size={18} />
              </button>
            </div>

            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Card Title
              </label>
              <input
                className={inputClass}
                value={detail.title}
                onChange={(e) =>
                  updateDetail(index, "title", e.target.value)
                }
                placeholder="Development"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Description
              </label>
              <textarea
                rows={3}
                className={inputClass}
                value={detail.description}
                onChange={(e) =>
                  updateDetail(index, "description", e.target.value)
                }
                placeholder="Write card description..."
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Icon Name
              </label>
              <input
                className={inputClass}
                value={detail.icon}
                onChange={(e) =>
                  updateDetail(index, "icon", e.target.value)
                }
                placeholder="Code2"
              />
              <p className="mt-1 text-xs text-gray-500">
                Example: Code2, MapPin, Rocket, GraduationCap
              </p>
            </div>
          </div>
        ))}

        {form.details.length === 0 && (
          <p className="rounded-xl border border-dashed border-white/20 p-6 text-center text-sm text-gray-500">
            No About cards added yet.
          </p>
        )}
      </div>

      {/* Save Button */}
      <div className="space-y-4 border-t border-white/10 pt-6">
        {message && (
          <p className="text-sm text-[#D4AF37]" role="status">
            {message}
          </p>
        )}

        <button
          type="button"
          onClick={saveAbout}
          disabled={saving}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-6 py-4 font-bold text-black transition hover:bg-[#e6c65b] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {saving ? (
            <RefreshCw className="animate-spin" size={19} />
          ) : (
            <Save size={19} />
          )}

          {saving ? "Saving..." : "Save About Changes"}
        </button>
      </div>
    </div>
  );
}
