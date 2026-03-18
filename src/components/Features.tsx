"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import Link from "next/link";

const yamlCode = `name: MyIndexer
description: Index ERC20 transfers
project_type: no-code

networks:
  - name: ethereum
    chain_id: 1
    rpc: https://eth.llamarpc.com

contracts:
  - name: USDC
    details:
      - network: ethereum
        address: "0xa0b8...3606eb48"
        start_block: "18000000"
    abi: ./abis/erc20.json
    include_events:
      - Transfer`;

const graphqlCode = `query GetTransfers {
  transfers(
    first: 10
    orderBy: blockNumber
    orderDirection: desc
  ) {
    from
    to
    value
    blockNumber
    transactionHash
  }
}`;

export function Features() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section ref={ref} className="relative bg-background py-[140px] overflow-hidden">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        {/* Feature 1: No-Code Configuration */}
        <div
          className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center transition-all duration-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div>
            <span className="font-mono text-xs tracking-[0.1em] uppercase text-accent">No-Code Configuration</span>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-[-0.03em] text-text">
              Define your indexer in YAML
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              No programming required. Specify your contracts, networks, and events in a simple YAML file. rindexer handles the rest — storage, API generation, and real-time streaming.
            </p>
            <Link
              href="https://rindexer.xyz/docs/start-building/no-code"
              className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors duration-150 hover:text-[#D97706]"
            >
              Read the docs
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
          <div className="terminal-window">
            <div className="terminal-header">
              <div className="terminal-dot red" />
              <div className="terminal-dot yellow" />
              <div className="terminal-dot green" />
              <span className="ml-3 text-xs text-dimmed font-mono">rindexer.yaml</span>
            </div>
            <pre className="border-0 rounded-none bg-transparent m-0">
              <code className="block p-6 text-sm leading-relaxed text-text font-mono">
                {yamlCode.split('\n').map((line, i) => (
                  <div key={i}>
                    {line.startsWith('#') ? (
                      <span className="text-dimmed">{line}</span>
                    ) : line.includes(':') && !line.trim().startsWith('-') ? (
                      <>
                        <span className="text-[#67e8f9]">{line.split(':')[0]}</span>
                        <span className="text-dimmed">:</span>
                        <span className="text-accent">{line.split(':').slice(1).join(':')}</span>
                      </>
                    ) : line.trim().startsWith('-') ? (
                      <>
                        <span className="text-accent">{line.match(/^\s*/)?.[0]}- </span>
                        <span className="text-text">{line.trim().slice(2)}</span>
                      </>
                    ) : (
                      <span>{line}</span>
                    )}
                  </div>
                ))}
              </code>
            </pre>
          </div>
        </div>

        {/* Feature 2: Built for Speed */}
        <div
          className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mt-[140px] transition-all duration-500 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div className="order-2 lg:order-1 terminal-window">
            <div className="terminal-header">
              <div className="terminal-dot red" />
              <div className="terminal-dot yellow" />
              <div className="terminal-dot green" />
              <span className="ml-3 text-xs text-dimmed font-mono">performance</span>
            </div>
            <div className="p-6 font-mono text-sm space-y-4">
              <div className="text-dimmed">$ rindexer start all</div>
              <div className="space-y-1">
                <div className="text-success">Indexing started...</div>
                <div className="text-text">Network: Ethereum (chain_id: 1)</div>
                <div className="text-text">Contract: USDC</div>
                <div className="text-text">Events: Transfer</div>
              </div>
              <div className="border-t border-border pt-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted">Blocks processed</span>
                  <span className="text-accent font-semibold">1,247,832</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Events indexed</span>
                  <span className="text-accent font-semibold">3,891,204</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Processing speed</span>
                  <span className="text-accent font-semibold">12,450 blocks/s</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Memory usage</span>
                  <span className="text-success font-semibold">48 MB</span>
                </div>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <span className="font-mono text-xs tracking-[0.1em] uppercase text-accent">Built for Speed</span>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-[-0.03em] text-text">
              Rust-powered performance
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              Written in Rust for maximum throughput with minimal resource usage. Process millions of events while keeping memory consumption low. No garbage collection pauses, no runtime overhead.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-6">
              <div>
                <div className="font-display text-3xl font-bold text-text">12K+</div>
                <div className="font-mono text-xs tracking-wider uppercase text-dimmed mt-1">blocks/sec</div>
              </div>
              <div>
                <div className="font-display text-3xl font-bold text-text">48 MB</div>
                <div className="font-mono text-xs tracking-wider uppercase text-dimmed mt-1">avg memory</div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature 3: Any EVM Chain + GraphQL */}
        <div
          className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mt-[140px] transition-all duration-500 delay-[400ms] ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div>
            <span className="font-mono text-xs tracking-[0.1em] uppercase text-accent">Any EVM Chain + Instant GraphQL</span>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-[-0.03em] text-text">
              Universal chain support with auto-generated APIs
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              Works with Ethereum, Polygon, Arbitrum, Optimism, Base, and any EVM-compatible chain. Your indexed data is instantly queryable through an auto-generated GraphQL API — zero setup required.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {["Ethereum", "Polygon", "Arbitrum", "Optimism", "Base", "BSC", "Avalanche"].map((chain) => (
                <span
                  key={chain}
                  className="rounded-md bg-surface px-3 py-1.5 text-sm font-mono text-muted border border-border"
                >
                  {chain}
                </span>
              ))}
            </div>
          </div>
          <div className="terminal-window">
            <div className="terminal-header">
              <div className="terminal-dot red" />
              <div className="terminal-dot yellow" />
              <div className="terminal-dot green" />
              <span className="ml-3 text-xs text-dimmed font-mono">graphql</span>
            </div>
            <pre className="border-0 rounded-none bg-transparent m-0">
              <code className="block p-6 text-sm leading-relaxed text-text font-mono">
                {graphqlCode.split('\n').map((line, i) => (
                  <div key={i}>
                    {line.startsWith('#') ? (
                      <span className="text-dimmed">{line}</span>
                    ) : line.includes('{') || line.includes('}') || line.includes('(') || line.includes(')') ? (
                      <span className="text-[#67e8f9]">{line}</span>
                    ) : line.includes(':') ? (
                      <>
                        <span className="text-text">{line.split(':')[0]}</span>
                        <span className="text-dimmed">:</span>
                        <span className="text-accent">{line.split(':').slice(1).join(':')}</span>
                      </>
                    ) : (
                      <span className="text-text">{line}</span>
                    )}
                  </div>
                ))}
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
