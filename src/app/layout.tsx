
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hossain Ahmad | Full Stack Developer",
  description:
    "Official portfolio of Hossain Ahmad, Full Stack Developer from Bangladesh.",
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
