import Container from "@/components/Container";
import Section from "@/components/Section";
import Button from "@/components/Button";
import JsonLd from "@/components/JsonLd";
import { siteContent } from "@/lib/content";
import {
  websitePackages,
  editingOptions,
  bookingNotes,
  terms,
  howItRuns,
  faqs,
} from "@/lib/website-packages";

export const metadata = {
  title: "Websites for small businesses | Studio Sammii",
  description:
    "Clear, fast websites for cafes, salons, clinics, trades and local shops: a one page refresh, a booking or shop fix, or a small site rebuild.",
};

const bullet = (text: string) => (
  <li key={text} className="text-sm text-neutral-600 dark:text-neutral-400 flex items-start">
    <span className="text-neutral-400 mr-2" aria-hidden="true">•</span>
    {text}
  </li>
);

export default function WebsitesPage() {
  const { contact } = siteContent;
  // Price ranges are written "£350 to £550"; schema.org wants numbers, so read them from the same string.
  const range = (price: string) => (price.match(/[\d,]+/g) ?? []).map((n) => Number(n.replace(/,/g, "")));
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Website packages",
          itemListElement: websitePackages.map((pkg, i) => {
            const [low, high] = range(pkg.price);
            return {
              "@type": "ListItem",
              position: i + 1,
              item: {
                "@type": "Service",
                name: pkg.name,
                description: pkg.forWho,
                provider: { "@id": `${siteContent.meta.url}/#studio` },
                offers: { "@type": "AggregateOffer", priceCurrency: "GBP", lowPrice: low, highPrice: high },
              },
            };
          }),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f: { q?: string; a?: string; question?: string; answer?: string }) => ({
            "@type": "Question",
            name: f.q ?? f.question,
            acceptedAnswer: { "@type": "Answer", text: f.a ?? f.answer },
          })),
        }}
      />
      <Section className="wash border-b border-[var(--line)]">
        <Container>
          <div className="max-w-3xl">
            <h1 className="text-4xl font-semibold tracking-tight mb-6 dark:text-white">
              Websites for small businesses that need to sell, not just look nice
            </h1>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
              I build small, clear sites for cafes, salons, clinics, trades, local shops, studios and charities.
              Your prices are easy to find, your hours and phone number are easy to tap on a phone, and customers
              can book, enquire or order without ringing you first to work out what anything costs.
            </p>
            <p className="text-neutral-600 dark:text-neutral-400 mb-8">
              Tired, repetitive or hard to read on a phone? I can fix that in days, not months. I do both the design
              and the build, and check the finished pages so everything stays consistent.
            </p>
            <Button href="/contact?topic=packages" variant="primary" icon="arrow">Talk to me</Button>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {websitePackages.map((pkg, index) => (
              <article
                key={pkg.id}
                id={pkg.id}
                className="scroll-mt-24 flex flex-col rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-6"
              >
                <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-1">Package {index + 1}</p>
                <h2 className="text-xl font-semibold mb-3 dark:text-white">{pkg.name}</h2>
                <p className="text-2xl font-semibold dark:text-white">{pkg.price}</p>
                <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-4">{pkg.time}</p>
                <p className="text-neutral-600 dark:text-neutral-400 mb-5">{pkg.forWho}</p>
                <h3 className="text-sm font-medium mb-2 dark:text-white">Included</h3>
                <ul className="space-y-2 mb-5">{pkg.included.map(bullet)}</ul>
                <h3 className="text-sm font-medium mt-auto pt-4 mb-2 border-t border-[var(--line)] dark:text-white">
                  Not included
                </h3>
                <ul className="space-y-2">{pkg.notIncluded.map(bullet)}</ul>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="max-w-3xl">
            <h2 className="text-2xl font-semibold mb-4 dark:text-white">Bigger or different website projects</h2>
            <p className="text-neutral-600 dark:text-neutral-400 mb-6">
              The packages above have a fixed scope. Anything else is a short conversation and a written proposal, with
              no price list to fit into.
            </p>
            <ul className="grid grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2 mb-8">
              {[
                "Premium brand websites",
                "Ecommerce websites",
                "Portfolio websites",
                "Landing pages",
                "Website redesigns",
                "Interactive and immersive websites",
                "CMS implementation",
                "Performance and accessibility improvements",
                "Ongoing maintenance and support",
              ].map(bullet)}
            </ul>
            <Button href="/contact?topic=bespoke" variant="ghost" icon="arrow">Ask for a proposal</Button>
          </div>
        </Container>
      </Section>

      <Section className="border-y border-[var(--line)] bg-paper">
        <Container>
          <div className="max-w-3xl">
            <h2 className="text-2xl font-semibold mb-4 dark:text-white">You always get a choice</h2>
            <p className="text-neutral-600 dark:text-neutral-400 mb-6">
              Packages 2 and 3 come in two ways, and you decide. You are not locked into paying for every small change.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {editingOptions.map((option, index) => (
                <div
                  key={option.title}
                  className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-6"
                >
                  <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-1">Option {index + 1}</p>
                  <h3 className="font-medium mb-2 dark:text-white">{option.title}</h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">{option.body}</p>
                </div>
              ))}
            </div>

            <h3 className="font-medium mt-10 mb-2 dark:text-white">Booking</h3>
            <p className="text-neutral-600 dark:text-neutral-400 mb-3">{bookingNotes.simple}</p>
            <p className="text-neutral-600 dark:text-neutral-400 mb-3">{bookingNotes.live}</p>
            <p className="text-neutral-600 dark:text-neutral-400">{bookingNotes.vets}</p>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl">
            <div>
              <h2 className="text-xl font-semibold mb-3 dark:text-white">How it works</h2>
              <ol className="space-y-3 list-decimal list-inside text-sm text-neutral-600 dark:text-neutral-400">
                {howItRuns.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
            <div className="space-y-10">
              <div>
                <h2 className="text-xl font-semibold mb-3 dark:text-white">Prices and payment</h2>
                <ul className="space-y-2">{terms.map(bullet)}</ul>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="border-t border-[var(--line)] bg-paper">
        <Container>
          <div className="max-w-3xl">
            <h2 className="text-2xl font-semibold mb-6 dark:text-white">Questions</h2>
            <dl className="space-y-6">
              {faqs.map((faq) => (
                <div key={faq.q}>
                  <dt className="font-medium dark:text-white">{faq.q}</dt>
                  <dd className="text-neutral-600 dark:text-neutral-400 mt-1">{faq.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-semibold mb-4 dark:text-white">Not sure which fits?</h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-8">
              Send me your site address and what is not working. I will suggest the simplest package.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Button href="/contact?topic=packages" variant="primary" icon="arrow">Talk to me</Button>
              <Button href={`mailto:${contact.email}`} variant="ghost" icon="mail">Email {contact.email}</Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
