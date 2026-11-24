import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { InfinityLine } from "@/components/site/Infinity";
import { Eyebrow, PrimaryLink, SecondaryLink } from "@/components/site/Section";
import { pageHead, services } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Websites, Software and Automation",
      "LIA Technologies & Labs designs and engineers websites, custom software and practical automation.",
    ),
  component: Index,
});

const steps = [
  { n: "01", t: "Discover", b: "Understand the business, goals, users and challenges." },
  { n: "02", t: "Design", b: "Define the approach, user experience and technical architecture." },
  { n: "03", t: "Build", b: "Engineer, integrate, test and refine the solution." },
  { n: "04", t: "Evolve", b: "Launch, monitor, maintain and continuously improve." },
];

function Index() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="mx-auto max-w-7xl px-6 pt-20 md:pt-28">
          <Eyebrow>INDEPENDENT TECHNOLOGY PRACTICE</Eyebrow>
          <h1 className="animate-rise mt-8 max-w-5xl text-5xl font-medium leading-[1.02] tracking-[-0.055em] sm:text-6xl md:text-8xl">
            Build what comes{" "}
            <span className="font-display italic font-normal text-violet-soft">next.</span>
          </h1>
          <p className="animate-rise mt-8 max-w-xl text-lg text-muted-foreground [animation-delay:120ms] md:text-xl">
            LIA designs and engineers websites, custom software, and practical automation for teams
            ready to move forward.
          </p>
          <div className="animate-rise mt-10 flex flex-wrap gap-3 [animation-delay:200ms]">
            <PrimaryLink to="/contact">Discuss a project</PrimaryLink>
            <SecondaryLink to="/services">Explore services</SecondaryLink>
          </div>

          <div className="relative mt-16 rounded-xl border border-border bg-secondary">
            <div className="grid-lines absolute inset-0 rounded-xl opacity-60" />
            <div className="relative flex items-center justify-between border-b border-border px-5 py-3 font-mono text-[11px] tracking-widest text-muted-foreground">
              <span>LEGACY / INFINITY / AMBITION</span>
              <span className="hidden sm:inline">001 · LIA</span>
            </div>
            <InfinityLine className="relative mx-auto w-full max-w-4xl px-4 py-6 md:py-10" />
            <a
              href="#services"
              aria-label="Scroll to services"
              className="absolute bottom-4 left-1/2 grid h-10 w-10 -translate-x-1/2 place-items-center rounded-full border border-border bg-background text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>
        </div>
        <div className="h-20" />
      </section>

      {/* Services */}
      <section id="services" className="scroll-mt-16 border-b border-border">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Eyebrow>SERVICES</Eyebrow>
              <h2 className="mt-6 text-4xl font-semibold tracking-tight md:text-5xl">
                What we build.
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                From a sharper website to software that fits the way your team works.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
            >
              All services <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-14 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <Link
                key={s.id}
                to="/services"
                hash={s.id}
                className="group relative flex min-h-48 flex-col bg-background p-8 transition-colors hover:bg-card sm:min-h-64"
              >
                <span className="font-mono text-xs text-muted-foreground">{s.n}</span>
                <h3 className="mt-auto text-xl font-medium tracking-tight">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
                <ArrowUpRight className="absolute right-6 top-6 h-4 w-4 text-muted-foreground opacity-0 transition-all group-hover:text-violet-soft group-hover:opacity-100" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <Eyebrow>PROCESS</Eyebrow>
          <h2 className="mt-6 text-4xl font-semibold tracking-tight md:text-5xl">
            From idea to implementation.
          </h2>
          <ol className="relative mt-16 grid gap-10 before:absolute before:left-[5px] before:top-2 before:h-full before:w-px before:bg-border md:grid-cols-4 md:gap-6 md:before:left-0 md:before:top-[5px] md:before:h-px md:before:w-full">
            {steps.map((s) => (
              <li key={s.n} className="relative pl-8 md:pl-0 md:pt-10">
                <span className="absolute left-0 top-1.5 h-[11px] w-[11px] rounded-full border border-violet bg-background md:top-0" />
                <p className="font-mono text-xs text-muted-foreground">{s.n}</p>
                <h3 className="mt-3 text-xl font-medium">{s.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.b}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Labs */}
      <section className="border-b border-border bg-secondary">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-2 md:py-32">
          <div>
            <Eyebrow>LIA LABS</Eyebrow>
            <h2 className="mt-6 text-4xl font-semibold tracking-tight md:text-5xl">
              A place to test new ideas.
            </h2>
            <p className="mt-6 max-w-md text-lg text-muted-foreground">
              LIA Labs is where we investigate emerging tools and turn promising ideas into working
              prototypes. We will share the work as it becomes ready.
            </p>
            <div className="mt-10">
              <SecondaryLink to="/labs">Explore LIA Labs</SecondaryLink>
            </div>
          </div>
          <div className="rounded-xl border border-border bg-background p-6 font-mono text-sm">
            <p className="text-xs tracking-widest text-muted-foreground">AREAS OF EXPLORATION</p>
            <ul className="mt-6 divide-y divide-border">
              {[
                "Applied artificial intelligence",
                "Intelligent agents",
                "Software designed around people",
                "Emerging digital experiences",
                "Research driven prototypes",
              ].map((a, i) => (
                <li key={a} className="flex items-center justify-between py-4">
                  <span>{a}</span>
                  <span className="text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-muted-foreground">
              Interests and future directions, not finished products.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden">
        <InfinityLine
          animated={false}
          className="pointer-events-none absolute left-1/2 top-1/2 w-[900px] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-10"
        />
        <div className="relative mx-auto max-w-7xl px-6 py-28 text-center md:py-40">
          <h2 className="mx-auto max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">
            Have a problem worth solving?
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            Tell us what is slowing you down, or what you want to build next.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <PrimaryLink to="/contact">Start a Conversation</PrimaryLink>
            <SecondaryLink to="/services">Explore Our Services</SecondaryLink>
          </div>
        </div>
      </section>
    </>
  );
}
