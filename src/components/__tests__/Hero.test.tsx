import React from "react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Hero } from "../Hero";

beforeEach(() => {
  vi.clearAllMocks();
});

describe("Hero", () => {
  it("should render the headline", () => {
    render(React.createElement(Hero));
    expect(screen.getByText("Blazing Fast")).toBeDefined();
    expect(screen.getByText("EVM Indexing")).toBeDefined();
  });

  it("should render the install command", () => {
    render(React.createElement(Hero));
    expect(screen.getByText("curl -L https://rindexer.xyz/install.sh | bash")).toBeDefined();
  });

  it("should copy to clipboard when copy button is clicked", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, {
      clipboard: { writeText },
    });

    render(React.createElement(Hero));
    const copyButton = screen.getByTitle("Copy to clipboard");
    fireEvent.click(copyButton);

    expect(writeText).toHaveBeenCalledWith(
      "curl -L https://rindexer.xyz/install.sh | bash"
    );
  });

  it("should handle clipboard failure gracefully", () => {
    Object.assign(navigator, {
      clipboard: {
        writeText: vi.fn().mockRejectedValue(new Error("Not allowed")),
      },
    });

    render(React.createElement(Hero));
    const copyButton = screen.getByTitle("Copy to clipboard");

    // Should not throw
    expect(() => fireEvent.click(copyButton)).not.toThrow();
  });
});
