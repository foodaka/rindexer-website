"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const categories = [
  {
    name: "Storage",
    items: ["PostgreSQL", "ClickHouse"],
  },
  {
    name: "Streaming",
    items: ["Kafka", "Redis", "RabbitMQ", "AWS SNS", "AWS SQS", "Webhook"],
  },
  {
    name: "Notifications",
    items: ["Telegram", "Discord", "Slack"],
  },
  {
    name: "Deployment",
    items: ["Docker", "Kubernetes"],
  },
];

export function Integrations() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section ref={ref} className="relative bg-background py-[140px] overflow-hidden">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div
          className={`mx-auto max-w-2xl text-center transition-all duration-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <span className="font-mono text-xs tracking-[0.1em] uppercase text-accent">Integrations</span>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-[-0.03em] text-text sm:text-5xl">
            Works with your stack
          </h2>
          <p className="mt-6 text-lg text-muted leading-relaxed">
            Store data in PostgreSQL, stream to message queues, send
            notifications, and deploy anywhere.
          </p>
        </div>

        <div
          className={`mx-auto mt-16 max-w-3xl grid grid-cols-1 sm:grid-cols-2 gap-12 transition-all duration-500 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          {categories.map((category) => (
            <div key={category.name}>
              <h3 className="font-mono text-xs tracking-[0.1em] uppercase text-accent mb-4">
                {category.name}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md bg-surface px-3 py-2 text-sm font-mono text-muted border border-border"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
