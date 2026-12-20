
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen } from "lucide-react";

const articles = {
  "getting-started-with-nextjs": {
    category: "Web Development",
    title: "Getting Started with Next.js",
    description:
      "An introduction to building modern web applications with Next.js and React.",
    content: [
      {
        heading: "What is Next.js?",
        text: "Next.js is a React framework used to build modern web applications. It provides features such as routing, server rendering and optimized performance.",
      },
      {
        heading: "Why learn Next.js?",
        text: "Next.js makes it easier to organize a project, create pages and build fast user experiences. It is a useful tool for frontend and full stack developers.",
      },
      {
        heading: "Getting started",
        text: "Start by learning React components, JSX, props and state. Then explore the Next.js App Router, layouts and navigation.",
      },
    ],
  },

  "why-typescript-matters": {
    category: "Programming",
    title: "Why TypeScript Matters",
    description:
      "Discover how TypeScript helps developers write more reliable and maintainable code.",
    content: [
      {
        heading: "What is TypeScript?",
        text: "TypeScript is a programming language built on JavaScript. It adds static types that help developers catch many mistakes while writing code.",
      },
      {
        heading: "Benefits of TypeScript",
        text: "TypeScript makes code easier to understand, maintain and organize. It also improves editor suggestions and helps when working on larger projects.",
      },
      {
        heading: "My learning goal",
        text: "I am learning TypeScript to improve my development skills and build more reliable web applications.",
      },
    ],
  },

  "my-developer-journey": {
    category: "Developer Tips",
    title: "My Journey as a Developer",
    description:
      "Lessons, challenges and experiences from my journey of learning web development.",
    content: [
      {
        heading: "How my journey started",
        text: "My journey into web development started with curiosity about how websites work. I began learning the basics and gradually moved toward building projects.",
      },
      {
        heading: "What I am learning",
        text: "I am exploring HTML, CSS, JavaScript, React, Next.js, TypeScript and other tools used in modern web development.",
      },
      {
        heading: "My future goal",
        text: "My goal is to become a skilled Full Stack Developer, build useful applications and keep improving through practical projects.",
      },
    ],
  },
};

type BlogSlug = keyof typeof articles;

export function generateStaticParams() {
  return Object.keys(articles).map((slug) => ({ slug }));
}

export default async function BlogDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (!Object.prototype.hasOwnProperty.call(articles, slug)) {
    notFound();
  }

  const article = articles[slug as BlogSlug];

  return (
    <main className="min-h-screen bg-[#080808] px-5 py-16 text-white md:py-24">
      <article className="mx-auto max-w-3xl">
        <Link
          href="/#blog"
          className="mb-12 inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-[#D4AF37]"
        >
          <ArrowLeft size={18} />
          Back to Blog
        </Link>

        <div className="mb-8 flex items-center gap-3">
          <div className="rounded-xl border border-[#D4AF37]/30 p-3">
            <BookOpen className="text-[#D4AF37]" size={25} />
          </div>
          <span className="text-sm font-semibold text-[#D4AF37]">
            {article.category}
          </span>
        </div>

        <h1 className="text-3xl font-bold leading-tight md:text-5xl">
          {article.title}
        </h1>

        <p className="mt-6 text-lg leading-8 text-gray-400">
          {article.description}
        </p>

        <div className="my-10 h-px bg-white/10" />

        <div className="space-y-10">
          {article.content.map((section) => (
            <section key={section.heading}>
              <h2 className="mb-4 text-2xl font-bold text-[#D4AF37]">
                {section.heading}
              </h2>
              <p className="text-base leading-8 text-gray-300">
                {section.text}
              </p>
            </section>
          ))}
        </div>

        <div className="mt-14 border-t border-white/10 pt-8">
          <Link
            href="/#blog"
            className="inline-flex items-center gap-2 rounded-xl bg-[#D4AF37] px-6 py-3 font-semibold text-black transition hover:bg-[#e5c45b]"
          >
            <ArrowLeft size={18} />
            Back to Blog
          </Link>
        </div>
      </article>
    </main>
  );
}
