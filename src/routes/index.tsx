import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { InfinityLine } from "@/components/site/Infinity";
import { Eyebrow, PrimaryLink, SecondaryLink } from "@/components/site/Section";
import { pageHead, services } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Software, AI and Innovation",
      "LIA Technologies & Labs engineers digital experiences, intelligent systems and software solutions for what's next.",
    ),
  component: Index,
});

const pillars = [
  { word: "Legacy", body: "Building solutions designed for lasting impact." },
  { word: "Infinity", body: "Exploring possibilities without artificial limits." },
  { word: "Ambition", body: "Turning bold ideas into real, working technology." },
];

const capabilities = [
  {
    title: "Intelligent business automation",
    problem:
      "Teams lose hours to repetitive work spread across email, spreadsheets and disconnected tools.",
    solution:
      "Workflows that move data between systems, trigger the right actions and keep people in the loop.",
    benefit: "More time for the work that needs judgment.",
  },
  {
    title: "Bespoke digital platforms",
    problem: "Off the shelf software rarely fits how a business actually operates.",
    solution: "Custom platforms shaped around your process, your customers and your growth plans.",
    benefit: "Software that bends to the business, not the other way around.",
  },
  {
    title: "AI powered customer experiences",
    problem: "Customers expect fast, accurate answers at any hour.",
    solution: "Assistants grounded in your own knowledge, with clear handoffs to your team.",
    benefit: "Quicker responses without losing the human touch.",
  },
  {
    title: "Scalable software architecture",
    problem: "Early systems often struggle once usage and complexity grow.",
    solution: "Clean foundations, sensible infrastructure and monitoring from day one.",
    benefit: "A product that is ready for what comes next.",
  },
];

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
          <Eyebrow>SOFTWARE · AI · INNOVATION</Eyebrow>
          <h1 className="animate-rise mt-8 max-w-5xl text-5xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-6xl md:text-8xl">
            Where Ambition Meets <span className="text-violet-soft">Infinity.</span>
          </h1>
          <p className="animate-rise mt-8 max-w-xl text-lg text-muted-foreground [animation-delay:120ms] md:text-xl">
            We engineer digital experiences, intelligent systems, and software solutions for what's
            next.
          </p>
          <div className="animate-rise mt-10 flex flex-wrap gap-3 [animation-delay:200ms]">
            <PrimaryLink to="/contact">Start a Project</PrimaryLink>
            <SecondaryLink to="/services">Our Services</SecondaryLink>
          </div>

          <div className="relative mt-16 rounded-xl border border-border bg-secondary">
            <div className="grid-lines absolute inset-0 rounded-xl opacity-60" />
            <div className="relative flex items-center justify-between border-b border-border px-5 py-3 font-mono text-[11px] tracking-widest text-muted-foreground">
              <span>LEGACY / INFINITY / AMBITION</span>
              <span>001 · LIA</span>
            </div>
            <InfinityLine className="relative mx-auto w-full max-w-4xl px-4 py-6 md:py-10" />
            <a
              href="#philosophy"
              aria-label="Scroll to learn more"
              className="absolute bottom-4 left-1/2 grid h-10 w-10 -translate-x-1/2 place-items-center rounded-full border border-border bg-background text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>
        </div>
        <div className="h-20" />
      </section>

      {/* Intro */}
      <section id="philosophy" className="border-b border-border">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <div className="grid gap-10 md:grid-cols-2">
            <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
              Engineering what's next.
            </h2>
            <p className="text-lg text-muted-foreground md:pt-2">
              Technology should do more than keep up. It should create opportunities, remove
              friction, and help businesses realize their potential.
            </p>
          </div>
          <div className="mt-20 grid border-t border-border md:grid-cols-3">
            {pillars.map((p, i) => (
              <div
                key={p.word}
                className={`py-10 md:px-8 ${i > 0 ? "border-t border-border md:border-l md:border-t-0" : "md:pl-0"}`}
              >
                <p className="font-mono text-xs text-muted-foreground">0{i + 1}</p>
                <h3 className="mt-6 text-3xl font-medium tracking-tight">
                  <span className="text-violet-soft">{p.word[0]}</span>
                  {p.word.slice(1)}
                </h3>
                <p className="mt-3 text-muted-foreground">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Eyebrow>SERVICES</Eyebrow>
              <h2 className="mt-6 text-4xl font-semibold tracking-tight md:text-5xl">
                What we build.
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Practical technology. Thoughtfully engineered.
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
                className="group relative flex min-h-64 flex-col bg-background p-8 transition-colors hover:bg-card"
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

      {/* Capabilities */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <Eyebrow>CAPABILITIES</Eyebrow>
          <h2 className="mt-6 max-w-2xl text-4xl font-semibold tracking-tight md:text-5xl">
            Complex challenges. Clear solutions.
          </h2>
          <div className="mt-16 divide-y divide-border border-y border-border">
            {capabilities.map((c, i) => (
              <article key={c.title} className="grid gap-6 py-10 md:grid-cols-[80px_1.2fr_2fr]">
                <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                <h3 className="text-2xl font-medium tracking-tight">{c.title}</h3>
                <dl className="grid gap-5 sm:grid-cols-3">
                  {[
                    ["Problem", c.problem],
                    ["Solution", c.solution],
                    ["Benefit", c.benefit],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <dt className="font-mono text-[11px] tracking-widest text-muted-foreground">
                        {k?.toUpperCase()}
                      </dt>
                      <dd className="mt-2 text-sm leading-relaxed">{v}</dd>
                    </div>
                  ))}
                </dl>
              </article>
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
          <ol className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
            <div className="absolute left-[5px] top-2 h-full w-px bg-border md:left-0 md:top-[5px] md:h-px md:w-full" />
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
              Beyond solutions. Into possibilities.
            </h2>
            <p className="mt-6 max-w-md text-lg text-muted-foreground">
              LIA Labs is our space for exploration, where emerging technologies, ambitious
              experiments, and new product ideas take shape.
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

      {/* Work */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <Eyebrow>OUR WORK</Eyebrow>
          <h2 className="mt-6 text-4xl font-semibold tracking-tight md:text-5xl">
            Ideas made tangible.
          </h2>
          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-xl border border-dashed border-border p-10 md:flex-row md:items-center">
            <div>
              <p className="text-xl font-medium">Selected work coming soon.</p>
              <p className="mt-2 text-muted-foreground">
                We share projects only once our clients have approved them.
              </p>
            </div>
            <SecondaryLink to="/work">See our approach</SecondaryLink>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden">
        <InfinityLine
          animated={false}
          className="pointer-events-none absolute left-1/2 top-1/2 w-[900px] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-25"
        />
        <div className="relative mx-auto max-w-7xl px-6 py-28 text-center md:py-40">
          <h2 className="mx-auto max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">
            Your next big idea starts here.
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            Let's turn your vision into technology that works.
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
