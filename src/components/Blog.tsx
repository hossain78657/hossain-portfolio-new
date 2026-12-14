
"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen, Code2, Lightbulb } from "lucide-react";

const posts = [
  {
    category: "Web Development",
    title: "Getting Started with Next.js",
    description:
      "An introduction to building modern web applications with Next.js and React.",
    icon: Code2,
    date: "Learning Article",
  },
  {
    category: "Programming",
    title: "Why TypeScript Matters",
    description:
      "Discover how TypeScript helps developers write more reliable and maintainable code.",
    icon: BookOpen,
    date: "Learning Article",
  },
  {
    category: "Developer Tips",
    title: "My Journey as a Developer",
    description:
      "Lessons, challenges and experiences from my journey of learning web development.",
    icon: Lightbulb,
    date: "Personal Article",
  },
];

export default function Blog() {
  return (
    <section
      id="blog"
      className="section-padding"
      style={{
        background: "var(--surface)",
        color: "var(--foreground)",
      }}
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <p className="gold-text mb-3 font-semibold uppercase tracking-[4px]">
            Knowledge & Ideas
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            My <span className="gold-text">Blog</span>
          </h2>

          <p
            className="mx-auto mt-5 max-w-xl leading-8"
            style={{ color: "var(--muted)" }}
          >
            Thoughts, tutorials and experiences about web development and
            technology.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, index) => {
            const Icon = post.icon;

            return (
              <motion.article
                key={post.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card p-7"
              >
                <div className="mb-7 flex items-center justify-between">
                  <div className="rounded-xl border border-[var(--gold)]/30 p-3">
                    <Icon className="gold-text" size={27} />
                  </div>

                  <span
                    className="text-xs"
                    style={{ color: "var(--muted)" }}
                  >
                    {post.date}
                  </span>
                </div>

                <p className="gold-text mb-3 text-sm font-semibold">
                  {post.category}
                </p>

                <h3 className="mb-4 text-xl font-bold">
                  {post.title}
                </h3>

                <p
                  className="mb-6 leading-8"
                  style={{ color: "var(--muted)" }}
                >
                  {post.description}
                </p>

                <span className="inline-flex items-center gap-2 font-semibold text-sm">
                  Coming Soon
                  <ArrowUpRight size={17} />
                </span>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
