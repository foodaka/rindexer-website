"use client";

import { useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const tabs = [
  { id: "yaml", name: "YAML Config" },
  { id: "graphql", name: "GraphQL Query" },
  { id: "cli", name: "CLI Commands" },
];

const codeExamples = {
  yaml: `name: MyIndexer
description: Index ERC20 transfers
project_type: no-code

networks:
  - name: ethereum
    chain_id: 1
    rpc: https://eth.llamarpc.com

storage:
  postgres:
    enabled: true

contracts:
  - name: USDC
    details:
      - network: ethereum
        address: "0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48"
        start_block: "18000000"
    abi: ./abis/erc20.json
    include_events:
      - Transfer`,
  graphql: `# Query indexed Transfer events
query GetTransfers {
  transfers(
    first: 10
    orderBy: blockNumber
    orderDirection: desc
  ) {
    id
    from
    to
    value
    blockNumber
    transactionHash
  }
}

# Filter by address
query GetTransfersByAddress($address: String!) {
  transfers(where: { from: $address }) {
    to
    value
    blockNumber
  }
}`,
  cli: `# Install rindexer
curl -L https://rindexer.xyz/install.sh | bash

# Create a new project
rindexer new my-indexer --type no-code

# Start indexing with GraphQL API
rindexer start all

# Or start just the indexer
rindexer start indexer

# Or start just the GraphQL API
rindexer start graphql

# Add a new contract
rindexer add contract

# Generate code for Rust projects
rindexer codegen typings`,
};

export function CodeDemo() {
  const [activeTab, setActiveTab] = useState("yaml");
  const [copied, setCopied] = useState(false);
  const { ref, isVisible } = useScrollReveal();

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(codeExamples[activeTab as keyof typeof codeExamples]);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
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
          <span className="font-mono text-xs tracking-[0.1em] uppercase text-accent">Developer Experience</span>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-[-0.03em] text-text sm:text-5xl">
            Simple to configure, powerful to use
          </h2>
          <p className="mt-6 text-lg text-muted leading-relaxed">
            Configure your indexer with YAML, query with GraphQL, and manage
            with the CLI.
          </p>
        </div>

        <div
          className={`mx-auto mt-16 max-w-4xl transition-all duration-500 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div className="terminal-window">
            {/* Window header */}
            <div className="terminal-header justify-between">
              <div className="flex gap-2">
                <div className="terminal-dot red" />
                <div className="terminal-dot yellow" />
                <div className="terminal-dot green" />
              </div>

              {/* Copy button */}
              <button
                onClick={copyCode}
                className="flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium text-dimmed hover:text-text hover:bg-surface-raised transition-colors duration-150"
              >
                {copied ? (
                  <>
                    <svg className="w-4 h-4 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Copied!
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    Copy
                  </>
                )}
              </button>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-border bg-surface">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-5 py-3 text-sm font-medium transition-colors duration-150 ${
                    activeTab === tab.id
                      ? "text-accent"
                      : "text-dimmed hover:text-muted"
                  }`}
                >
                  {tab.name}
                  {activeTab === tab.id && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent" />
                  )}
                </button>
              ))}
            </div>

            {/* Code content */}
            <div className="relative min-h-[400px]">
              <pre className="border-0 rounded-none bg-transparent m-0">
                <code className="block p-6 text-sm leading-relaxed text-text font-mono">
                  {codeExamples[activeTab as keyof typeof codeExamples].split('\n').map((line, i) => (
                    <div
                      key={i}
                      className="hover:bg-surface -mx-6 px-6 transition-colors duration-100"
                    >
                      <span className="inline-block w-8 text-dimmed select-none text-right mr-4 font-mono">
                        {i + 1}
                      </span>
                      {line.startsWith('#') ? (
                        <span className="text-dimmed">{line}</span>
                      ) : line.includes(':') && !line.trim().startsWith('-') && !line.includes('//') ? (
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
                      ) : line.includes('$') ? (
                        <>
                          <span className="text-accent">$ </span>
                          <span className="text-text">{line.replace('$ ', '')}</span>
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
        </div>
      </div>
    </section>
  );
}
