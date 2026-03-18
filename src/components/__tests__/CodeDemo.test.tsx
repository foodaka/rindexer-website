import React from "react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { CodeDemo } from "../CodeDemo";

beforeEach(() => {
  vi.clearAllMocks();

  const MockIntersectionObserver = vi.fn((_callback: IntersectionObserverCallback) => {
    return {
      observe: vi.fn(),
      disconnect: vi.fn(),
      unobserve: vi.fn(),
    };
  });

  vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);
});

describe("CodeDemo", () => {
  it("should render tab buttons", () => {
    render(React.createElement(CodeDemo));
    expect(screen.getByText("YAML Config")).toBeDefined();
    expect(screen.getByText("GraphQL Query")).toBeDefined();
    expect(screen.getByText("CLI Commands")).toBeDefined();
  });

  it("should show YAML content by default", () => {
    render(React.createElement(CodeDemo));
    expect(screen.getByText(/MyIndexer/)).toBeDefined();
  });

  it("should switch tabs when clicked", () => {
    render(React.createElement(CodeDemo));

    fireEvent.click(screen.getByText("CLI Commands"));
    expect(screen.getByText(/rindexer new/)).toBeDefined();

    fireEvent.click(screen.getByText("GraphQL Query"));
    expect(screen.getAllByText(/GetTransfers/).length).toBeGreaterThan(0);
  });
});
