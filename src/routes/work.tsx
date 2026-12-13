import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, PrimaryLink } from "@/components/site/Section";
import { pageHead, projectEmailLink } from "@/lib/site";

export const Route = createFileRoute("/work")({
  head: () =>
    pageHead(
      "Our Work",
      "Selected work from LIA Technologies & Labs, shared once clients approve it.",
    ),
  component: Work,
});

const categories = [
  {
    number: "01",
    title: "Client work",
    description: "Paid engagements shared only after the client has approved publication.",
    status: "No approved case studies are available yet.",
  },
  {
    number: "02",
    title: "Concept projects",
    description:
      "Demonstrations created to show how LIA approaches a practical business challenge.",
    status: "We will publish concepts when the working demonstrations are ready.",
  },
  {
    number: "03",
    title: "Founders’ previous work",
    description:
      "Projects completed before LIA existed, clearly credited to their original contributors.",
    status:
      "Details will appear after contributors, ownership and publishing permission are confirmed.",
  },
];

function Work() {
  return (
    <>
      <PageIntro eyebrow="OUR WORK" title="Ideas made tangible.">
        A clear view of what we have built, what we are exploring and who did the work. We do not
        present concepts as client results.
      </PageIntro>
      <section>
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
          <div className="grid gap-4 lg:grid-cols-3">
            {categories.map((category) => (
              <article
                key={category.number}
                className="flex min-h-72 flex-col rounded-xl border border-border bg-secondary p-7 md:p-8"
              >
                <p className="font-mono text-xs tracking-widest text-violet-soft">
                  {category.number} / PORTFOLIO
                </p>
                <h2 className="mt-8 text-2xl font-medium tracking-tight">{category.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {category.description}
                </p>
                <p className="mt-auto border-t border-border pt-5 text-sm">{category.status}</p>
              </article>
            ))}
          </div>
          <div className="mt-12 flex flex-col items-start justify-between gap-6 border-t border-border pt-10 sm:flex-row sm:items-center">
            <div>
              <p className="text-xl font-medium">Have a challenge you want to solve?</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Tell us about it and we can talk through a practical next step.
              </p>
            </div>
            <PrimaryLink href={projectEmailLink}>Start a Project</PrimaryLink>
          </div>
        </div>
      </section>
    </>
  );
}
