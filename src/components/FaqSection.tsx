import Container from "@/components/Container";
import Section from "@/components/Section";
import JsonLd from "@/components/JsonLd";
import type { Faq } from "@/lib/faqs";

/** Visible questions and answers plus matching FAQPage structured data. */
export default function FaqSection({ faqs, heading = "Common questions" }: { faqs: Faq[]; heading?: string }) {
  return (
    <Section reveal={false}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
      <Container>
        <h2 className="mb-8 text-3xl font-semibold text-black dark:text-white">{heading}</h2>
        <dl className="grid max-w-3xl gap-6">
          {faqs.map((f) => (
            <div key={f.q} className="border-b border-[var(--line)] pb-6">
              <dt className="mb-2 text-lg font-medium text-black dark:text-white">{f.q}</dt>
              <dd className="leading-relaxed text-muted">{f.a}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </Section>
  );
}
