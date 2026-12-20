
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Code2,
  Lightbulb,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { supabase } from "@/lib/supabase";

type BlogPost = {
  id: string;
  slug: string;
  category: string | null;
  title: string;
  description: string | null;
  icon: string | null;
  post_type: string | null;
  sort_order: number;
};

const iconMap: Record<string, LucideIcon> = {
  Code2,
  BookOpen,
  Lightbulb,
};

export default function Blog() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      const { data, error } = await supabase
        .from("blog_posts")
        .select(
          "id, slug, category, title, description, icon, post_type, sort_order"
        )
        .eq("is_published", true)
        .order("sort_order", { ascending: true });

      if (error) {
        console.error("Blog fetch error:", error.message);
        setPosts([]);
      } else {
        setPosts(data ?? []);
      }

      setLoading(false);
    };

    void fetchPosts();
  }, []);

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

        {loading ? (
          <div className="py-12 text-center">
            <p style={{ color: "var(--muted)" }}>
              Loading articles...
            </p>
          </div>
        ) : posts.length === 0 ? (
          <div className="py-12 text-center">
            <BookOpen
              size={40}
              className="gold-text mx-auto mb-4"
            />

            <h3 className="text-xl font-semibold">
              No Articles Published Yet
            </h3>

            <p
              className="mt-3"
              style={{ color: "var(--muted)" }}
            >
              New articles will appear here soon.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, index) => {
              const Icon = iconMap[post.icon || "Code2"] || Code2;

              return (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  className="glass-card group p-7 transition duration-300 hover:-translate-y-2 hover:border-[var(--gold)]"
                >
                  <div className="mb-7 flex items-center justify-between">
                    <div className="rounded-xl border border-[var(--gold)]/30 p-3 transition group-hover:bg-[var(--gold)]/10">
                      <Icon className="gold-text" size={27} />
                    </div>

                    <span
                      className="text-xs"
                      style={{ color: "var(--muted)" }}
                    >
                      {post.post_type || "Article"}
                    </span>
                  </div>

                  <p className="gold-text mb-3 text-sm font-semibold">
                    {post.category || "Programming"}
                  </p>

                  <h3 className="mb-4 text-xl font-bold">
                    {post.title}
                  </h3>

                  <p
                    className="mb-6 leading-8"
                    style={{ color: "var(--muted)" }}
                  >
                    {post.description || "Read this article to learn more."}
                  </p>

                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold gold-text transition hover:gap-3"
                  >
                    Read Article
                    <ArrowUpRight size={17} />
                  </Link>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
