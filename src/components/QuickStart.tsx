"use client";

import { useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const steps = [
  {
    step: "01",
    name: "Install",
    description: "Install rindexer with a single command.",
    code: "curl -L https://rindexer.xyz/install.sh | bash",
  },
  {
    step: "02",
    name: "Create Project",
    description: "Generate a new indexer project with the CLI.",
    code: "rindexer new my-indexer --type no-code",
  },
  {
    step: "03",
    name: "Start Indexing",
    description: "Run your indexer with GraphQL API enabled.",
    code: "rindexer start all",
  },
];

export function QuickStart() {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const { ref, isVisible } = useScrollReveal();

  const copyCode = async (code: string, index: number) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch {
      // Clipboard API not available
    }
  };

  return (
    <section ref={ref} className="relative bg-background py-[140px] overflow-hidden">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div
          className={`mx-auto max-w-2xl text-center transition-all duration-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <span className="font-mono text-xs tracking-[0.1em] uppercase text-accent">Quick Start</span>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-[-0.03em] text-text sm:text-5xl">
            Up and running in 3 steps
          </h2>
          <p className="mt-6 text-lg text-muted leading-relaxed">
            From zero to indexed data with a GraphQL API in just a few commands.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-4xl">
          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((step, index) => (
              <div
                key={step.step}
                className={`relative transition-all duration-500 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                {/* Connector line */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-px bg-border -translate-y-1/2 z-0" />
                )}

                {/* Step content */}
                <div className="relative z-10">
                  <div className="mb-4 flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-accent text-[#09090B] font-display font-bold text-lg">
                      {step.step}
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-text">
                        {step.name}
                      </h3>
                      <p className="text-sm text-dimmed">{step.description}</p>
                    </div>
                  </div>

                  {/* Code block */}
                  <div className="terminal-window">
                    <div className="terminal-header">
                      <div className="terminal-dot red" />
                      <div className="terminal-dot yellow" />
                      <div className="terminal-dot green" />
                    </div>
                    <div className="flex items-center justify-between p-4 font-mono text-xs">
                      <div className="flex items-center gap-2 overflow-hidden">
                        <span className="text-accent shrink-0">$</span>
                        <code className="text-text truncate">{step.code}</code>
                      </div>
                      <button
                        onClick={() => copyCode(step.code, index)}
                        className="shrink-0 ml-2 p-1.5 rounded-md text-dimmed hover:text-text hover:bg-surface-raised transition-colors duration-150"
                      >
                        {copiedIndex === index ? (
                          <svg className="w-4 h-4 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        ) : (
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                          </svg>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
