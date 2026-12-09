import Link from "next/link";
import Container from "./Container";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Websites", href: "/websites" },
  { name: "Work", href: "/work" },
  { name: "Agencies", href: "/agencies" },
  { name: "Design", href: "https://design.sammii.dev" },
  { name: "App Review Rescue", href: "/app-review-rescue" },
  { name: "Rejection Decoder", href: "/app-review-rescue/decoder" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

const social = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/sammii" },
  { name: "X", href: "https://x.com/technicalyblond" },
  { name: "GitHub", href: "https://github.com/Sammii-HK" },
  { name: "sammii.dev", href: "https://sammii.dev" },
];

const linkClass =
  "text-sm text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white transition-colors";

export default function Footer() {
  return (
    <footer className="border-t border-neutral-100 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950">
      <Container>
        <div className="py-10 space-y-6">
          {/* Line 1: brand and site links */}
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            <Link href="/" className="text-lg font-semibold text-black dark:text-white">
              Studio Sammii
            </Link>
            <nav className="flex flex-wrap gap-x-5 gap-y-2">
              {navigation.map((item) => (
                <Link key={item.name} href={item.href} className={linkClass}>
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Line 2: copyright, elsewhere, privacy */}
          <div className="pt-6 border-t border-neutral-200 dark:border-neutral-800 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 text-sm text-neutral-500 dark:text-neutral-400">
            <p>&copy; {new Date().getFullYear()} Studio Sammii. Sammii Kellow, London.</p>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              {social.map((item) => (
                <a key={item.name} href={item.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {item.name}
                </a>
              ))}
              <Link href="/privacy" className={linkClass}>
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
