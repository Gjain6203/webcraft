import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-28 text-center sm:px-6">
      <p className="font-display text-sm font-semibold uppercase tracking-widest text-[#FF9D24]">
        404 — Page Not Found
      </p>
      <h1 className="mt-3 font-display text-4xl font-bold text-[#F8FAFC] sm:text-5xl">
        We couldn&apos;t find that page
      </h1>
      <p className="mt-4 text-base text-[#A1ADBE]">
        The page you are looking for may have been moved or does not exist.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-[#FF9D24] px-6 py-3 text-sm font-semibold text-[#111827] hover:bg-[#ffb04d]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
        <Link
          href="/services"
          className="rounded-xl border border-[#243044] bg-[#101827] px-6 py-3 text-sm font-semibold text-[#F8FAFC] hover:border-[#38BDF8]"
        >
          Explore Services
        </Link>
      </div>
    </div>
  );
}

