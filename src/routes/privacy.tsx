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
    <>
      <PageIntro eyebrow="DRAFT · PENDING LEGAL REVIEW" title="Privacy">
        This notice describes the information the LIA project inquiry form is designed to collect.
        It still needs review by a legal professional before it can serve as a final privacy policy.
      </PageIntro>
      <section>
        <div className="mx-auto max-w-3xl space-y-8 px-6 py-16 text-muted-foreground md:py-24">
          <article>
            <h2 className="text-xl font-medium text-foreground">
              Information submitted through the form
            </h2>
            <p className="mt-3 leading-relaxed">
              The form requests your name and email address, and optionally your organization,
              service interest, budget range and timeline. It also asks for a description of your
              project. Please do not include passwords or sensitive personal information.
            </p>
          </article>
          <article>
            <h2 className="text-xl font-medium text-foreground">How the information is used</h2>
            <p className="mt-3 leading-relaxed">
              When inquiry submission is configured, LIA stores submitted inquiries in its Supabase
              database so the team can review project requests and respond. The form does not
              currently use an email marketing or analytics integration.
            </p>
          </article>
          <article>
            <h2 className="text-xl font-medium text-foreground">Service providers and storage</h2>
            <p className="mt-3 leading-relaxed">
              Inquiry storage is designed to use Supabase. The website also loads the Geist typeface
              from Google Fonts. The final notice should identify applicable providers, retention
              practices and a contact for privacy requests after the production setup is confirmed.
            </p>
          </article>
          <p className="border-t border-border pt-6 text-sm">
            Draft pending confirmation of production settings and legal review.
          </p>
        </div>
      </section>
    </>
  );
}
