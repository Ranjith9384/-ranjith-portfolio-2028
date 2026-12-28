import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-[#050507] px-6 text-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 architectural-grid opacity-50"
      />
      <div className="relative z-10 max-w-lg">
        <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#c8a97e]">
          Error 404 · Route Unresolved
        </p>
        <h1 className="mt-5 font-display text-6xl font-medium tracking-[-0.04em] text-[#f4f4f5] sm:text-8xl">
          404
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#a1a1aa]">
          The requested node does not exist inside this system topology. Return
          to the primary interface to continue exploring.
        </p>
        <Link
          href="/"
          className="mt-9 inline-flex items-center gap-2 rounded-full bg-[#f4f4f5] px-6 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#050507] transition-colors hover:bg-[#c8a97e]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Return Home
        </Link>
      </div>
    </main>
  );
}
