import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, PrimaryLink } from "@/components/site/Section";
import { TeamGrid, type TeamMember } from "@/components/site/TeamGrid";
import { pageHead, projectEmailLink } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About",
      "LIA stands for Legacy, Infinity and Ambition. Learn what drives LIA Technologies & Labs.",
    ),
  component: About,
});

const meaning = [
  { l: "L", w: "Legacy", b: "We believe great engineering should make a lasting difference." },
  {
    l: "I",
    w: "Infinity",
    b: "We approach technology with curiosity and an openness to possibility.",
  },
  {
    l: "A",
    w: "Ambition",
    b: "We turn ideas into action through thoughtful design and engineering.",
  },
];

// Add real team members here. The section stays hidden while this list is empty.
const team: TeamMember[] = [];

function About() {
  return (
    <>
      <PageIntro eyebrow="ABOUT" title="Built on ambition. Driven by possibility.">
        LIA Technologies &amp; Labs is an emerging technology venture. We combine client consulting
        and software engineering with a dedicated space for research and new ideas.
      </PageIntro>
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            The meaning behind the name.
          </h2>
          <div className="mt-14 grid gap-px border-t border-border md:grid-cols-3">
            {meaning.map((m) => (
              <div key={m.w} className="py-10 md:pr-10">
                <span className="text-7xl font-semibold text-violet-soft">{m.l}</span>
                <h3 className="mt-4 text-2xl font-medium">{m.w}</h3>
                <p className="mt-3 text-muted-foreground">{m.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="border-b border-border bg-secondary">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-20 md:grid-cols-[0.8fr_1.2fr] md:py-24">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Technology should make room for what comes next.
          </h2>
          <div className="space-y-5 text-muted-foreground">
            <p>
              LIA exists to help ambitious people turn difficult ideas and day to day challenges
              into useful technology.
            </p>
            <p>
              We begin by understanding the people, goals and constraints behind a project. Then we
              choose an approach that is practical to build, clear to use and ready to evolve.
            </p>
            <p>
              Legacy, Infinity and Ambition are the principles behind that work: build with care,
              stay curious and follow through.
            </p>
          </div>
        </div>
      </section>
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-24 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">Two identities, one standard.</h2>
          </div>
          <div className="space-y-6 text-muted-foreground">
            <p>
              <span className="text-foreground">LIA Technologies</span> is our client practice:
              consulting, software engineering, web development and automation.
            </p>
            <p>
              <span className="text-foreground">LIA Labs</span> is where we explore: research,
              experiments, prototypes and original products.
            </p>
          </div>
        </div>
      </section>
      <TeamGrid members={team} />
      <section>
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 py-20 md:flex-row md:items-center">
          <p className="max-w-lg text-xl">Let's build something meaningful together.</p>
          <PrimaryLink href={projectEmailLink}>Let's Talk</PrimaryLink>
        </div>
      </section>
    </>
  );
}
