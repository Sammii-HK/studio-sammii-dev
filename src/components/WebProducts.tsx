import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { SpotlightCard } from "@/prism/primitives/spotlight-card";
import { leadProduct, webProducts, type WebProduct } from "@/lib/web-products";

const cardClass =
  "group relative flex h-full flex-col overflow-hidden rounded-2xl !border-[var(--line)] bg-raised transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-30px_rgba(75,69,214,0.35)]";

// The first link stretches over the whole card; the others sit above it.
const stretched =
  "after:absolute after:inset-0 after:z-[1] after:rounded-2xl focus-visible:outline-none focus-visible:after:[outline:2px_solid_currentColor] focus-visible:after:[outline-offset:-3px]";
const linkClass =
  "inline-flex items-center gap-1 text-sm font-medium text-black underline decoration-[var(--line-strong)] underline-offset-4 hover:decoration-current dark:text-white";

function Links({ product }: { product: WebProduct }) {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
      {product.links.map((link, i) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`${linkClass} ${i === 0 ? stretched : "relative z-[2]"}`}
        >
          {link.label}
          <ArrowUpRight aria-hidden="true" size={14} />
        </a>
      ))}
      {product.caseStudy ? (
        <Link href={`/work/${product.caseStudy}`} className="relative z-[2] text-sm text-muted hover:text-black dark:hover:text-white">
          Case study
        </Link>
      ) : null}
    </div>
  );
}

/** The live web products: Saer across the full width, then a grid. Each opens the real thing. */
export default function WebProducts() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      <div data-reveal className="md:col-span-2 lg:col-span-3">
        <SpotlightCard className={cardClass}>
          <div className="grid h-full lg:grid-cols-[1.55fr_1fr]">
            <div className="border-b border-[var(--line)] lg:border-r lg:border-b-0">
              <Image
                src={leadProduct.image}
                alt={leadProduct.imageAlt}
                width={1600}
                height={1000}
                sizes="(min-width: 1024px) 700px, 100vw"
                className="h-full w-full object-cover object-left-top"
              />
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-8">
              <h3 className="font-display text-3xl font-semibold text-black dark:text-white">{leadProduct.title}</h3>
              <p className="mt-1 text-xs text-dim">{leadProduct.kind}</p>
              <p className="mt-4 text-lg leading-relaxed text-neutral-800 dark:text-neutral-200">{leadProduct.oneLiner}</p>
              <p className="mt-3 mb-6 text-sm leading-relaxed text-muted">{leadProduct.note}</p>
              <Links product={leadProduct} />
            </div>
          </div>
        </SpotlightCard>
      </div>

      <WebProductCards products={webProducts} />
    </div>
  );
}

function WebProductCards({ products }: { products: WebProduct[] }) {
  return (
    <>
      {products.map((product, i) => (
        <div key={product.slug} data-reveal className="h-full" style={{ "--i": i % 3 } as CSSProperties}>
          <SpotlightCard className={cardClass}>
            <Image
              src={product.image}
              alt={product.imageAlt}
              width={960}
              height={600}
              sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
              className="aspect-[16/10] w-full border-b border-[var(--line)] object-cover object-top"
            />
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-lg font-semibold text-black dark:text-white">{product.title}</h3>
              <p className="text-xs text-dim">{product.category ? `${product.category} · ${product.kind}` : product.kind}</p>
              <p className="mt-3 mb-5 flex-1 text-sm leading-relaxed text-muted">{product.oneLiner}</p>
              <Links product={product} />
            </div>
          </SpotlightCard>
        </div>
      ))}
    </>
  );
}

/** A plain grid of product cards, for the Work page. */
export function WebProductGrid({ products }: { products: WebProduct[] }) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      <WebProductCards products={products} />
    </div>
  );
}
