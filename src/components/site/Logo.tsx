import { Link } from "@tanstack/react-router";

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label="LIA Technologies & Labs, home">
      <span className="grid h-9 min-w-12 place-items-center rounded-md border border-foreground/80 px-2 text-sm font-semibold tracking-[0.08em]">
        LIA
      </span>
      <span className="hidden text-[11px] font-medium tracking-[0.22em] text-muted-foreground sm:block">
        TECHNOLOGIES &amp; LABS
      </span>
    </Link>
  );
}
