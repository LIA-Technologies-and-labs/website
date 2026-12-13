import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { InfinityLine } from "@/components/site/Infinity";
import { Eyebrow, PrimaryLink, SecondaryLink } from "@/components/site/Section";
import { pageHead, projectEmailLink, services } from "@/lib/site";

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
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 pb-20 pt-20 lg:min-h-[700px] lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16 lg:pb-24 lg:pt-28">
          <div>
            <Eyebrow>LIA TECHNOLOGIES &amp; LABS</Eyebrow>
            <h1 className="mt-8 max-w-4xl text-6xl font-medium leading-[0.98] tracking-[-0.06em] sm:text-7xl lg:text-8xl">
              Technology for{" "}
              <span className="font-display italic font-normal text-violet-soft">
                what comes next.
              </span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl">
              Websites, custom software and practical automation built around the people who use
              them.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <PrimaryLink href={projectEmailLink}>Discuss a project</PrimaryLink>
              <SecondaryLink to="/services">Explore services</SecondaryLink>
            </div>
          </div>
          <div className="overflow-hidden border border-border bg-secondary">
            <div className="flex justify-between border-b border-border px-5 py-4 font-mono text-[10px] tracking-widest text-muted-foreground">
              <span>FIELD NOTES / 001</span>
              <span>LIA</span>
            </div>
            <div className="grid-lines flex min-h-72 items-center justify-center px-4 sm:min-h-96">
              <InfinityLine animated={false} className="w-full max-w-xl" />
            </div>
            <div className="grid grid-cols-3 border-t border-border font-mono text-[10px] tracking-widest text-muted-foreground">
              {["LEGACY", "INFINITY", "AMBITION"].map((word, index) => (
                <span
                  key={word}
                  className={`px-2 py-4 text-center ${index > 0 ? "border-l border-border" : ""}`}
                >
                  {word}
                </span>
              ))}
            </div>
          </div>
        </div>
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
          <div className="mt-14 divide-y divide-border border-y border-border">
            {services.slice(0, 3).map((s) => (
              <Link
                key={s.id}
                to="/services"
                hash={s.id}
                className="group grid gap-4 border-b border-border bg-background p-8 transition-colors hover:bg-card md:grid-cols-[64px_1fr_1.3fr_24px] md:items-start"
              >
                <span className="font-mono text-xs text-muted-foreground">{s.n}</span>
                <h3 className="text-xl font-medium tracking-tight">{s.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{s.body}</p>
                <ArrowUpRight className="hidden h-4 w-4 text-muted-foreground transition-colors group-hover:text-violet-soft md:block" />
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
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-24 md:grid-cols-[0.65fr_1.35fr] md:gap-16 md:py-32">
          <Eyebrow>LIA LABS</Eyebrow>
          <div>
            <h2 className="max-w-3xl text-4xl font-medium tracking-tight md:text-6xl">
              A place to test the next idea.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Labs is our space for research and prototypes. We share work when there is something
              useful to show.
            </p>
            <div className="mt-10">
              <SecondaryLink to="/labs">Explore LIA Labs</SecondaryLink>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-violet-soft text-background">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6 py-24 md:flex-row md:items-end md:justify-between md:py-32">
          <div>
            <p className="font-mono text-xs tracking-[0.2em]">START A CONVERSATION</p>
            <h2 className="mt-6 max-w-4xl text-5xl font-medium leading-[1.05] tracking-tight md:text-7xl">
              What are you trying to make possible?
            </h2>
          </div>
          <a
            href={projectEmailLink}
            className="inline-flex w-fit items-center gap-3 border-b border-background pb-2 text-lg font-medium hover:gap-5"
          >
            Tell us about it <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
          </a>
        </div>
      </section>
    </>
  );
}
