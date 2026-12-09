import Container from "@/components/Container";
import Section from "@/components/Section";
import Button from "@/components/Button";
import JsonLd from "@/components/JsonLd";
import { agencyOfferings } from "@/lib/studio";
import { siteContent } from "@/lib/content";

export const metadata = {
  title: "Agency partnerships: creative technology and design engineering | Studio Sammii",
  description:
    "A specialist creative technology and design engineering partner for agencies, branding studios and design consultancies: white-label builds, prototypes, campaign development and retainers.",
  alternates: { canonical: "/agencies" },
};

const steps = [
  { title: "A short call about the brief", text: "What the design needs, what is hard about building it, and when it is due." },
  { title: "A scoped proposal", text: "Fixed for a project, or agreed in writing for a retainer. No surprises after the first call." },
  { title: "I build to your design", text: "Your brand, your client, your process. White-label where you want it." },
  { title: "Handover", text: "Code, notes and a walk-through for your team." },
];

export default function AgenciesPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Agency partnerships",
          description: "Creative technology and design engineering for agencies and studios.",
          url: `${siteContent.meta.url}/agencies`,
          provider: { "@type": "ProfessionalService", name: "Studio Sammii", url: siteContent.meta.url },
        }}
      />
      <Section className="wash border-b border-[var(--line)]">
        <Container>
          <div className="max-w-3xl">
            <p className="eyebrow mb-4">Agency partnerships</p>
            <h1 className="text-4xl font-semibold tracking-tight mb-6 dark:text-white">
              The specialist who closes the gap between the concept and the build
            </h1>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed mb-8">
              For creative agencies, branding studios, digital agencies and design consultancies whose ideas are more
              ambitious than their build capacity. I bring design sense and engineering together, so an ambitious
              design arrives in the browser looking and moving the way it was meant to.
            </p>
            <Button href="/contact?topic=agency" variant="primary" icon="arrow">Talk about a project</Button>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <h2 className="text-3xl font-semibold mb-10 dark:text-white">What I can take on</h2>
          <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {agencyOfferings.map((o) => (
              <li key={o.title} className="rounded-2xl border border-[var(--line)] bg-raised p-6">
                <h3 className="mb-2 text-lg font-semibold text-black dark:text-white">{o.title}</h3>
                <p className="text-muted">{o.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section className="border-y border-[var(--line)] bg-paper">
        <Container>
          <h2 className="text-3xl font-semibold mb-10 dark:text-white">How it works</h2>
          <ol className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-[var(--line)] bg-raised p-6">
                <span className="mb-4 block font-mono text-xs text-dim">0{i + 1}</span>
                <h3 className="mb-2 font-semibold text-black dark:text-white">{s.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold mb-4 dark:text-white">What I can show you</h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-8">
              My own shipped products, from design tools and component libraries to iPhone apps, and experiments in
              code. Judge the craft there, then tell me about your project.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button href="/work" variant="ghost">See the work</Button>
              <Button href="/contact?topic=agency" variant="primary" icon="arrow">Start a conversation</Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
