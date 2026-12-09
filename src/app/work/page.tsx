import Link from "next/link";
import Container from "@/components/Container";
import Section from "@/components/Section";
import Button from "@/components/Button";
import CaseStudyCard from "@/components/CaseStudyCard";
import FeaturedProject from "@/components/FeaturedProject";
import { WebProductGrid } from "@/components/WebProducts";
import { caseStudies } from "@/lib/case-studies";
import { featuredWork, professionalWork, experimentSlugs } from "@/lib/selected-work";
import { webProducts } from "@/lib/web-products";

export const metadata = {
  title: "Work | Studio Sammii",
  description:
    "Selected work and the wider catalogue: Lunary, Saer and Prism in depth, professional work, shipped iPhone apps, an operations stack and experiments, designed and built by Sammii Kellow.",
  alternates: { canonical: "/work" },
};

const APPS = ["iprep", "strata", "crystal-index", "ceres", "postready"];
const OPERATIONS = ["content-ops-fleet"];

export default function WorkPage() {
  const apps = APPS.map((slug) => caseStudies.find((c) => c.slug === slug)!);
  const ops = OPERATIONS.map((slug) => caseStudies.find((c) => c.slug === slug)!);
  const experiments = experimentSlugs.map((slug) => webProducts.find((p) => p.slug === slug)!);

  return (
    <>
      <Section className="wash border-b border-[var(--line)]">
        <Container>
          <div className="max-w-3xl">
            <h1 className="text-4xl font-semibold tracking-tight mb-6 dark:text-white">Work</h1>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Three projects in depth, then everything else, sorted by what it actually is: professional work, products
              I operate, apps, and experiments. Each is labelled so you can tell client work from my own.
            </p>
          </div>
        </Container>
      </Section>

      <Section reveal={false}>
        <Container>
          <h2 data-reveal className="mb-8 text-3xl font-semibold text-black dark:text-white">Selected work</h2>
          <div className="grid gap-8">
            {featuredWork.map((work, i) => (
              <FeaturedProject key={work.slug} work={work} index={i} />
            ))}
          </div>
        </Container>
      </Section>

      <Section reveal={false} className="border-t border-[var(--line)]">
        <Container>
          <h2 data-reveal className="mb-3 text-3xl font-semibold text-black dark:text-white">Professional work</h2>
          <p className="mb-8 max-w-2xl text-muted">
            Work done inside a team or company. I have no client case studies to show yet, and I would rather say so than
            imply them.
          </p>
          <div className="grid gap-6">
            {professionalWork.map((job) => (
              <div key={job.org} className="rounded-2xl border border-[var(--line)] bg-raised p-6 sm:p-8">
                <h3 className="text-xl font-semibold text-black dark:text-white">{job.org}</h3>
                <p className="mb-4 text-sm text-dim">{job.role}</p>
                <ul className="max-w-3xl space-y-2">
                  {job.points.map((point) => (
                    <li key={point} className="flex items-start leading-relaxed text-muted">
                      <span className="mr-2 text-neutral-400" aria-hidden="true">•</span>
                      {point}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-muted">{job.note}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section reveal={false} className="border-t border-[var(--line)] bg-paper">
        <Container>
          <h2 data-reveal className="mb-3 text-3xl font-semibold text-black dark:text-white">Apps and systems I run</h2>
          <p className="mb-8 max-w-2xl text-muted">
            iPhone apps I designed and built, and the automated system behind my products. Release status is shown on each.
          </p>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[...apps, ...ops].map((study, i) => (
              <CaseStudyCard key={study.slug} study={study} index={i % 3} />
            ))}
          </div>
        </Container>
      </Section>

      <Section reveal={false} className="border-t border-[var(--line)]">
        <Container>
          <h2 data-reveal className="mb-3 text-3xl font-semibold text-black dark:text-white">Experiments and tools</h2>
          <p className="mb-8 max-w-2xl text-muted">
            Smaller things I made to explore an idea. They are not client work, and they are here as evidence of range.
          </p>
          <WebProductGrid products={experiments} />
        </Container>
      </Section>

      <Section className="bg-neutral-50 dark:bg-neutral-950">
        <Container>
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-neutral-600 dark:text-neutral-400 mb-6">
              Happy to walk through any of these, and the code behind them, on a call.
            </p>
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <Button href="/contact" variant="primary" icon="arrow">Start a project</Button>
              <Link href="/agencies" className="inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-black underline underline-offset-4 dark:text-white">
                I am an agency
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
