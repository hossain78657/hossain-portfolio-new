
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#080808] px-5 text-white">
      <div className="text-center">
        <h1 className="text-8xl font-black text-[#D4AF37] md:text-9xl">
          404
        </h1>

        <h2 className="mt-6 text-2xl font-bold">
          Page Not Found
        </h2>

        <p className="mt-3 text-gray-400">
           kira sala akhana ki tor asa 😂😂🤣
        </p>

        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#D4AF37] px-6 py-3 font-semibold text-black transition hover:bg-[#e5c45b]"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>
      </div>
    </main>
  );
}
