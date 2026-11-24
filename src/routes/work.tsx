import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, PrimaryLink } from "@/components/site/Section";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/work")({
  head: () =>
    pageHead(
      "Our Work",
      "Selected work from LIA Technologies & Labs, shared once clients approve it.",
    ),
  component: Work,
});

type Project = {
  title: string;
  category: string;
  description: string;
  tech: string[];
  outcome?: string;
};

// Add real, approved projects here. The page shows the coming soon state while this list is empty.
const projects: Project[] = [];

function Work() {
  return (
    <>
      <PageIntro eyebrow="OUR WORK" title="Ideas made tangible.">
        A home for the projects we build with our clients. We publish only work that our clients
        have approved.
      </PageIntro>
      <section>
        <div className="mx-auto max-w-7xl px-6 py-24">
          {projects.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border p-12 text-center">
              <p className="font-mono text-xs tracking-widest text-muted-foreground">IN PROGRESS</p>
              <p className="mt-4 text-2xl font-medium">Selected work coming soon.</p>
              <p className="mx-auto mt-3 max-w-md text-muted-foreground">
                Have a project in mind? It could be one of the first stories we tell here.
              </p>
              <div className="mt-8">
                <PrimaryLink to="/contact">Start a Project</PrimaryLink>
              </div>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {projects.map((p) => (
                <article key={p.title} className="rounded-xl border border-border p-8">
                  <p className="font-mono text-xs text-muted-foreground">{p.category}</p>
                  <h2 className="mt-4 text-2xl font-medium">{p.title}</h2>
                  <p className="mt-3 text-muted-foreground">{p.description}</p>
                  <p className="mt-6 font-mono text-xs text-muted-foreground">
                    {p.tech.join(" · ")}
                  </p>
                  {p.outcome && <p className="mt-4 text-sm">{p.outcome}</p>}
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
