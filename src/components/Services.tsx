
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Globe,
  Code2,
  Smartphone,
  Database,
  Palette,
  Wrench,
  BriefcaseBusiness,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { supabase } from "@/lib/supabase";

type Service = {
  id: string;
  title: string;
  description: string | null;
  icon: string | null;
  sort_order: number;
};

const iconMap: Record<string, LucideIcon> = {
  Globe,
  Code2,
  Smartphone,
  Database,
  Palette,
  Wrench,
  BriefcaseBusiness,
};

export default function Services() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const loadServices = async () => {
      const { data, error } = await supabase
        .from("services")
        .select("id, title, description, icon, sort_order")
        .eq("is_active", true)
        .order("sort_order", { ascending: true });

      if (cancelled) return;

      if (error) {
        console.error("Services loading error:", error.message);
        setServices([]);
      } else {
        setServices(data ?? []);
      }

      setLoading(false);
    };

    loadServices();

    return () => {
      cancelled = true;
    };
  }, []);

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

        {loading ? (
          <p className="py-10 text-center" style={{ color: "var(--muted)" }}>
            Loading services...
          </p>
        ) : services.length === 0 ? (
          <p className="py-10 text-center" style={{ color: "var(--muted)" }}>
            Services will be available soon.
          </p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = iconMap[service.icon ?? ""] ?? Globe;

              return (
                <motion.div
                  key={service.id}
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
        )}
      </div>
    </section>
  );
}
