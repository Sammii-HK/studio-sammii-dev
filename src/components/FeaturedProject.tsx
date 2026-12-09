import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SpotlightCard } from "@/prism/primitives/spotlight-card";
import type { FeaturedWork } from "@/lib/selected-work";

const link =
  "inline-flex items-center gap-1 text-sm font-medium text-black underline decoration-[var(--line-strong)] underline-offset-4 hover:decoration-current dark:text-white";

/** One selected project: a strong image, what it is, what I delivered, a couple of proof points, then the case study. */
export default function FeaturedProject({ work, index = 0 }: { work: FeaturedWork; index?: number }) {
  const flip = index % 2 === 1;
  return (
    <article data-reveal className="scroll-mt-24">
      <SpotlightCard className="overflow-hidden rounded-3xl !border-[var(--line)] bg-raised">
        <div className={`grid ${flip ? "lg:grid-cols-[1fr_1.5fr]" : "lg:grid-cols-[1.5fr_1fr]"}`}>
          <div className={`flex items-center ${flip ? "lg:order-2" : ""}`} style={{ background: work.imageBg }}>
            <Image
              src={work.image}
              alt={work.imageAlt}
              width={work.imageSize.width}
              height={work.imageSize.height}
              sizes="(min-width: 1024px) 660px, 100vw"
              className="h-auto w-full"
            />
          </div>

          <div className={`flex flex-col justify-center border-t border-[var(--line)] p-6 sm:p-9 lg:border-t-0 lg:border-[var(--line)] ${flip ? "lg:border-r" : "lg:border-l"}`}>
            <h3 className="font-display text-3xl font-semibold text-black dark:text-white">{work.title}</h3>
            <p className="mt-1 text-dim">{work.tagline}</p>
            <p className="mt-1 text-xs text-muted">{work.status}</p>

            <p className="mt-5 leading-relaxed text-neutral-800 dark:text-neutral-200">{work.summary}</p>

            <ul className="mt-4 space-y-1.5">
              {work.proof.map((p) => (
                <li key={p} className="flex items-start text-sm leading-relaxed text-muted">
                  <span className="mr-2 text-neutral-400" aria-hidden="true">•</span>
                  {p}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
              <Link href={`/work/${work.slug}`} className={link}>
                Read the case study
                <ArrowRight aria-hidden="true" size={14} />
              </Link>
              <a href={work.link.href} target="_blank" rel="noopener noreferrer" className={link}>
                {work.link.label}
                <ArrowUpRight aria-hidden="true" size={14} />
              </a>
            </div>
          </div>
        </div>
      </SpotlightCard>
    </article>
  );
}
