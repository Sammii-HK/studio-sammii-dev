/**
 * A page section. It fades up into place as it scrolls in (components/ScrollReveal.tsx); pass `reveal={false}`
 * when the section's children stagger in on their own.
 */
export default function Section({
  children,
  className = "",
  reveal = true,
}: {
  children: React.ReactNode;
  className?: string;
  reveal?: boolean;
}) {
  return (
    <section data-reveal={reveal ? "" : undefined} className={`py-16 md:py-24 ${className}`}>
      {children}
    </section>
  );
}
