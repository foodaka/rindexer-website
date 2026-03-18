"use client";

import { useRef, useState } from "react";
import { Player, PlayerRef } from "@remotion/player";
import { RindexerPromo } from "@/remotion/RindexerPromo";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export function VideoSection() {
  const [isLoaded, setIsLoaded] = useState(false);
  const playerRef = useRef<PlayerRef>(null);
  const { ref, isVisible } = useScrollReveal(0.2);

  if (isVisible && !isLoaded) {
    setIsLoaded(true);
  }

  return (
    <section
      ref={ref}
      className="relative bg-background py-[140px] overflow-hidden"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        {/* Header */}
        <div
          className={`mx-auto max-w-2xl text-center mb-16 transition-all duration-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <span className="font-mono text-xs tracking-[0.1em] uppercase text-accent">Overview</span>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-[-0.03em] text-text sm:text-5xl">
            See rindexer in action
          </h2>
          <p className="mt-6 text-lg text-muted leading-relaxed">
            Discover how rindexer makes blockchain indexing simple, fast, and
            powerful in this quick overview.
          </p>
        </div>

        {/* Video Player */}
        <div
          className={`mx-auto max-w-4xl transition-all duration-500 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div className="terminal-window">
            {/* Video header bar */}
            <div className="terminal-header justify-between">
              <div className="flex items-center gap-2">
                <div className="flex gap-2">
                  <div className="terminal-dot red" />
                  <div className="terminal-dot yellow" />
                  <div className="terminal-dot green" />
                </div>
                <span className="ml-3 text-xs text-dimmed font-mono">
                  rindexer-overview.mp4
                </span>
              </div>
              <span className="text-xs text-dimmed font-mono">15 seconds</span>
            </div>

            {/* Player area */}
            <div className="relative aspect-video bg-background">
              {isLoaded ? (
                <Player
                  ref={playerRef}
                  component={RindexerPromo}
                  durationInFrames={450}
                  fps={30}
                  compositionWidth={1280}
                  compositionHeight={720}
                  style={{
                    width: "100%",
                    height: "100%",
                  }}
                  controls
                  autoPlay={false}
                  loop
                  clickToPlay
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-accent-dim flex items-center justify-center">
                    <svg
                      className="w-8 h-8 text-accent"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                      />
                    </svg>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
