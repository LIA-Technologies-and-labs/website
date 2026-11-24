import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { nav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-6 max-w-xs text-sm text-muted-foreground">{site.tagline}</p>
        </div>
        <div>
          <p className="font-mono text-xs tracking-widest text-muted-foreground">NAVIGATE</p>
          <ul className="mt-4 space-y-3">
            {nav.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="text-sm text-muted-foreground hover:text-foreground">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-mono text-xs tracking-widest text-muted-foreground">COMPANY</p>
          <ul className="mt-4 space-y-3">
            <li>
              <Link to="/privacy" className="text-sm text-muted-foreground hover:text-foreground">
                Privacy
              </Link>
            </li>
            <li>
              <Link to="/terms" className="text-sm text-muted-foreground hover:text-foreground">
                Terms
              </Link>
            </li>
            {site.socials.map((s) => (
              <li key={s.href}>
                <a href={s.href} className="text-sm text-muted-foreground hover:text-foreground">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl flex-col gap-2 border-t border-border px-6 py-6 font-mono text-xs text-muted-foreground sm:flex-row sm:justify-between">
        <span>© {new Date().getFullYear()} LIA Technologies &amp; Labs</span>
        <span>LEGACY / INFINITY / AMBITION</span>
      </div>
    </footer>
  );
}
