import { siteContent } from "@/lib/content";
import { disciplines } from "@/lib/studio";
import { websitePackages } from "@/lib/website-packages";

export const dynamic = "force-static";

/** A plain-text summary for AI assistants and crawlers (the llms.txt convention). Built from the same data as the site. */
export function GET() {
  const base = siteContent.meta.url;
  const body = `# Studio Sammii

> ${siteContent.meta.description}

Studio Sammii is a founder-led studio run by Sammii Kellow in London. It works remotely with clients and agencies worldwide. Contact: ${siteContent.contact.email}. Enquiries are answered within one working day.

## Ways to work together
- [Website packages](${base}/websites): fixed scope and stated price ranges, in GBP excluding VAT. ${websitePackages.map((p) => `${p.name} ${p.price}`).join("; ")}.
- [Bespoke creative commissions](${base}/services): custom work scoped and priced as a written proposal.
- [Agency partnerships](${base}/agencies): design engineering and creative technology for agencies and studios, by project or on retainer.

## Services
${disciplines.map((d) => `- [${d.title}](${base}/services/${d.slug}): ${d.summary}`).join("\n")}

## More
- [Work and case studies](${base}/work)
- [App Review Rescue](${base}/app-review-rescue): help for apps rejected in Apple App Review
- [About](${base}/about)
- [Contact](${base}/contact)
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
