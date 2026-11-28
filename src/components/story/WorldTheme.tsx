"use client";

import { useEffect } from "react";

/** Hands the world's colours to the site chrome (header) while the world is open. */
export function WorldTheme({ bg, ink }: { bg: string; ink: string }) {
  useEffect(() => {
    const root = document.documentElement.style;
    root.setProperty("--w-bg", bg);
    root.setProperty("--w-ink", ink);
    return () => {
      root.removeProperty("--w-bg");
      root.removeProperty("--w-ink");
    };
  }, [bg, ink]);
  return null;
}
