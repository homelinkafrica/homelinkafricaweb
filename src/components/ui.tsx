import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { statusLabel, type Status } from "@/content/products";

export function Container({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`mx-auto w-full max-w-[72rem] px-5 sm:px-8 ${className}`}>{children}</div>;
}

type ButtonProps = {
  href: string;
  variant?: "primary" | "secondary" | "inverse" | "inverse-ghost" | "link";
  size?: "md" | "lg";
  children: ReactNode;
} & Omit<ComponentProps<"a">, "href">;

const buttonStyles = {
  primary: "bg-ink text-white hover:bg-ink-2",
  secondary: "bg-white text-ink ring-1 ring-line-strong ring-inset hover:bg-surface",
  inverse: "bg-white text-ink hover:bg-white/90",
  "inverse-ghost": "text-white ring-1 ring-white/25 ring-inset hover:bg-white/10",
  link: "text-brand hover:text-brand-dark underline-offset-4 hover:underline",
};

export function Button({ href, variant = "primary", size = "md", className = "", children, ...rest }: ButtonProps) {
  const sizing = variant === "link" ? "" : size === "lg" ? "h-11 px-5 text-[0.95rem]" : "h-9 px-3.5 text-[0.875rem]";
  const classes = `inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors ${sizing} ${buttonStyles[variant]} ${className}`;
  if (href.startsWith("http") || href.startsWith("mailto:")) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  );
}

const dot: Record<Status, string> = {
  live: "bg-brand",
  building: "bg-amber",
  planned: "bg-faint",
};

export function Status({ status, className = "" }: { status: Status; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 text-[0.8125rem] whitespace-nowrap text-muted ${className}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${dot[status]}`} aria-hidden="true" />
      {statusLabel[status]}
    </span>
  );
}

export function SectionHeading({
  title,
  intro,
  inverse = false,
  className = "",
}: {
  title: ReactNode;
  intro?: ReactNode;
  inverse?: boolean;
  className?: string;
}) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <h2 className="text-[1.9rem] leading-[1.12] font-semibold tracking-[-0.035em] text-balance sm:text-[2.5rem]">
        {title}
      </h2>
      {intro && (
        <p className={`mt-4 text-[1.0625rem] leading-relaxed text-pretty ${inverse ? "text-white/60" : "text-muted"}`}>
          {intro}
        </p>
      )}
    </div>
  );
}

export function Tick({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={`mt-[0.2rem] h-4 w-4 flex-none ${className}`} aria-hidden="true">
      <path d="m3.5 8.5 3 3 6-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <span className="flex items-center gap-2">
      <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
        <rect width="22" height="22" rx="6" fill={inverse ? "#fff" : "#0e1512"} />
        <path
          d="M5.5 10.6 11 6l5.5 4.6"
          fill="none"
          stroke={inverse ? "#0e1512" : "#fff"}
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M8 16h6" stroke="#3ccf8e" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
      <span className="text-[1rem] font-semibold tracking-[-0.02em]">
        HomeLink <span className={inverse ? "text-white/55" : "text-muted"}>Africa</span>
      </span>
    </span>
  );
}
