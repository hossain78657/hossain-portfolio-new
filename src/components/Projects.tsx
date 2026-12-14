
"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ShoppingBag,
  Users,
  CheckSquare,
  BookOpen,
} from "lucide-react";

const projects = [
  {
    title: "Ganje E-commerce",
    category: "E-commerce Website",
    description:
      "A modern clothing store with product listings, size selection and shopping features.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    icon: ShoppingBag,
    github: "https://github.com/hossain78657",
  },
  {
    title: "User Management Dashboard",
    category: "Full Stack Application",
    description:
      "A user management application with database integration and image uploads.",
    tech: ["Next.js", "Supabase", "TypeScript"],
    icon: Users,
    github: "https://github.com/hossain78657",
  },
  {
    title: "Todo Application",
    category: "Productivity App",
    description:
      "A task management application with add, edit, complete and delete features.",
    tech: ["React", "TypeScript", "Tailwind CSS"],
    icon: CheckSquare,
    github: "https://github.com/hossain78657",
  },
  {
    title: "Book House",
    category: "Online Bookstore",
    description:
      "A bookstore concept designed for browsing books and placing customer orders.",
    tech: ["React", "Tailwind CSS"],
    icon: BookOpen,
    github: "https://github.com/hossain78657",
  },
];

export default function Projects() {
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

        <div className="grid gap-7 md:grid-cols-2">
          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.article
                key={project.title}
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
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[var(--gold)]/30 px-3 py-1.5 text-xs"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-semibold transition hover:text-[var(--gold)]"
                >
                  <ArrowUpRight size={18} />
                  GitHub Profile
                  <ArrowUpRight size={17} />
                </a>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
