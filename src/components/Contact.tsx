
"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Code2,
} from "lucide-react";
import { supabase } from "@/lib/supabase";

const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    value: "hosain.2003ahmad@gmail.com",
    href: "mailto:hosain.2003ahmad@gmail.com",
  },
  {
    icon: Phone,
    title: "Phone",
    value: "01337380780",
    href: "tel:01337380780",
  },
  {
    icon: MapPin,
    title: "Location",
    value: "Cumilla, Bangladesh",
    href: null,
  },
];

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [success, setSuccess] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);
    setStatus("");
    setSuccess(false);

    try {
      const { error } = await supabase
        .from("contact_messages")
        .insert({
          name: form.name.trim(),
          email: form.email.trim(),
          message: `Subject: ${form.subject.trim()}\n\n${form.message.trim()}`,
        });

      if (error) {
        throw error;
      }

      setSuccess(true);
      setStatus("Message sent successfully!");

      setForm({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error: unknown) {
      console.error("Supabase Contact Error:", error);

      let errorMessage = "Unknown database error.";

      if (
        typeof error === "object" &&
        error !== null &&
        "message" in error
      ) {
        errorMessage = String(error.message);
      }

      setSuccess(false);
      setStatus(`Error: ${errorMessage}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="section-padding"
      style={{
        background: "var(--background)",
        color: "var(--foreground)",
      }}
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <p className="gold-text mb-3 font-semibold uppercase tracking-[4px]">
            Get In Touch
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Contact <span className="gold-text">Me</span>
          </h2>

          <p
            className="mx-auto mt-5 max-w-xl leading-8"
            style={{ color: "var(--muted)" }}
          >
            Have a project idea or want to connect? Feel free to contact me.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-5"
          >
            <h3 className="mb-7 text-2xl font-bold">
              Let&apos;s Start a{" "}
              <span className="gold-text">Conversation</span>
            </h3>

            {contactInfo.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="glass-card flex items-center gap-5 p-5"
                >
                  <div className="rounded-xl border border-[var(--gold)]/30 p-3">
                    <Icon className="gold-text" size={24} />
                  </div>

                  <div>
                    <p
                      className="mb-1 text-sm"
                      style={{ color: "var(--muted)" }}
                    >
                      {item.title}
                    </p>

                    {item.href ? (
                      <a
                        href={item.href}
                        className="font-semibold transition hover:text-[var(--gold)]"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="font-semibold">{item.value}</p>
                    )}
                  </div>
                </div>
              );
            })}

            <div className="flex gap-4 pt-5">
              <a
                href="https://github.com/hossain78657"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="rounded-full border border-[var(--gold)]/40 p-3 transition hover:bg-[var(--gold)] hover:text-black"
              >
                <Code2 size={22} />
              </a>

              <a
                href="https://www.facebook.com/md.hosain.hamad.2025"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="rounded-full border border-[var(--gold)]/40 p-3 transition hover:bg-[var(--gold)] hover:text-black"
              >
                <Code2 size={22} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-7 md:p-9"
          >
            <h3 className="mb-6 text-2xl font-bold">
              Send Me a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              <input
                type="text"
                placeholder="Your Name"
                required
                minLength={2}
                maxLength={100}
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                className="w-full rounded-xl border border-[var(--gold)]/30 bg-transparent px-5 py-4 outline-none focus:border-[var(--gold)]"
              />

              <input
                type="email"
                placeholder="Your Email"
                required
                maxLength={255}
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                className="w-full rounded-xl border border-[var(--gold)]/30 bg-transparent px-5 py-4 outline-none focus:border-[var(--gold)]"
              />

              <input
                type="text"
                placeholder="Subject"
                required
                minLength={2}
                maxLength={150}
                value={form.subject}
                onChange={(e) =>
                  setForm({ ...form, subject: e.target.value })
                }
                className="w-full rounded-xl border border-[var(--gold)]/30 bg-transparent px-5 py-4 outline-none focus:border-[var(--gold)]"
              />

              <textarea
                placeholder="Your Message"
                rows={5}
                required
                minLength={5}
                maxLength={5000}
                value={form.message}
                onChange={(e) =>
                  setForm({ ...form, message: e.target.value })
                }
                className="w-full resize-none rounded-xl border border-[var(--gold)]/30 bg-transparent px-5 py-4 outline-none focus:border-[var(--gold)]"
              />

              <button
                type="submit"
                disabled={loading}
                className="gold-button flex w-full items-center justify-center gap-2 rounded-full px-7 py-4 font-semibold disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Sending..." : "Send Message"}
                <Send size={18} />
              </button>

              {status && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`break-words text-center text-sm ${
                    success ? "text-green-500" : "text-red-400"
                  }`}
                >
                  {status}
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

