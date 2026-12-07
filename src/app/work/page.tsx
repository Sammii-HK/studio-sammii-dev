import Container from "@/components/Container";
import Section from "@/components/Section";
import Button from "@/components/Button";
import CaseStudyCard from "@/components/CaseStudyCard";
import WebProducts from "@/components/WebProducts";
import { caseStudies } from "@/lib/case-studies";

export const metadata = {
  title: "Work | Studio Sammii",
  description: "Live web products and case studies: Saer, Lunary, Prism, shipped iOS apps and an automated operations stack, designed and built by Sammii Kellow.",
};

export default function WorkPage() {
  return (
    <>
      <Section className="wash border-b border-[var(--line)]">
        <Container>
          <div className="max-w-3xl">
            <h1 className="text-4xl font-semibold tracking-tight mb-6 dark:text-white">
              Selected work
            </h1>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Everything here I designed and built myself. Open the live web products, or read a case study for the
              problem, what I did and what it shows about how I&apos;d work on your team.
            </p>
          </div>
        </Container>
      </Section>

      <Section reveal={false}>
        <Container>
          <h2 data-reveal className="mb-8 text-3xl font-semibold text-black dark:text-white">Live on the web</h2>
          <WebProducts />
        </Container>
      </Section>

      <Section reveal={false} className="border-t border-[var(--line)]">
        <Container>
          <h2 data-reveal className="mb-8 text-3xl font-semibold text-black dark:text-white">Case studies</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {caseStudies.map((study) => (
              <CaseStudyCard key={study.slug} study={study} />
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-neutral-50 dark:bg-neutral-950">
        <Container>
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-neutral-600 dark:text-neutral-400 mb-6">
              Happy to walk through any of these, and the code behind them, on a call.
            </p>
            <Button href="/contact?topic=contract" variant="primary">Start a conversation</Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
