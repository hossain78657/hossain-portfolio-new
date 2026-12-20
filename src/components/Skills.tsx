
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Code2, Database, Layers, Plus } from "lucide-react";
import { supabase } from "@/lib/supabase";

type Skill = {
  id: string;
  name: string;
  category: string;
  level: string | null;
  sort_order: number;
  is_active: boolean;
};

const categories = [
  {
    name: "Frontend Development",
    value: "Frontend",
    description: "Building the visual parts of websites.",
    icon: Code2,
  },
  {
    name: "Backend Development",
    value: "Backend",
    description: "Server-side development and database technologies.",
    icon: Database,
  },
  {
    name: "Others",
    value: "Others",
    description: "Other tools and technologies.",
    icon: Layers,
  },
];

export default function Skills() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSkills = async () => {
      const { data, error } = await supabase
        .from("skills")
        .select("id, name, category, level, sort_order, is_active")
        .eq("is_active", true)
        .order("sort_order", { ascending: true });

      if (error) {
        console.error("Skills loading error:", error.message);
      } else {
        setSkills(data || []);
      }

      setLoading(false);
    };

    fetchSkills();
  }, []);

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
            My skills and technologies, organized by development category.
          </p>
        </div>

        {loading ? (
          <p className="py-10 text-center" style={{ color: "var(--muted)" }}>
            Loading skills...
          </p>
        ) : (
          <div className="grid gap-7 lg:grid-cols-3">
            {categories.map((category, index) => {
              const Icon = category.icon;

              const categorySkills = skills.filter(
                (skill) => skill.category === category.value
              );

              return (
                <motion.div
                  key={category.value}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-card p-7"
                >
                  <div className="mb-5 flex items-center gap-4">
                    <div className="rounded-xl border border-[var(--gold)]/30 p-3">
                      <Icon className="gold-text" size={27} />
                    </div>

                    <div>
                      <h3 className="text-lg font-bold">
                        {category.name}
                      </h3>

                      <p
                        className="mt-1 text-xs"
                        style={{ color: "var(--muted)" }}
                      >
                        {categorySkills.length} Skills
                      </p>
                    </div>
                  </div>

                  <p
                    className="mb-6 text-sm leading-7"
                    style={{ color: "var(--muted)" }}
                  >
                    {category.description}
                  </p>

                  {categorySkills.length > 0 ? (
                    <div className="space-y-3">
                      {categorySkills.map((skill) => (
                        <div
                          key={skill.id}
                          className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] p-4"
                        >
                          <span className="font-semibold">
                            {skill.name}
                          </span>

                          <span className="gold-text text-xs font-semibold">
                            {skill.level || "Learning"}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="rounded-xl border border-dashed border-white/15 p-6 text-center">
                      <Plus className="mx-auto mb-3 gold-text" size={25} />

                      <p
                        className="text-sm"
                        style={{ color: "var(--muted)" }}
                      >
                        More skills coming soon
                      </p>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

