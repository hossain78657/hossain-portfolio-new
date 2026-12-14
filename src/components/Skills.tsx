"use client";

import { motion } from "framer-motion";
import {
  Code2,
  FileCode2,
  Palette,
  Database,
  Atom,
  Layers,
  Wind,
  Braces,
} from "lucide-react";

const skills = [
  { name: "HTML", level: "Advanced", icon: Code2 },
  { name: "CSS", level: "Advanced", icon: Palette },
  { name: "JavaScript", level: "Intermediate", icon: FileCode2 },
  { name: "TypeScript", level: "Intermediate", icon: Braces },
  { name: "React.js", level: "Intermediate", icon: Atom },
  { name: "Next.js", level: "Intermediate", icon: Layers },
  { name: "Tailwind CSS", level: "Advanced", icon: Wind },
  { name: "Supabase", level: "Learning", icon: Database },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="section-padding"
      style={{
        background: "var(--background)",
        color: "var(--foreground)",
      }}
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <p className="gold-text mb-3 font-semibold uppercase tracking-[4px]">
            My Expertise
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Technical <span className="gold-text">Skills</span>
          </h2>

          <p
            className="mx-auto mt-5 max-w-xl leading-8"
            style={{ color: "var(--muted)" }}
          >
            Technologies and tools I use while building modern web
            applications.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill, index) => {
            const Icon = skill.icon;

            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="glass-card p-7"
              >
                <div className="mb-6 flex items-center justify-between">
                  <Icon className="gold-text" size={32} />
                  <span className="text-xs" style={{ color: "var(--muted)" }}>
                    {skill.level}
                  </span>
                </div>

                <h3 className="text-xl font-bold">{skill.name}</h3>

                <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width:
                        skill.level === "Advanced"
                          ? "85%"
                          : skill.level === "Intermediate"
                            ? "65%"
                            : "35%",
                      background: "var(--gold)",
                    }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}