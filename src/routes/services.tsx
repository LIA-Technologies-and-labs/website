import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, PrimaryLink } from "@/components/site/Section";
import { pageHead, projectEmailLink, services } from "@/lib/site";

export const Route = createFileRoute("/services")({
  head: () =>
    pageHead(
      "Services",
      "Web development, AI and automation, custom software, data and cloud infrastructure from LIA Technologies & Labs.",
    ),
  component: Services,
});

const groups = [
  {
    name: "Digital Experiences",
    items: [
      "Websites",
      "Website redesign",
      "Accessibility improvements",
      "Online store integrations",
      "Performance optimization",
    ],
  },
  {
    name: "AI & Automation",
    items: [
      "AI customer support assistants",
      "CRM and email automation",
      "Business workflow automation",
      "AI document processing",
      "Internal knowledge assistants",
      "AI API integrations",
    ],
  },
  {
    name: "Software & Infrastructure",
    items: [
      "Custom applications",
      "MVP engineering",
      "Internal management systems",
      "API integrations",
      "Database development",
      "Analytics dashboards",
      "Cloud deployment",
    ],
  },
];

function Services() {
  return (
    <>
      <PageIntro eyebrow="SERVICES" title="Built for your next challenge.">
        We partner with startups, growing businesses and established teams who need technology that
        solves real problems. Every engagement starts with your goals and ends with something that
        works.
      </PageIntro>

      <section className="border-b border-border">
        <div className="mx-auto grid max-w-7xl gap-px px-6 py-24 md:grid-cols-3">
          {groups.map((g) => (
            <div key={g.name} className="border-t border-border py-8 md:pr-8">
              <h2 className="text-2xl font-medium tracking-tight">{g.name}</h2>
              <ul className="mt-6 space-y-3 text-muted-foreground">
                {g.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl divide-y divide-border px-6 py-12">
          {services.map((s) => (
            <article
              key={s.id}
              id={s.id}
              className="grid scroll-mt-24 gap-4 py-12 md:grid-cols-[80px_1fr_1.4fr]"
            >
              <span className="font-mono text-xs text-muted-foreground">{s.n}</span>
              <div>
                <h2 className="text-3xl font-medium tracking-tight">{s.title}</h2>
                <p className="mt-3 text-muted-foreground">{s.body}</p>
              </div>
              <div>
                <dl className="grid gap-5 sm:grid-cols-3">
                  {(
                    [
                      ["A good fit for", s.forWho],
                      ["The challenge", s.solves],
                      ["What we can deliver", s.deliverables],
                    ] as const
                  ).map(([label, value]) => (
                    <div key={label}>
                      <dt className="font-mono text-[11px] tracking-widest text-muted-foreground">
                        {label.toUpperCase()}
                      </dt>
                      <dd className="mt-2 text-sm leading-relaxed">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a
                  href={projectEmailLink}
                  className="mt-5 inline-flex text-sm text-violet-soft underline-offset-4 hover:underline"
                >
                  Talk through this service
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section>
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-24 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              Pricing shaped around your scope.
            </h2>
            <p className="mt-4 text-muted-foreground">
              No two projects are alike, so we do not publish fixed prices. After a short
              conversation we share a clear proposal based on your requirements, timeline and goals.
            </p>
            <p className="mt-4 text-sm text-muted-foreground">
              We offer basic security configuration reviews as part of our engineering work. We do
              not offer penetration testing, compliance certification or incident response.
            </p>
          </div>
          <div className="md:justify-self-end md:self-end">
            <PrimaryLink href={projectEmailLink}>Request a Consultation</PrimaryLink>
          </div>
        </div>
      </section>
    </>
  );
}
