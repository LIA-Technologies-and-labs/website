export const site = {
  name: "LIA Technologies & Labs",
  tagline: "Where Ambition Meets Infinity.",
  // Fill these in once real profiles and contact details exist. Empty values stay hidden.
  email: "",
  socials: [] as { label: string; href: string }[],
};

export const nav = [
  { to: "/services", label: "Services" },
  { to: "/labs", label: "Labs" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export const services = [
  {
    id: "web",
    n: "01",
    title: "Web Design & Development",
    body: "Modern websites, redesigns, business platforms and digital experiences that work on every screen.",
  },
  {
    id: "ai",
    n: "02",
    title: "AI & Intelligent Automation",
    body: "AI assistants, workflow automation, business process integrations and intelligent tools.",
  },
  {
    id: "software",
    n: "03",
    title: "Custom Software Engineering",
    body: "Web applications, internal tools, dashboards, APIs and software platforms built to scale.",
  },
  {
    id: "accessibility",
    n: "04",
    title: "Accessibility & Optimization",
    body: "Accessible interfaces, performance improvements, usability and technical SEO foundations.",
  },
  {
    id: "data",
    n: "05",
    title: "Data & Analytics",
    body: "Data pipelines, reporting automation, dashboards and business intelligence.",
  },
  {
    id: "cloud",
    n: "06",
    title: "Cloud & Technical Infrastructure",
    body: "Application deployment, databases, CI/CD, monitoring and infrastructure improvements.",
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
