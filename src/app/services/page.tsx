import Container from "@/components/Container";
import Section from "@/components/Section";
import Button from "@/components/Button";
import ServiceCard from "@/components/ServiceCard";
import { siteContent } from "@/lib/content";
import { routes, disciplines, websiteDiscipline } from "@/lib/studio";
import FaqSection from "@/components/FaqSection";
import { servicesFaqs } from "@/lib/faqs";

export const metadata = {
  title: "Services | Studio Sammii",
  description:
    "Website design and development, creative technology, design engineering, motion, information design, generative design and AI experiences, from an independent studio in London.",
  alternates: { canonical: "/services" },
};

const anchors = ["contract", "design-systems", "audits", "app-review-rescue"];

export default function ServicesPage() {
  const { services, availability } = siteContent;

  return (
    <>
      <Section className="wash border-b border-[var(--line)]">
        <Container>
          <div className="max-w-3xl">
            <h1 className="text-4xl font-semibold tracking-tight mb-6 dark:text-white">What you can commission</h1>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
              An independent creative technology studio working across design, code, motion and emerging technologies.
              Start with a website package, commission something bespoke, or bring me in as a specialist partner.
            </p>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <p className="eyebrow mb-3">Three ways to work together</p>
          <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {routes.map((route) => (
              <li key={route.id} className="flex flex-col rounded-2xl border border-[var(--line)] bg-raised p-6">
                <h2 className="mb-3 text-xl font-semibold text-black dark:text-white">{route.title}</h2>
                <p className="mb-5 flex-1 leading-relaxed text-muted">{route.summary}</p>
                <div>
                  <Button href={route.cta.href} variant="ghost" icon="arrow">
                    {route.cta.text}
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section className="border-y border-[var(--line)] bg-paper">
        <Container>
          <div className="mb-10 max-w-2xl">
            <p className="eyebrow mb-3">Disciplines</p>
            <h2 className="text-3xl font-semibold text-black dark:text-white">What the studio makes</h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <ServiceCard title={websiteDiscipline.title} summary={websiteDiscipline.summary} href={websiteDiscipline.href} index={0} />
            {disciplines.map((d, i) => (
              <ServiceCard key={d.slug} title={d.title} summary={d.summary} href={`/services/${d.slug}`} index={(i + 1) % 3} />
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="max-w-3xl">
            <p className="eyebrow mb-3">Also available</p>
            <h2 className="text-3xl font-semibold mb-4 text-black dark:text-white">Embedded work, audits and App Review Rescue</h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400">{availability.line}</p>
          </div>
        </Container>
      </Section>

      {services.map((service, index) => (
        <Section key={service.title} className={`scroll-mt-16 ${index % 2 === 0 ? "bg-neutral-50 dark:bg-neutral-950" : ""}`}>
          <div id={anchors[index]} className="scroll-mt-24" />
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <div>
                <h2 className="text-2xl font-semibold mb-4 dark:text-white">{service.title}</h2>
                <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-6">{service.summary}</p>
                <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed mb-6">{service.description}</p>
                <div className="text-sm font-medium text-black dark:text-white">{service.pricing}</div>
                {service.href === "/app-review-rescue" && (
                  <div className="mt-6">
                    <Button href="/app-review-rescue" variant="ghost">See App Review Rescue</Button>
                  </div>
                )}
              </div>
              <div className="bg-white dark:bg-neutral-900 rounded-2xl p-6 border border-neutral-200 dark:border-neutral-800">
                <h3 className="font-medium mb-4 dark:text-white">What you get</h3>
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="text-sm text-neutral-600 dark:text-neutral-400 flex items-start">
                      <span className="text-neutral-400 mr-2" aria-hidden="true">•</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Container>
        </Section>
      ))}

      <Section className="border-t border-[var(--line)] bg-paper">
        <Container>
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-semibold mb-4 dark:text-white">Not sure which fits?</h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-8">
              Tell me the goal and the timeline. I&apos;ll suggest the simplest way to work together.
            </p>
            <Button href="/contact" variant="primary" icon="arrow">Start a project</Button>
          </div>
        </Container>
      </Section>
      <FaqSection faqs={servicesFaqs} />
    </>
  );
}
