"use client";

import Link from "next/link";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export function CTA() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section ref={ref} className="relative bg-background py-[140px] overflow-hidden">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div
          className={`mx-auto max-w-3xl text-center transition-all duration-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <h2 className="font-display text-[clamp(36px,5vw,48px)] font-bold tracking-[-0.035em] text-text">
            Start indexing{" "}
            <span className="text-accent">in 5 minutes.</span>
          </h2>

          <p className="mt-6 text-lg text-muted">
            Join developers building the next generation of blockchain applications with rindexer.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="https://rindexer.xyz/docs/introduction/installation"
              className="group rounded-lg bg-accent px-8 py-4 text-base font-semibold text-[#09090B] transition-colors duration-150 hover:bg-[#D97706]"
            >
              <span className="flex items-center gap-2">
                Read the Docs
                <svg className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </Link>

            <Link
              href="https://github.com/joshstevens19/rindexer"
              className="group flex items-center gap-2 rounded-lg border border-border px-8 py-4 text-base font-semibold text-text transition-colors duration-150 hover:bg-surface hover:border-muted"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path
                  fillRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  clipRule="evenodd"
                />
              </svg>
              Star on GitHub
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
