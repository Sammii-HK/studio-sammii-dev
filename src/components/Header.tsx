"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Container from "./Container";
import Button from "./Button";
import ThemeToggle from "./ThemeToggle";

const ENABLE_TEMPLATES_STORE = process.env.NEXT_PUBLIC_ENABLE_TEMPLATES_STORE === 'true';

const navigation = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Websites", href: "/websites" },
  { name: "Work", href: "/work" },
  { name: "Design", href: "https://design.sammii.dev" },
  { name: "App Review Rescue", href: "/app-review-rescue" },
  ...(ENABLE_TEMPLATES_STORE ? [{ name: "Templates", href: "/templates" }] : []),
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isCurrent = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-white/75 backdrop-blur-xl backdrop-saturate-150 dark:bg-neutral-950/75">
      <Container>
        <div className="flex items-center justify-between py-4">
          <Link href="/" className="font-display text-xl font-semibold tracking-tight text-black dark:text-white">
            Studio Sammii
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                aria-current={isCurrent(item.href) ? "page" : undefined}
                className="rounded-lg px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-black/[0.04] hover:text-black aria-[current=page]:text-black dark:hover:bg-white/[0.06] dark:hover:text-white dark:aria-[current=page]:text-white"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            {/* Wrapper carries the breakpoint; Button's own inline-flex would override "hidden" */}
            <div className="hidden sm:block">
              <Button href="/contact" variant="primary" className="py-2.5 text-sm">
                Work with me
              </Button>
            </div>

            <button
              className="rounded-lg p-2 text-muted hover:text-black lg:hidden dark:hover:text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-[var(--line)] py-4 lg:hidden">
            <nav className="flex flex-col gap-1" aria-label="Main">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  aria-current={isCurrent(item.href) ? "page" : undefined}
                  className="rounded-lg px-3 py-2.5 text-base font-medium text-muted transition-colors hover:text-black aria-[current=page]:bg-black/[0.04] aria-[current=page]:text-black dark:hover:text-white dark:aria-[current=page]:bg-white/[0.06] dark:aria-[current=page]:text-white"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-4">
                <Button href="/contact" variant="primary" icon="arrow" className="w-full sm:hidden">
                  Work with me
                </Button>
              </div>
            </nav>
          </div>
        )}
      </Container>
      <div className="scroll-progress" aria-hidden="true" />
    </header>
  );
}
