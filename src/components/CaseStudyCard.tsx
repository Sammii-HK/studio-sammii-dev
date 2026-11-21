import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight, Workflow } from "lucide-react";
import type { CaseStudy } from "@/lib/case-studies";
import { SpotlightCard } from "@/prism/primitives/spotlight-card";

/**
 * One case study. Prism's SpotlightCard lights the border from wherever the pointer is; the title is the link and
 * stretches over the whole card. `index` staggers the scroll reveal across a row.
 */
export default function CaseStudyCard({ study, index = 0 }: { study: CaseStudy; index?: number }) {
  return (
    <div data-reveal className="h-full" style={{ "--i": index } as CSSProperties}>
      <SpotlightCard className="group relative flex h-full flex-col rounded-2xl !border-[var(--line)] bg-raised p-6 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-30px_rgba(75,69,214,0.35)]">
        <div className="mb-4 flex items-center gap-4">
          {study.icon ? (
            <Image
              src={study.icon}
              alt=""
              width={48}
              height={48}
              className="h-12 w-12 rounded-xl border border-[var(--line)]"
            />
          ) : (
            <span
              aria-hidden="true"
              className="flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--line)] bg-[linear-gradient(135deg,var(--lavender),var(--rose)_55%,var(--mint))] text-neutral-900"
            >
              <Workflow size={22} strokeWidth={2} />
            </span>
          )}
          <div>
            <h3 className="text-lg font-semibold text-black dark:text-white">
              <Link href={`/work/${study.slug}`} className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:[outline:2px_solid_currentColor] focus-visible:after:[outline-offset:3px]">
                {study.title}
              </Link>
            </h3>
            <p className="text-xs text-dim">{study.kind}</p>
          </div>
        </div>
        <p className="mb-4 flex-1 text-sm leading-relaxed text-muted">{study.oneLiner}</p>
        <div className="mb-5 flex flex-wrap gap-1.5">
          {study.stack.slice(0, 4).map((item) => (
            <span key={item} className="rounded-md bg-black/[0.04] px-2 py-0.5 text-xs text-muted dark:bg-white/[0.06]">
              {item}
            </span>
          ))}
        </div>
        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors group-hover:text-black dark:group-hover:text-white">
          Read case study
          <ArrowRight aria-hidden="true" size={15} className="transition-transform duration-200 group-hover:translate-x-0.5" />
        </span>
      </SpotlightCard>
    </div>
  );
}
