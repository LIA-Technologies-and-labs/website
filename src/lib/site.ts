export const site = {
  name: "LIA Technologies & Labs",
  tagline: "Where Ambition Meets Infinity.",
  // Fill these in once real profiles and contact details exist. Empty values stay hidden.
  email: "liatechlabs@gmail.com",
  socials: [] as { label: string; href: string }[],
};

export const projectEmailLink =
  "mailto:liatechlabs@gmail.com?subject=Project%20inquiry%20for%20LIA%20Technologies%20%26%20Labs";

export const nav = [
  { to: "/services", label: "Services" },
  { to: "/labs", label: "Labs" },
  { to: "/about", label: "About" },
] as const;

export const services = [
  {
    id: "web",
    n: "01",
    title: "Web Design & Development",
    body: "Modern websites, redesigns, business platforms and digital experiences that work on every screen.",
    forWho:
      "Businesses that need a stronger online presence, a clearer customer journey or a more capable website.",
    solves:
      "Outdated pages, difficult updates, slow experiences and disconnected booking or commerce flows.",
    deliverables:
      "Responsive website, content structure, accessibility improvements, integrations and launch support.",
  },
  {
    id: "ai",
    n: "02",
    title: "AI & Intelligent Automation",
    body: "AI assistants, workflow automation, business process integrations and intelligent tools.",
    forWho:
      "Teams handling repeat questions, manual handoffs or information spread across business tools.",
    solves:
      "Repetitive work and slow information retrieval, with people kept in control of important decisions.",
    deliverables:
      "A scoped assistant or workflow, relevant integrations, safeguards and handoff documentation.",
  },
  {
    id: "software",
    n: "03",
    title: "Custom Software Engineering",
    body: "Web applications, internal tools, dashboards, APIs and software platforms built to scale.",
    forWho:
      "Organizations whose process or product idea does not fit available off the shelf software.",
    solves:
      "Fragmented workflows, manual tracking or an early product that needs a working technical foundation.",
    deliverables:
      "A web application, internal dashboard, API or MVP shaped around the agreed requirements.",
  },
  {
    id: "accessibility",
    n: "04",
    title: "Accessibility & Optimization",
    body: "Accessible interfaces, performance improvements, usability and technical SEO foundations.",
    forWho: "Teams improving an existing site or preparing a digital product for a wider audience.",
    solves:
      "Interaction barriers, slow pages, unclear navigation and technical issues that make discovery harder.",
    deliverables:
      "A focused review, prioritized fixes and implementation support for agreed improvements.",
  },
  {
    id: "data",
    n: "05",
    title: "Data & Analytics",
    body: "Data pipelines, reporting automation, dashboards and business intelligence.",
    forWho:
      "Teams that bring together business information to make routine reporting and decisions easier.",
    solves:
      "Manual spreadsheet work, duplicated data entry and information that is difficult to interpret.",
    deliverables:
      "Data processing, reporting workflows or dashboards built around available data sources.",
  },
  {
    id: "cloud",
    n: "06",
    title: "Cloud & Technical Infrastructure",
    body: "Application deployment, databases, CI/CD, monitoring and infrastructure improvements.",
    forWho:
      "Businesses launching a new application or improving how an existing service is deployed and maintained.",
    solves:
      "Unclear release processes, limited visibility into application health and infrastructure that needs attention.",
    deliverables:
      "Deployment setup, database configuration, monitoring and maintenance recommendations.",
  },
] as const;

export function pageHead(title: string, description: string) {
  const full = `${title} | LIA Technologies & Labs`;
  return {
    meta: [
      { title: full },
      { name: "description", content: description },
      { property: "og:title", content: full },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
