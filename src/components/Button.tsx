import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
  /** A Lucide icon after the label: arrow for a next step, external for another site, mail for an email link. */
  icon?: "arrow" | "external" | "mail";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
};

const ICONS = { arrow: ArrowRight, external: ArrowUpRight, mail: Mail };

export default function Button({
  children,
  href,
  variant = "primary",
  icon,
  className = "",
  onClick,
  type = "button",
  disabled = false,
}: ButtonProps) {
  const baseStyles =
    "group/button inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 font-medium transition-[transform,background-color,border-color,box-shadow] duration-200 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0";

  const variants = {
    primary:
      "bg-black dark:bg-white text-white dark:text-black hover:shadow-[0_10px_30px_-10px_rgba(75,69,214,0.55)] dark:hover:shadow-[0_10px_30px_-10px_rgba(184,181,255,0.5)]",
    secondary:
      "border border-[var(--line-strong)] bg-raised/70 backdrop-blur text-neutral-900 dark:text-neutral-100 hover:border-neutral-400 dark:hover:border-neutral-500",
    ghost:
      "border border-[var(--line-strong)] bg-raised/70 backdrop-blur text-neutral-900 dark:text-neutral-100 hover:border-neutral-400 dark:hover:border-neutral-500",
  };

  const Icon = icon ? ICONS[icon] : null;
  const content = (
    <>
      {children}
      {Icon ? (
        <Icon
          aria-hidden="true"
          size={16}
          strokeWidth={2.25}
          className={icon === "arrow" ? "transition-transform duration-200 group-hover/button:translate-x-0.5" : undefined}
        />
      ) : null}
    </>
  );

  const buttonClasses = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={buttonClasses}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} className={buttonClasses} onClick={onClick} disabled={disabled}>
      {content}
    </button>
  );
}
