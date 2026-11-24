import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/site/Section";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/terms")({
  head: () => ({
    ...pageHead("Terms", "Terms for LIA Technologies & Labs. Draft pending legal review."),
    meta: [
      ...pageHead("Terms", "Draft pending legal review.").meta,
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <PageIntro eyebrow="DRAFT · PENDING LEGAL REVIEW" title="Terms">
      This page is a draft and will be published once it has been reviewed by a legal professional.
    </PageIntro>
  );
}
