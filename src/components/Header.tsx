"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#09090B]/90 backdrop-blur-xl border-b border-border"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-4 lg:px-8">
        <div className="flex lg:flex-1">
          <Link href="/" className="group -m-1.5 p-1.5 flex items-center gap-2">
            <span className="font-display text-xl font-bold text-white">
              r<span className="text-accent">indexer</span>
            </span>
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="flex lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="relative -m-2.5 inline-flex items-center justify-center rounded-lg p-2.5 text-muted transition-colors hover:text-text"
          >
            <span className="sr-only">Open main menu</span>
            <div className="relative w-6 h-6">
              <span
                className={`absolute left-0 w-6 h-0.5 bg-current transform transition-all duration-300 ${
                  mobileMenuOpen ? "top-3 rotate-45" : "top-1.5"
                }`}
              />
              <span
                className={`absolute left-0 top-3 w-6 h-0.5 bg-current transition-all duration-300 ${
                  mobileMenuOpen ? "opacity-0 scale-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 w-6 h-0.5 bg-current transform transition-all duration-300 ${
                  mobileMenuOpen ? "top-3 -rotate-45" : "top-[18px]"
                }`}
              />
            </div>
          </button>
        </div>

        {/* Desktop navigation */}
        <div className="hidden lg:flex lg:gap-x-1">
          {[
            { href: "https://rindexer.xyz/docs/introduction/installation", label: "Documentation" },
            { href: "https://rindexer.xyz/docs/start-building/no-code", label: "Quick Start" },
            { href: "https://github.com/joshstevens19/rindexer/tree/master/examples", label: "Examples" },
            { href: "https://rindexer.xyz/docs/changelog", label: "Changelog" },
          ].map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="px-4 py-2 text-sm font-medium text-[#A1A1AA] transition-colors duration-150 hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden lg:flex lg:flex-1 lg:justify-end lg:gap-x-3">
          <Link
            href="https://github.com/joshstevens19/rindexer"
            className="group flex items-center gap-2 px-3 py-2 text-sm font-medium text-[#A1A1AA] transition-colors duration-150 hover:text-white"
          >
            <svg
              className="h-5 w-5"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                fillRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                clipRule="evenodd"
              />
            </svg>
            <span className="hidden xl:inline">GitHub</span>
          </Link>
          <Link
            href="https://rindexer.xyz/docs/introduction/installation"
            className="rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-[#09090B] transition-colors duration-150 hover:bg-[#D97706]"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-out ${
          mobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="space-y-1 border-t border-border bg-surface/95 backdrop-blur-xl px-6 py-4">
          {[
            { href: "https://rindexer.xyz/docs/introduction/installation", label: "Documentation" },
            { href: "https://rindexer.xyz/docs/start-building/no-code", label: "Quick Start" },
            { href: "https://github.com/joshstevens19/rindexer/tree/master/examples", label: "Examples" },
            { href: "https://rindexer.xyz/docs/changelog", label: "Changelog" },
          ].map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="block rounded-lg px-4 py-3 text-base font-medium text-muted transition-colors hover:bg-surface-raised hover:text-text"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-4 flex flex-col gap-3 border-t border-border pt-4">
            <Link
              href="https://github.com/joshstevens19/rindexer"
              className="flex items-center gap-2 rounded-lg px-4 py-3 text-base font-medium text-muted transition-colors hover:bg-surface-raised hover:text-text"
              onClick={() => setMobileMenuOpen(false)}
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path
                  fillRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  clipRule="evenodd"
                />
              </svg>
              GitHub
            </Link>
            <Link
              href="https://rindexer.xyz/docs/introduction/installation"
              className="rounded-lg bg-accent px-4 py-3 text-center text-base font-semibold text-[#09090B] transition-colors hover:bg-[#D97706]"
              onClick={() => setMobileMenuOpen(false)}
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
