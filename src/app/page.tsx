import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight, ArrowUpRight, CalendarCheck, FileText, MapPin } from "lucide-react";
import Hero from "@/components/Hero";
import Container from "@/components/Container";
import Section from "@/components/Section";
import ServiceCard from "@/components/ServiceCard";
import Button from "@/components/Button";
import FeaturedProject from "@/components/FeaturedProject";
import { featuredWork, experimentSlugs } from "@/lib/selected-work";
import { webProducts } from "@/lib/web-products";
import { AnimatedBorder } from "@/prism/components/animated-border";
import { siteContent } from "@/lib/content";
import { disciplines, websiteDiscipline } from "@/lib/studio";
import FaqSection from "@/components/FaqSection";
import { homeFaqs } from "@/lib/faqs";

export const metadata = {
  title: siteContent.meta.title,
  description: siteContent.meta.description,
};

const TRUST_ICONS = [CalendarCheck, MapPin, FileText];
const experiments = experimentSlugs.map((slug) => webProducts.find((p) => p.slug === slug)!);
const stagger = (i: number) => ({ "--i": i }) as CSSProperties;

export default function Home() {
  const { intro, process, trust, cta, contact } = siteContent;

  return (
    <>
      <Hero />

      {/* Who: one statement, set large. */}
      <Section reveal={false}>
        <Container>
          <div data-reveal className="grid gap-6 lg:grid-cols-[0.5fr_1.5fr] lg:gap-12">
            <p className="eyebrow pt-2">About</p>
            <p className="font-display text-[clamp(1.4rem,2.4vw,1.9rem)] leading-snug text-neutral-800 dark:text-neutral-200">
              {intro.text}
            </p>
          </div>
        </Container>
      </Section>

      {/* Selected work: three projects with room to show depth, chosen for the buyers this studio wants. */}
      <Section reveal={false} className="pt-0 md:pt-0">
        <Container>
          <div data-reveal className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow mb-3">Selected work</p>
              <h2 className="mb-4 text-4xl font-semibold text-black dark:text-white">Designed, built, shipped, run.</h2>
              <p className="max-w-2xl text-lg text-muted">
                Three projects I own end to end, each with what I did, what I decided and what is actually live. No
                client logos and no invented numbers.
              </p>
            </div>
            <Link
              href="/work"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-black hover:text-ink-accent dark:text-white"
            >
              All work
              <ArrowRight aria-hidden="true" size={15} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
          <div className="grid gap-8">
            {featuredWork.map((work, i) => (
              <FeaturedProject key={work.slug} work={work} index={i} />
            ))}
          </div>
        </Container>
      </Section>

      <Section reveal={false}>
        <Container>
          <div data-reveal className="mb-12">
            <p className="eyebrow mb-3">Services</p>
            <h2 className="mb-4 text-4xl font-semibold text-black dark:text-white">What the studio makes.</h2>
            <p className="max-w-2xl text-lg text-muted">
              Start with a website package, commission something bespoke, or bring me in as a specialist partner.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <ServiceCard title={websiteDiscipline.title} summary={websiteDiscipline.summary} href={websiteDiscipline.href} index={0} />
            {disciplines.map((d, i) => (
              <ServiceCard key={d.slug} title={d.title} summary={d.summary} href={`/services/${d.slug}`} index={(i + 1) % 3} />
            ))}
          </div>
          <p className="mt-8 text-sm text-muted">
            Also: <Link href="/services#contract" className="underline underline-offset-4">embedded contract work</Link>,{" "}
            <Link href="/services#audits" className="underline underline-offset-4">audits</Link> and{" "}
            <Link href="/app-review-rescue" className="underline underline-offset-4">App Review Rescue</Link>.
          </p>
        </Container>
      </Section>

      {/* Founder products: small on purpose. The full catalogue, experiments and iPhone apps are on the Work page. */}
      <Section reveal={false} className="border-y border-[var(--line)] bg-paper">
        <Container>
          <div data-reveal className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow mb-3">Founder products</p>
              <h2 className="text-3xl font-semibold text-black dark:text-white">Tools and experiments I run myself.</h2>
            </div>
            <Link href="/work" className="group inline-flex items-center gap-1.5 text-sm font-medium text-black hover:text-ink-accent dark:text-white">
              The full catalogue
              <ArrowRight aria-hidden="true" size={15} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
          <ul className="grid grid-cols-1 gap-x-10 gap-y-5 sm:grid-cols-2">
            {experiments.map((p) => (
              <li key={p.slug} className="border-t border-[var(--line)] pt-4">
                <a href={p.links[0].href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 font-medium text-black dark:text-white">
                  {p.title}
                  <ArrowUpRight aria-hidden="true" size={14} className="text-dim transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <p className="text-xs text-dim">{p.kind}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{p.oneLiner}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* How a contract starts: four steps on a line that draws itself as the section scrolls in. */}
      <Section reveal={false} className="border-y border-[var(--line)] bg-paper">
        <Container>
          <div data-reveal className="mb-12">
            <p className="eyebrow mb-3">Process</p>
            <h2 className="text-4xl font-semibold text-black dark:text-white">How a project starts.</h2>
          </div>
          <div className="relative">
            <div aria-hidden="true" className="absolute top-[18px] right-0 left-0 hidden h-px bg-[var(--line)] lg:block">
              <div className="timeline-fill h-full bg-ink-accent" />
            </div>
            <ol className="relative grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {process.map((step, index) => (
                <li key={step.title} data-reveal style={stagger(index)} className="flex flex-col">
                  <span className="mb-5 flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--line-strong)] bg-raised font-mono text-xs font-medium text-black dark:text-white">
                    0{index + 1}
                  </span>
                  <div className="flex-1 rounded-2xl border border-[var(--line)] bg-raised p-6">
                    <h3 className="mb-2 font-semibold text-black dark:text-white">{step.title}</h3>
                    <p className="text-sm leading-relaxed text-muted">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      <Section reveal={false} className="py-12 md:py-16">
        <Container>
          <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {trust.map((item, i) => {
              const Icon = TRUST_ICONS[i] ?? FileText;
              return (
                <li
                  key={item}
                  data-reveal
                  style={stagger(i)}
                  className="flex items-center gap-3 rounded-2xl border border-[var(--line)] px-5 py-4 text-sm text-neutral-700 dark:text-neutral-300"
                >
                  <Icon aria-hidden="true" size={18} className="shrink-0 text-ink-accent" />
                  {item}
                </li>
              );
            })}
          </ul>
        </Container>
      </Section>

      <Section reveal={false} className="pt-0">
        <Container>
          <div data-reveal>
            {/* Prism's border fills itself near-black; the light wash sits on an inner layer so it follows the theme. */}
            <AnimatedBorder borderRadius={24}>
              <div className="wash rounded-[22px] bg-background">
              <div className="mx-auto max-w-2xl px-6 py-16 text-center sm:py-20">
                <h2 className="mb-4 text-[clamp(1.9rem,3.6vw,2.8rem)] font-semibold leading-tight text-black dark:text-white">
                  {cta.heading}
                </h2>
                <p className="mb-8 text-lg text-muted">{cta.text}</p>
                <div className="flex flex-col justify-center gap-3 sm:flex-row">
                  <Button href="/contact" variant="primary" icon="arrow">
                    {cta.button}
                  </Button>
                  <Button href={`mailto:${contact.email}`} variant="ghost" icon="mail">
                    Email {contact.email}
                  </Button>
                </div>
              </div>
              </div>
            </AnimatedBorder>
          </div>
        </Container>
      </Section>
      <FaqSection faqs={homeFaqs} />
    </>
  );
}
