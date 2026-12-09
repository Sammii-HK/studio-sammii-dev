import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SpotlightCard } from "@/prism/primitives/spotlight-card";
import type { FeaturedWork } from "@/lib/selected-work";

const label = "mb-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-dim";
const link =
  "inline-flex items-center gap-1 text-sm font-medium text-black underline decoration-[var(--line-strong)] underline-offset-4 hover:decoration-current dark:text-white";

/** One selected project with room to show depth: the brief, my role, the decision, what is verified and how mature it is. */
export default function FeaturedProject({ work, index = 0 }: { work: FeaturedWork; index?: number }) {
  const flip = index % 2 === 1;
  return (
    <article data-reveal className="scroll-mt-24" style={{ "--i": 0 } as CSSProperties}>
      <SpotlightCard className="overflow-hidden rounded-3xl !border-[var(--line)] bg-raised">
        <div className={`grid lg:grid-cols-2 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
          <div className="border-b border-[var(--line)] bg-paper lg:border-b-0 lg:[&:not(:last-child)]:border-r">
            <Image
              src={work.image}
              alt={work.imageAlt}
              width={1600}
              height={1000}
              sizes="(min-width: 1024px) 600px, 100vw"
              className="h-full max-h-[460px] w-full object-cover object-left-top lg:max-h-none"
            />
          </div>

          <div className="flex flex-col p-6 sm:p-8">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-[var(--line-strong)] px-3 py-1 text-xs font-medium text-black dark:text-white">
                {work.classification}
              </span>
              <span className="rounded-full bg-black/[0.05] px-3 py-1 text-xs text-muted dark:bg-white/[0.08]">{work.maturity}</span>
            </div>
            <h3 className="font-display text-3xl font-semibold text-black dark:text-white">{work.title}</h3>
            <p className="mt-1 text-sm text-dim">{work.kind}</p>

            <p className="mt-5 leading-relaxed text-neutral-800 dark:text-neutral-200">{work.brief}</p>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <p className={label}>My role</p>
                <p className="text-sm leading-relaxed text-muted">{work.role}</p>
              </div>
              <div>
                <p className={label}>{work.decision.title}</p>
                <p className="text-sm leading-relaxed text-muted">{work.decision.body}</p>
              </div>
            </div>

            <div className="mt-5">
              <p className={label}>What shipped</p>
              <ul className="space-y-1.5">
                {work.delivered.map((d) => (
                  <li key={d} className="flex items-start text-sm leading-relaxed text-muted">
                    <span className="mr-2 text-neutral-400" aria-hidden="true">•</span>
                    {d}
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-muted">
              <span className="font-medium text-black dark:text-white">Availability: </span>
              {work.availability}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
              <Link href={`/work/${work.slug}`} className={link}>
                Read the case study
                <ArrowRight aria-hidden="true" size={14} />
              </Link>
              {work.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={link}>
                  {l.label}
                  <ArrowUpRight aria-hidden="true" size={14} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </SpotlightCard>
    </article>
  );
}
