import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

type To = "/contact" | "/services" | "/labs" | "/work" | "/about";
type LinkTarget = { to: To; href?: never } | { href: string; to?: never };

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-muted-foreground">
      <span className="h-1.5 w-1.5 rounded-full bg-violet" />
      {children}
    </p>
  );
}

export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-7xl px-6 pb-20 pt-24 md:pt-32">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="animate-rise mt-6 max-w-4xl text-5xl font-semibold tracking-tight md:text-7xl">
          {title}
        </h1>
        {children && <div className="mt-6 max-w-2xl text-lg text-muted-foreground">{children}</div>}
      </div>
    </section>
  );
}

export function PrimaryLink({ children, ...target }: LinkTarget & { children: ReactNode }) {
  const className =
    "inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90";
  return (
    target.href ? (
      <a href={target.href} className={className}>
        {children}
        <ArrowUpRight className="h-4 w-4" />
      </a>
    ) : (
      <Link to={target.to!} className={className}>
        {children}
        <ArrowUpRight className="h-4 w-4" />
      </Link>
    )
  );
}

export function SecondaryLink({ children, ...target }: LinkTarget & { children: ReactNode }) {
  const className =
    "inline-flex items-center rounded-md border border-border px-5 py-3 text-sm font-medium transition-colors hover:border-muted-foreground";
  return (
    target.href ? (
      <a href={target.href} className={className}>
        {children}
      </a>
    ) : (
      <Link to={target.to!} className={className}>
        {children}
      </Link>
    )
  );
}
