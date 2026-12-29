"use client";
import { useSyncExternalStore } from "react";

const noop = () => () => {};

// Reads a URL query parameter on the client (works with static export, no Suspense needed).
// Returns undefined during server render / hydration, then the value (or null if absent).
export function useQueryParam(name: string): string | null | undefined {
  return useSyncExternalStore(
    noop,
    () => new URLSearchParams(window.location.search).get(name),
    () => undefined,
  );
}
