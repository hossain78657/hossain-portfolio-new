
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

type Service = {
  id: string;
  title: string;
  description: string | null;
  icon: string;
  sort_order: number;
  is_active: boolean;
};

const emptyForm = {
  title: "",
  description: "",
  icon: "Globe",
  sort_order: "0",
  is_active: true,
};

const inputClass =
  "w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none focus:border-[#D4AF37]";

export default function ServicesManagement() {
  const [services, setServices] = useState<Service[]>([]);
  const [form, setForm] = useState({ ...emptyForm });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  async function loadServices() {
    setLoading(true);

    const { data, error } = await supabase
      .from("services")
      .select("*")
      .order("sort_order", { ascending: true });

    if (error) {
      setMessage(error.message);
    } else {
      setServices((data ?? []) as Service[]);
    }

    setLoading(false);
  }

  useEffect(() => {
    let cancelled = false;

    async function fetchServices() {
      const { data, error } = await supabase
        .from("services")
        .select("*")
        .order("sort_order", { ascending: true });

      if (cancelled) return;

      if (error) {
        setMessage(error.message);
      } else {
        setServices((data ?? []) as Service[]);
      }

      setLoading(false);
    }

    fetchServices();

    return () => {
      cancelled = true;
    };
  }, []);

  function updateField(
    field: keyof typeof emptyForm,
    value: string | boolean
  ) {
    setForm((previous) => ({ ...previous, [field]: value }));
  }

  function resetForm() {
    setForm({ ...emptyForm });
    setEditingId(null);
  }

  async function saveService() {
    if (!form.title.trim()) {
      setMessage("Please enter a service title.");
      return;
    }

    setSaving(true);
    setMessage("");

    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      icon: form.icon,
      sort_order: Number(form.sort_order) || 0,
      is_active: form.is_active,
    };

    const result = editingId
      ? await supabase.from("services").update(payload).eq("id", editingId)
      : await supabase.from("services").insert(payload);

    if (result.error) {
      setMessage("Error: " + result.error.message);
    } else {
      setMessage("Service saved successfully!");
      resetForm();
      await loadServices();
    }

    setSaving(false);
  }

  function editService(service: Service) {
    setForm({
      title: service.title,
      description: service.description ?? "",
      icon: service.icon || "Globe",
      sort_order: String(service.sort_order ?? 0),
      is_active: service.is_active,
    });

    setEditingId(service.id);
    setMessage("");
  }

  async function deleteService(id: string) {
    if (!window.confirm("Are you sure you want to delete this service?")) {
      return;
    }

    const { error } = await supabase
      .from("services")
      .delete()
      .eq("id", id);

    if (error) {
      setMessage(error.message);
    } else {
      setServices((previous) =>
        previous.filter((service) => service.id !== id)
      );

      if (editingId === id) resetForm();

      setMessage("Service deleted successfully!");
    }
  }

  async function toggleActive(service: Service) {
    const { error } = await supabase
      .from("services")
      .update({ is_active: !service.is_active })
      .eq("id", service.id);

    if (error) {
      setMessage(error.message);
    } else {
      setServices((previous) =>
        previous.map((item) =>
          item.id === service.id
            ? { ...item, is_active: !item.is_active }
            : item
        )
      );
    }
  }

  return (
    <section className="space-y-7 rounded-2xl border border-white/10 bg-[#0b0b0b] p-5 text-white md:p-8">
      <div>
        <h2 className="text-2xl font-bold text-[#D4AF37]">
          Services Management
        </h2>
        <p className="mt-2 text-sm text-gray-400">
          Add, edit, hide and manage your portfolio services.
        </p>
      </div>

      <div className="space-y-5 rounded-xl border border-white/10 bg-[#111] p-5">
        <h3 className="text-lg font-semibold">
          {editingId ? "Edit Service" : "Add New Service"}
        </h3>

        <div>
          <label className="mb-2 block text-sm text-gray-300">
            Service Title
          </label>
          <input
            className={inputClass}
            value={form.title}
            onChange={(e) => updateField("title", e.target.value)}
            placeholder="Web Development"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm text-gray-300">
            Description
          </label>
          <textarea
            rows={4}
            className={inputClass}
            value={form.description}
            onChange={(e) => updateField("description", e.target.value)}
            placeholder="Describe your service..."
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Icon
            </label>
            <select
              className={inputClass}
              value={form.icon}
              onChange={(e) => updateField("icon", e.target.value)}
            >
              <option value="Globe">Globe</option>
              <option value="Code2">Code2</option>
              <option value="Database">Database</option>
              <option value="Smartphone">Smartphone</option>
              <option value="Palette">Palette</option>
              <option value="Wrench">Wrench</option>
              <option value="BriefcaseBusiness">BriefcaseBusiness</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Display Order
            </label>
            <input
              type="number"
              className={inputClass}
              value={form.sort_order}
              onChange={(e) => updateField("sort_order", e.target.value)}
            />
          </div>
        </div>

        <label className="flex items-center gap-3 text-sm text-gray-300">
          <input
            type="checkbox"
            checked={form.is_active}
            onChange={(e) => updateField("is_active", e.target.checked)}
            className="h-4 w-4 accent-[#D4AF37]"
          />
          Show this service on website
        </label>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={saveService}
            disabled={saving}
            className="flex items-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-3 font-bold text-black disabled:opacity-50"
          >
            {saving ? (
              <RefreshCw size={18} className="animate-spin" />
            ) : (
              <Save size={18} />
            )}
            {saving ? "Saving..." : editingId ? "Update Service" : "Add Service"}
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
          <p className="break-words text-sm text-[#D4AF37]" role="status">
            {message}
          </p>
        )}
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-lg font-semibold">
            Your Services ({services.length})
          </h3>

          <button
            type="button"
            onClick={() => void loadServices()}
            disabled={loading}
            className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm hover:border-[#D4AF37]"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        {loading ? (
          <p className="py-10 text-center text-gray-400">
            Loading services...
          </p>
        ) : services.length === 0 ? (
          <p className="rounded-xl border border-dashed border-white/20 p-6 text-center text-gray-500">
            No services added yet.
          </p>
        ) : (
          services.map((service) => (
            <article
              key={service.id}
              className="rounded-xl border border-white/10 bg-[#111] p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <h4 className="text-lg font-bold text-[#D4AF37]">
                    {service.title}
                  </h4>

                  <p className="mt-2 text-sm leading-7 text-gray-400">
                    {service.description}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2 text-xs">
                    <span className="rounded-full bg-white/10 px-3 py-1 text-gray-300">
                      Icon: {service.icon}
                    </span>

                    <span className="rounded-full bg-white/10 px-3 py-1 text-gray-300">
                      Order: {service.sort_order}
                    </span>

                    <span
                      className={`rounded-full px-3 py-1 ${
                        service.is_active
                          ? "bg-green-500/10 text-green-400"
                          : "bg-red-500/10 text-red-400"
                      }`}
                    >
                      {service.is_active ? "Active" : "Hidden"}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => void toggleActive(service)}
                    title={service.is_active ? "Hide service" : "Show service"}
                    className="rounded-lg border border-white/10 p-2 text-gray-300 hover:text-[#D4AF37]"
                  >
                    {service.is_active ? <Eye size={18} /> : <EyeOff size={18} />}
                  </button>

                  <button
                    type="button"
                    onClick={() => editService(service)}
                    aria-label="Edit service"
                    className="rounded-lg border border-white/10 p-2 text-[#D4AF37]"
                  >
                    <Pencil size={18} />
                  </button>

                  <button
                    type="button"
                    onClick={() => void deleteService(service.id)}
                    aria-label="Delete service"
                    className="rounded-lg border border-white/10 p-2 text-red-400"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
