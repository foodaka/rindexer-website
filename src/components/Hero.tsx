"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export function Hero() {
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);
  const installCommand = "curl -L https://rindexer.xyz/install.sh | bash";

  useEffect(() => {
    setMounted(true);
  }, []);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(installCommand);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API not available
    }
  };

  return (
    <section className="relative bg-background">
      <div className="mx-auto max-w-[1200px] px-6 py-24 sm:py-32 lg:px-8 lg:py-40">
        <div className="mx-auto max-w-3xl text-center">
          {/* Badge */}
          <div
            className={`inline-flex items-center gap-2 rounded-full bg-accent-dim px-4 py-2 text-sm font-medium text-accent font-mono tracking-wide mb-8 transition-all duration-500 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <span className="relative flex h-2 w-2">
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
            </span>
            Built with Rust for maximum performance
          </div>

          {/* Main heading */}
          <h1
            className={`font-display text-[clamp(48px,7vw,80px)] font-black tracking-[-0.035em] leading-[1.05] text-text transition-all duration-500 delay-100 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            Blazing Fast{" "}
            <span className="text-accent">EVM Indexing</span>
          </h1>

          <p
            className={`mt-8 text-lg leading-relaxed text-muted max-w-2xl mx-auto transition-all duration-500 delay-200 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            A no-code or framework solution to build high-performance EVM
            indexers. Configure with YAML, get instant GraphQL APIs, and stream
            to any destination.{" "}
            <span className="text-text">Open source and free forever.</span>
          </p>

          {/* Install command */}
          <div
            className={`mt-10 flex flex-col items-center gap-4 transition-all duration-500 delay-300 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <div className="w-full max-w-xl">
              <div className="terminal-window">
                <div className="terminal-header">
                  <div className="terminal-dot red" />
                  <div className="terminal-dot yellow" />
                  <div className="terminal-dot green" />
                  <span className="ml-3 text-xs text-dimmed font-mono">terminal</span>
                </div>
                <div className="flex items-center font-mono text-sm">
                  <span className="select-none px-4 text-accent">$</span>
                  <code className="flex-1 py-4 pr-4 text-text">
                    {installCommand}
                  </code>
                  <button
                    onClick={copyToClipboard}
                    className="border-l border-border px-4 py-4 text-dimmed transition-colors duration-150 hover:bg-surface-raised hover:text-text"
                    title="Copy to clipboard"
                  >
                    {copied ? (
                      <svg className="h-5 w-5 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div
              className={`flex flex-col gap-4 sm:flex-row mt-4 transition-all duration-500 delay-[400ms] ${
                mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <Link
                href="https://rindexer.xyz/docs/introduction/installation"
                className="group rounded-lg bg-accent px-8 py-4 text-base font-semibold text-[#09090B] transition-colors duration-150 hover:bg-[#D97706]"
              >
                <span className="flex items-center justify-center gap-2">
                  Get Started
                  <svg className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
              </Link>

              <Link
                href="https://github.com/joshstevens19/rindexer"
                className="group flex items-center justify-center gap-2 rounded-lg border border-border px-8 py-4 text-base font-semibold text-text transition-colors duration-150 hover:bg-surface hover:border-muted"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                </svg>
                View on GitHub
              </Link>
            </div>
          </div>

          {/* Stats preview */}
          <div
            className={`mt-16 flex flex-wrap items-center justify-center gap-8 transition-all duration-500 delay-500 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <div className="flex items-center gap-2 text-sm text-muted">
              <span className="font-display font-bold text-text">1.2K+</span>
              <span className="font-mono text-xs tracking-wider uppercase text-dimmed">GitHub Stars</span>
            </div>
            <div className="w-px h-4 bg-border" />
            <div className="flex items-center gap-2 text-sm text-muted">
              <span className="font-mono text-accent">v0.33.0</span>
              <span className="font-mono text-xs tracking-wider uppercase text-dimmed">Latest Release</span>
            </div>
            <div className="w-px h-4 bg-border" />
            <div className="flex items-center gap-2 text-sm text-muted">
              <span className="font-display font-bold text-text">MIT</span>
              <span className="font-mono text-xs tracking-wider uppercase text-dimmed">License</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
