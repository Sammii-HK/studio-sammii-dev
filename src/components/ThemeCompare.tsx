"use client";

import { useState } from "react";
import ThemedImage from "./ThemedImage";
import type { ProjectShot } from "@/lib/project-media";

/**
 * A case-study screenshot with a labelled Light / Dark toggle. It starts on whichever theme Studio is showing;
 * pressing a button overrides the site theme for this figure only, and pressing it again hands control back.
 */
export default function ThemeCompare({
  shot,
  label,
  priority = false,
}: {
  shot: ProjectShot;
  label?: string;
  priority?: boolean;
}) {
  const [force, setForce] = useState<"light" | "dark" | undefined>();
  const btn = (mode: "light" | "dark", text: string) => (
    <button
      type="button"
      aria-pressed={force === mode}
      onClick={() => setForce(force === mode ? undefined : mode)}
      className="rounded-full border border-[var(--line-strong)] px-3 py-1 text-xs font-medium text-neutral-700 transition-colors hover:bg-black/5 aria-pressed:bg-black aria-pressed:text-white dark:text-neutral-300 dark:hover:bg-white/10 dark:aria-pressed:bg-white dark:aria-pressed:text-black"
    >
      {text}
    </button>
  );
  return (
    <figure className="mt-10 w-full max-w-5xl">
      <div className="mb-3 flex flex-wrap items-center gap-2" role="group" aria-label={`${label ?? "Screenshot"} theme`}>
        {label && <span className="mr-2 text-sm text-muted">{label}</span>}
        {btn("light", "Light")}
        {btn("dark", "Dark")}
      </div>
      <ThemedImage
        shot={shot}
        force={force}
        priority={priority}
        sizes="(min-width: 1024px) 1024px, 100vw"
        className="overflow-hidden rounded-2xl border border-[var(--line)]"
      />
    </figure>
  );
}
