import { createFileRoute } from "@tanstack/react-router";
import { InfinityLine } from "@/components/site/Infinity";
import { Eyebrow, SecondaryLink } from "@/components/site/Section";
import { pageHead, projectEmailLink } from "@/lib/site";

export const Route = createFileRoute("/labs")({
  head: () =>
    pageHead(
      "LIA Labs",
      "Exploring ideas at the intersection of software, intelligence and emerging technology.",
    ),
  component: Labs,
});

const blocks = [
  {
    k: "FOCUS",
    t: "Our Focus",
    b: "Applied AI, intelligent agents and software designed around the people who use it.",
  },
  {
    k: "EXPERIMENTS",
    t: "Experiments",
    b: "Small, fast explorations that test an idea before it grows into something larger.",
  },
  {
    k: "RESEARCH",
    t: "Research Interests",
    b: "How intelligent systems can support human decisions, and how interfaces should adapt to them.",
  },
  {
    k: "PROTOTYPES",
    t: "Prototypes",
    b: "Working proofs of concept. Our first prototypes will appear here once they are ready to share.",
  },
  {
    k: "PRODUCTS",
    t: "Future Products",
    b: "Original software that grows out of our experiments. Nothing to announce yet.",
  },
];

function Labs() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border bg-secondary">
        <div className="grid-lines absolute inset-0 opacity-50" />
        <div className="relative mx-auto max-w-7xl px-6 pb-16 pt-24 md:pt-32">
          <Eyebrow>LIA LABS</Eyebrow>
          <h1 className="animate-rise mt-6 max-w-4xl font-mono text-5xl font-medium tracking-tight md:text-7xl">
            Curiosity without limits.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Exploring ideas at the intersection of software, intelligence, and emerging technology.
          </p>
          <InfinityLine className="mt-10 w-full max-w-3xl" />
        </div>
      </section>
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-7xl gap-px overflow-hidden px-6 py-24 md:grid-cols-2">
          {blocks.map((b, i) => (
            <article key={b.k} className="border-t border-border py-10 md:pr-10">
              <p className="font-mono text-xs tracking-widest text-violet-soft">
                {String(i + 1).padStart(2, "0")} / {b.k}
              </p>
              <h2 className="mt-4 text-2xl font-medium tracking-tight">{b.t}</h2>
              <p className="mt-3 text-muted-foreground">{b.b}</p>
            </article>
          ))}
        </div>
      </section>
      <section>
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 py-20 md:flex-row md:items-center">
          <p className="max-w-lg text-xl">Interested in exploring an idea with us?</p>
          <SecondaryLink href={projectEmailLink}>Get in touch</SecondaryLink>
        </div>
      </section>
    </>
  );
}
