"use client";

import { motion } from "framer-motion";
import {
  Globe,
  Code2,
  Smartphone,
  Database,
  Palette,
  Wrench,
} from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Web Development",
    description:
      "Modern, responsive and professional websites built for your business.",
  },
  {
    icon: Code2,
    title: "Frontend Development",
    description:
      "Interactive user interfaces using React, Next.js and TypeScript.",
  },
  {
    icon: Database,
    title: "Backend Development",
    description:
      "Database integration and backend features using Supabase.",
  },
  {
    icon: Smartphone,
    title: "Responsive Design",
    description:
      "Websites that work smoothly on mobile, tablet and desktop.",
  },
  {
    icon: Palette,
    title: "UI Implementation",
    description:
      "Clean and attractive interfaces from modern design concepts.",
  },
  {
    icon: Wrench,
    title: "Website Maintenance",
    description:
      "Website updates, improvements and fixing common issues.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="section-padding"
      style={{
        background: "var(--surface)",
        color: "var(--foreground)",
      }}
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <p className="gold-text mb-3 font-semibold uppercase tracking-[4px]">
            What I Do
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            My <span className="gold-text">Services</span>
          </h2>

          <p
            className="mx-auto mt-5 max-w-xl leading-8"
            style={{ color: "var(--muted)" }}
          >
            I focus on building useful, modern and user-friendly web solutions.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="glass-card p-8"
              >
                <div className="mb-6 inline-flex rounded-xl border border-[var(--gold)]/30 p-4">
                  <Icon className="gold-text" size={30} />
                </div>

                <h3 className="mb-4 text-xl font-bold">
                  {service.title}
                </h3>

                <p
                  className="leading-8"
                  style={{ color: "var(--muted)" }}
                >
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}