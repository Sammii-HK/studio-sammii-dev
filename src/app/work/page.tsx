import Link from "next/link";
import Container from "@/components/Container";
import Section from "@/components/Section";
import Button from "@/components/Button";
import CaseStudyCard from "@/components/CaseStudyCard";
import { WebProductGrid } from "@/components/WebProducts";
import { caseStudies } from "@/lib/case-studies";
import { webProducts } from "@/lib/web-products";

export const metadata = {
  title: "Work | Studio Sammii",
  description:
    "Products, apps, developer tools and creative work designed and built by Sammii Kellow: Lunary, Saer, Prism, shipped iPhone apps and an automated operations system.",
  alternates: { canonical: "/work" },
};

const PRODUCTS = ["lunary", "saer", "prism"];
const APPS = ["iprep", "strata", "crystal-index", "ceres", "postready"];
const SYSTEMS = ["content-ops-fleet"];

const pick = (slugs: string[]) => slugs.map((slug) => caseStudies.find((c) => c.slug === slug)!);

export default function WorkPage() {
  const tools = webProducts.filter((p) => p.category === "Developer tool");
  const creative = webProducts.filter((p) => p.category === "Creative work");

  return (
    <>
      <Section className="wash border-b border-[var(--line)]">
        <Container>
          <div className="max-w-3xl">
            <h1 className="text-4xl font-semibold tracking-tight mb-6 dark:text-white">Work</h1>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Products, apps, developer tools and creative work, all designed and built by me. Open a case study for the
              detail behind each.
            </p>
          </div>
        </Container>
      </Section>

      <Section reveal={false}>
        <Container>
          <h2 data-reveal className="mb-8 text-3xl font-semibold text-black dark:text-white">Products</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {pick(PRODUCTS).map((study, i) => (
              <CaseStudyCard key={study.slug} study={study} index={i % 3} />
            ))}
          </div>
        </Container>
      </Section>

      <Section reveal={false} className="border-t border-[var(--line)] bg-paper">
        <Container>
          <h2 data-reveal className="mb-8 text-3xl font-semibold text-black dark:text-white">iPhone apps and systems</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[...pick(APPS), ...pick(SYSTEMS)].map((study, i) => (
              <CaseStudyCard key={study.slug} study={study} index={i % 3} />
            ))}
          </div>
        </Container>
      </Section>

      <Section reveal={false} className="border-t border-[var(--line)]">
        <Container>
          <h2 data-reveal className="mb-8 text-3xl font-semibold text-black dark:text-white">Developer tools</h2>
          <WebProductGrid products={tools} />
        </Container>
      </Section>

      <Section reveal={false} className="border-t border-[var(--line)] bg-paper">
        <Container>
          <h2 data-reveal className="mb-8 text-3xl font-semibold text-black dark:text-white">Creative work</h2>
          <WebProductGrid products={creative} />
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
