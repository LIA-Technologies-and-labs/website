import { Link } from "@tanstack/react-router";

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label="LIA Technologies & Labs, home">
      <img src="/logo.png" alt="LIA Technologies & Labs" className="h-10 w-auto max-w-[190px] object-contain" />
    </Link>
  );
}
