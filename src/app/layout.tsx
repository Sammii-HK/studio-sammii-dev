import type { Metadata } from "next";
import { Inter, Jost } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ThemeProvider from "@/components/ThemeProvider";
import ScrollReveal from "@/components/ScrollReveal";
import { CursorGlow } from "@/prism/primitives/cursor-glow";
import { siteContent } from "@/lib/content";
import JsonLd from "@/components/JsonLd";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

// Headings in Jost, as on sammii.dev, so the studio reads as the same family.
const jost = Jost({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jost",
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteContent.meta.url),
  title: siteContent.meta.title,
  description: siteContent.meta.description,
  openGraph: {
    title: siteContent.meta.title,
    description: siteContent.meta.description,
    url: siteContent.meta.url,
    siteName: "Studio Sammii",
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteContent.meta.title,
    description: siteContent.meta.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <head>
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          src="/theme-init.js"
        />
      </head>
      <body className={`${inter.className} ${jost.variable} antialiased`}>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "ProfessionalService",
                "@id": `${siteContent.meta.url}/#studio`,
                name: "Studio Sammii",
                url: siteContent.meta.url,
                description: siteContent.meta.description,
                email: siteContent.contact.email,
                areaServed: "Worldwide",
                address: { "@type": "PostalAddress", addressLocality: "London", addressCountry: "GB" },
                founder: { "@type": "Person", name: "Sammii Kellow", url: "https://sammii.dev" },
                sameAs: ["https://www.linkedin.com/in/sammii", "https://github.com/Sammii-HK", "https://x.com/technicalyblond", "https://sammii.dev"],
              },
              { "@type": "WebSite", "@id": `${siteContent.meta.url}/#website`, url: siteContent.meta.url, name: "Studio Sammii", publisher: { "@id": `${siteContent.meta.url}/#studio` } },
            ],
          }}
        />
        <ThemeProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <ScrollReveal />
          {/* Prism: a soft pastel light that follows the pointer (src/prism). Hidden on touch screens. */}
          <CursorGlow size={480} opacity={0.12} blur={70} />
        </ThemeProvider>
      </body>
    </html>
  );
}
