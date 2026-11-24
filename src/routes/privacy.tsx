import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/site/Section";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    ...pageHead("Privacy", "Privacy for LIA Technologies & Labs. Draft pending legal review."),
    meta: [
      ...pageHead("Privacy", "Draft pending legal review.").meta,
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <PageIntro eyebrow="DRAFT · PENDING LEGAL REVIEW" title="Privacy">
      This page is a draft and will be published once it has been reviewed by a legal professional.
    </PageIntro>
  );
}
