
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Hossain Ahmad | Full Stack Developer",
    template: "%s | Hossain Ahmad",
  },

  description:
    "Hossain Ahmad is a Full Stack Developer from Bangladesh specializing in React, Next.js, TypeScript, Tailwind CSS and Supabase. Explore my skills, services and projects.",

  keywords: [
    "Hossain Ahmad",
    "Full Stack Developer",
    "Web Developer Bangladesh",
    "React Developer",
    "Next.js Developer",
    "TypeScript Developer",
    "Tailwind CSS",
    "Supabase",
    "Frontend Developer",
    "Backend Developer",
    "Portfolio",
  ],

  authors: [{ name: "Hossain Ahmad" }],
  creator: "Hossain Ahmad",
  publisher: "Hossain Ahmad",
  applicationName: "Hossain Ahmad Portfolio",

  openGraph: {
    title: "Hossain Ahmad | Full Stack Developer",
    description:
      "Explore my portfolio, skills, services, projects and web development journey.",
    type: "website",
    locale: "en_US",
    siteName: "Hossain Ahmad Portfolio",
  },

  twitter: {
    card: "summary",
    title: "Hossain Ahmad | Full Stack Developer",
    description:
      "Explore my portfolio, skills, services and web development projects.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

