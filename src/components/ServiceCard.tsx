import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight, Bot, ChartNoAxesColumn, Code2, Globe, Layers, Orbit, ScanSearch, Smartphone, Sparkles, Waves, type LucideIcon } from "lucide-react";
import { SpotlightCard } from "@/prism/primitives/spotlight-card";

type ServiceCardProps = {
  title: string;
  summary: string;
  href: string;
  index?: number;
};

// One icon per offer, matched on the service's link so content.ts stays plain data.
const ICONS: Record<string, LucideIcon> = {
  "/services#contract": Code2,
  "/services#design-systems": Layers,
  "/services#audits": ScanSearch,
  "/app-review-rescue": Smartphone,
  "/websites": Globe,
  "/services/creative-technology": Sparkles,
  "/services/design-engineering": Layers,
  "/services/interaction-and-motion-design": Waves,
  "/services/information-design-and-data-visualisation": ChartNoAxesColumn,
  "/services/generative-design-and-creative-coding": Orbit,
  "/services/ai-and-emerging-technologies": Bot,
};

export default function ServiceCard({ title, summary, href, index = 0 }: ServiceCardProps) {
  const Icon = ICONS[href] ?? Code2;
  return (
    <div data-reveal className="h-full" style={{ "--i": index } as CSSProperties}>
      <SpotlightCard className="group relative flex h-full flex-col rounded-2xl !border-[var(--line)] bg-raised p-6 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-30px_rgba(75,69,214,0.35)] sm:p-7">
        <span className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--line)] bg-paper text-ink-accent">
          <Icon aria-hidden="true" size={19} strokeWidth={2} />
        </span>
        <h3 className="mb-3 text-xl font-medium text-black dark:text-white">
          <Link href={href} className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:[outline:2px_solid_currentColor] focus-visible:after:[outline-offset:3px]">
            {title}
          </Link>
        </h3>
        <p className="mb-5 flex-1 leading-relaxed text-muted">{summary}</p>
        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors group-hover:text-black dark:group-hover:text-white">
          Learn more
          <ArrowRight aria-hidden="true" size={15} className="transition-transform duration-200 group-hover:translate-x-0.5" />
        </span>
      </SpotlightCard>
    </div>
  );
}
