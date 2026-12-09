import Image from "next/image";
import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight, MapPin, Clock } from "lucide-react";
import Container from "./Container";
import Button from "./Button";
import { SpotlightCard } from "@/prism/primitives/spotlight-card";
import { PulseDot } from "@/prism/components/pulse-dot";
import { siteContent } from "@/lib/content";
import { caseStudies } from "@/lib/case-studies";
import { routes } from "@/lib/studio";

const rise = (i: number) => ({ "--i": i }) as CSSProperties;

/**
 * The hero: who, what and how to start on the left; on the right, the three ways to work with the studio and the
 * products shipped so far. Sits on the same pastel wash as sammii.dev.
 */
export default function Hero() {
  const { hero, contact } = siteContent;
  const shipped = caseStudies.filter((s) => s.icon && s.status.startsWith("Live"));
  // The last word of the title carries the accent ink.
  const cut = hero.title.lastIndexOf(" ");
  const lead = hero.title.slice(0, cut);
  const last = hero.title.slice(cut + 1);

  return (
    <section className="wash border-b border-[var(--line)]">
      <Container>
        <div className="hero-drift grid items-center gap-12 py-20 md:py-28 lg:grid-cols-[1.35fr_1fr]">
          <div>
            <p className="rise eyebrow mb-6" style={rise(0)}>
              {hero.eyebrow}
            </p>
            <h1
              className="rise text-[clamp(2.6rem,5.6vw,4.4rem)] font-semibold leading-[1.04] text-black dark:text-white"
              style={rise(1)}
            >
              {lead} <span className="ink-accent">{last}</span>.
            </h1>
            <p className="rise mt-6 max-w-2xl text-lg leading-relaxed text-muted" style={rise(2)}>
              {hero.subhead}
            </p>
            <div className="rise mt-8 flex flex-col gap-3 sm:flex-row" style={rise(3)}>
              <Button href={hero.primaryCTA.href} variant="primary" icon="arrow">
                {hero.primaryCTA.text}
              </Button>
              <Button href={hero.secondaryCTA.href} variant="ghost">
                {hero.secondaryCTA.text}
              </Button>
            </div>
          </div>

          <div className="rise" style={rise(3)}>
            <SpotlightCard className="rounded-2xl !border-[var(--line)] bg-raised/80 p-6 shadow-[0_30px_80px_-40px_rgba(75,69,214,0.35)] backdrop-blur-xl sm:p-7">
              <div className="flex items-center gap-3">
                <PulseDot size={9} colour="#22c55e" />
                <h2 className="font-sans text-sm font-semibold tracking-normal text-black dark:text-white">
                  Taking new projects
                </h2>
              </div>
              <ul className="mt-4 divide-y divide-[var(--line)] border-y border-[var(--line)]">
                {routes.map((route) => (
                  <li key={route.id}>
                    <Link href={route.cta.href} className="group flex items-start justify-between gap-3 py-3.5">
                      <span>
                        <span className="block font-medium text-black dark:text-white">{route.title}</span>
                        <span className="mt-0.5 block text-sm leading-snug text-muted">{route.summary}</span>
                      </span>
                      <ArrowRight aria-hidden="true" size={16} className="mt-1 shrink-0 text-dim transition-transform duration-200 group-hover:translate-x-0.5" />
                    </Link>
                  </li>
                ))}
              </ul>
              <dl className="mt-5 grid gap-3 text-sm">
                <div className="flex items-start gap-3">
                  <dt className="sr-only">Location</dt>
                  <MapPin aria-hidden="true" size={16} className="mt-0.5 shrink-0 text-dim" />
                  <dd className="text-neutral-800 dark:text-neutral-200">Working remotely with clients and agencies.</dd>
                </div>
                <div className="flex items-start gap-3">
                  <dt className="sr-only">Response time</dt>
                  <Clock aria-hidden="true" size={16} className="mt-0.5 shrink-0 text-dim" />
                  <dd className="text-neutral-800 dark:text-neutral-200">Replies within one working day.</dd>
                </div>
              </dl>
              <div className="mt-5 border-t border-[var(--line)] pt-5">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-dim">Shipped and live</p>
                <ul className="mt-3 flex flex-wrap gap-2" aria-label="Products shipped">
                  {shipped.map((s) => (
                    <li key={s.slug}>
                      <a href={`/work/${s.slug}`} title={s.title} className="block rounded-[11px] transition-transform duration-200 hover:-translate-y-0.5">
                        <Image src={s.icon!} alt={s.title} width={40} height={40} className="h-10 w-10 rounded-[11px] border border-[var(--line)]" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href={`mailto:${contact.email}`}
                className="mt-5 inline-flex text-sm font-medium text-black underline decoration-[var(--line-strong)] underline-offset-4 hover:decoration-current dark:text-white"
              >
                {contact.email}
              </a>
            </SpotlightCard>
          </div>
        </div>
      </Container>
    </section>
  );
}
