import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/Container";
import Section from "@/components/Section";
import Button from "@/components/Button";
import JsonLd from "@/components/JsonLd";
import { disciplines, getDiscipline } from "@/lib/studio";
import { siteContent } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return disciplines.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const d = getDiscipline(slug);
  if (!d) return {};
  return {
    title: d.seoTitle,
    description: d.seoDescription,
    alternates: { canonical: `/services/${d.slug}` },
    openGraph: { title: d.seoTitle, description: d.seoDescription, url: `/services/${d.slug}` },
  };
}

const list = (items: string[]) => (
  <ul className="space-y-2">
    {items.map((item) => (
      <li key={item} className="flex items-start text-neutral-600 dark:text-neutral-400">
        <span className="mr-2 text-neutral-400" aria-hidden="true">•</span>
        {item}
      </li>
    ))}
  </ul>
);

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const d = getDiscipline(slug);
  if (!d) notFound();
  const others = disciplines.filter((o) => o.slug !== d.slug);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: d.title,
          description: d.seoDescription,
          url: `${siteContent.meta.url}/services/${d.slug}`,
          provider: { "@type": "ProfessionalService", name: "Studio Sammii", url: siteContent.meta.url },
          areaServed: "Worldwide",
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: siteContent.meta.url },
            { "@type": "ListItem", position: 2, name: "Services", item: `${siteContent.meta.url}/services` },
            { "@type": "ListItem", position: 3, name: d.title, item: `${siteContent.meta.url}/services/${d.slug}` },
          ],
        }}
      />
      <Section className="wash border-b border-[var(--line)]">
        <Container>
          <div className="max-w-3xl">
            <p className="eyebrow mb-4">
              <Link href="/services" className="hover:underline">Services</Link>
            </p>
            <h1 className="text-4xl font-semibold tracking-tight mb-6 dark:text-white">{d.title}</h1>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed mb-8">{d.intro}</p>
            <Button href="/contact?topic=bespoke" variant="primary" icon="arrow">Commission this</Button>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-xl font-semibold mb-4 dark:text-white">What you can commission</h2>
              {list(d.commission)}
              <h2 className="text-xl font-semibold mt-10 mb-4 dark:text-white">Who it is for</h2>
              {list(d.forWho)}
            </div>
            <div>
              <h2 className="text-xl font-semibold mb-4 dark:text-white">Typical deliverables</h2>
              {list(d.deliverables)}
              <h2 className="text-xl font-semibold mt-10 mb-4 dark:text-white">What it does for you</h2>
              {list(d.value)}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="border-y border-[var(--line)] bg-paper">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-xl font-semibold mb-4 dark:text-white">How I work</h2>
              {list(d.approach)}
            </div>
            <div>
              <h2 className="text-xl font-semibold mb-4 dark:text-white">Related work</h2>
              <ul className="space-y-3">
                {d.evidence.map((e) => (
                  <li key={e.href}>
                    <a
                      href={e.href}
                      className="group inline-flex items-start gap-2 font-medium text-black underline decoration-[var(--line-strong)] underline-offset-4 hover:decoration-current dark:text-white"
                    >
                      {e.label}
                      <ArrowUpRight aria-hidden="true" size={15} className="mt-1 shrink-0" />
                    </a>
                    <p className="text-sm text-muted">{e.note}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-muted">
                These are my own products and experiments, shown as evidence of the work, not as client projects.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold mb-4 dark:text-white">How to start</h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-8">
              Tell me what you want to make, who it is for and when you need it. Bespoke work is scoped and priced
              as a proposal after a short conversation. Smaller website projects have fixed{" "}
              <Link href="/websites" className="underline underline-offset-4">packages</Link>.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button href="/contact?topic=bespoke" variant="primary" icon="arrow">Start a project</Button>
              <Button href="/agencies" variant="ghost">I am an agency</Button>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="border-t border-[var(--line)] bg-paper py-12 md:py-16">
        <Container>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-dim">More services</h2>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/services/${o.slug}`} className="text-black underline decoration-[var(--line-strong)] underline-offset-4 hover:decoration-current dark:text-white">
                  {o.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/websites" className="text-black underline decoration-[var(--line-strong)] underline-offset-4 hover:decoration-current dark:text-white">
                Website design and development
              </Link>
            </li>
          </ul>
        </Container>
      </Section>
    </>
  );
}
