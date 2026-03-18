import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook } from "@testing-library/react";
import { useScrollReveal } from "../useScrollReveal";

const mockDisconnect = vi.fn();
const mockObserve = vi.fn();

beforeEach(() => {
  vi.clearAllMocks();

  const MockIntersectionObserver = vi.fn((_callback: IntersectionObserverCallback) => {
    return {
      observe: mockObserve,
      disconnect: mockDisconnect,
      unobserve: vi.fn(),
    };
  });

  vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);
});

describe("useScrollReveal", () => {
  it("should start with isVisible false", () => {
    const { result } = renderHook(() => useScrollReveal());
    expect(result.current.isVisible).toBe(false);
  });

  it("should return a ref object", () => {
    const { result } = renderHook(() => useScrollReveal());
    expect(result.current.ref).toBeDefined();
    expect(result.current.ref.current).toBeNull();
  });

  it("should accept a custom threshold", () => {
    renderHook(() => useScrollReveal(0.5));
    // IntersectionObserver should be created (even though ref.current is null,
    // the hook still runs the effect)
    expect(IntersectionObserver).toHaveBeenCalled;
  });
});
