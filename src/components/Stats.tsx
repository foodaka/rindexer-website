"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const stats = [
  { value: "1.2K+", label: "GitHub Stars" },
  { value: "v0.33.0", label: "Current Version" },
  { value: "Any", label: "EVM Chain" },
  { value: "MIT", label: "License" },
];

export function Stats() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section ref={ref} className="relative bg-background py-[140px] overflow-hidden">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div
          className={`mx-auto max-w-2xl text-center transition-all duration-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <h2 className="font-display text-4xl font-bold tracking-[-0.03em] text-text sm:text-5xl">
            Trusted by developers worldwide
          </h2>
          <p className="mt-4 text-lg text-muted">
            Open source, actively maintained, and growing every day.
          </p>
        </div>

        <div
          className={`mx-auto mt-16 max-w-3xl flex flex-wrap items-center justify-center transition-all duration-500 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          {stats.map((stat, index) => (
            <div key={stat.label} className="flex items-center">
              <div className="flex flex-col items-center px-8 py-4">
                <dd className="font-display text-4xl font-bold tracking-tight text-text">
                  {stat.value}
                </dd>
                <dt className="mt-2 font-mono text-xs tracking-[0.1em] uppercase text-dimmed">
                  {stat.label}
                </dt>
              </div>
              {index < stats.length - 1 && (
                <div className="hidden sm:block w-px h-12 bg-border" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
