
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ShoppingBag,
  Users,
  CheckSquare,
  BookOpen,
  Code2,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { supabase } from "@/lib/supabase";

type Project = {
  id: string;
  title: string;
  category: string | null;
  description: string | null;
  tech: string[] | null;
  icon: string | null;
  github_url: string | null;
  sort_order: number;
};

const iconMap: Record<string, LucideIcon> = {
  ShoppingBag,
  Users,
  CheckSquare,
  BookOpen,
  Code2,
};

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const loadProjects = async () => {
      const { data, error } = await supabase
        .from("projects")
        .select(
          "id, title, category, description, tech, icon, github_url, sort_order"
        )
        .eq("is_active", true)
        .order("sort_order", { ascending: true });

      if (cancelled) return;

      if (error) {
        console.error("Projects loading error:", error.message);
        setProjects([]);
      } else {
        setProjects((data ?? []) as Project[]);
      }

      setLoading(false);
    };

    loadProjects();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section
      id="projects"
      className="section-padding"
      style={{
        background: "var(--background)",
        color: "var(--foreground)",
      }}
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <p className="gold-text mb-3 font-semibold uppercase tracking-[4px]">
            My Recent Work
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Featured <span className="gold-text">Projects</span>
          </h2>

          <p
            className="mx-auto mt-5 max-w-xl leading-8"
            style={{ color: "var(--muted)" }}
          >
            A selection of projects I have worked on while learning and
            building my development skills.
          </p>
        </div>

        {loading ? (
          <p className="py-10 text-center" style={{ color: "var(--muted)" }}>
            Loading projects...
          </p>
        ) : projects.length === 0 ? (
          <p className="py-10 text-center" style={{ color: "var(--muted)" }}>
            Projects will be available soon.
          </p>
        ) : (
          <div className="grid gap-7 md:grid-cols-2">
            {projects.map((project, index) => {
              const Icon = iconMap[project.icon ?? ""] ?? Code2;

              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-card overflow-hidden p-7 md:p-9"
                >
                  <div className="mb-7 flex items-center justify-between">
                    <div className="rounded-2xl border border-[var(--gold)]/30 p-4">
                      <Icon className="gold-text" size={32} />
                    </div>

                    <span
                      className="text-xs uppercase tracking-wider"
                      style={{ color: "var(--muted)" }}
                    >
                      {project.category}
                    </span>
                  </div>

                  <h3 className="mb-4 text-2xl font-bold">
                    {project.title}
                  </h3>

                  <p
                    className="mb-7 leading-8"
                    style={{ color: "var(--muted)" }}
                  >
                    {project.description}
                  </p>

                  <div className="mb-8 flex flex-wrap gap-2">
                    {(project.tech ?? []).map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[var(--gold)]/30 px-3 py-1.5 text-xs"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  {project.github_url && (
                    <a
                      href={project.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-semibold transition hover:text-[var(--gold)]"
                    >
                      <ArrowUpRight size={18} />
                      GitHub Profile
                      <ArrowUpRight size={17} />
                    </a>
                  )}
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
