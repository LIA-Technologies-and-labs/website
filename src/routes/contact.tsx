import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { PageIntro } from "@/components/site/Section";
import { submitInquiry } from "@/lib/inquiry.functions";
import { inquirySchema, serviceOptions } from "@/lib/inquiry";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("Contact", "Tell LIA Technologies & Labs about your project."),
  component: Contact,
});

const fieldClass =
  "mt-2 w-full rounded-md border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-soft";

function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());
    const parsed = inquirySchema.safeParse(values);
    if (!parsed.success) {
      setMessage(parsed.error.issues[0]?.message ?? "Please review the form.");
      setStatus("error");
      return;
    }
    setStatus("sending");
    setMessage("");
    try {
      const result = await submitInquiry({ data: parsed.data });
      if (!result.ok) throw new Error("Submission failed");
      form.reset();
      setStatus("sent");
      setMessage("Thank you. Your inquiry has been received.");
    } catch {
      setStatus("error");
      setMessage("We couldn't send your inquiry right now. Please try again later.");
    }
  }

  return (
    <>
      <PageIntro eyebrow="CONTACT" title="Tell us what you're building.">
        Share the challenge, the timing, and what a useful outcome would look like. We will review
        your note and respond directly.
      </PageIntro>
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <p className="font-mono text-xs tracking-widest text-violet-soft">PROJECT INQUIRY</p>
            <h2 className="mt-4 text-3xl font-medium tracking-tight">Start with the essentials.</h2>
            <p className="mt-5 max-w-sm text-muted-foreground">
              No polished brief needed. A few sentences about your goals are enough to start a
              conversation.
            </p>
          </div>
          <form onSubmit={onSubmit} className="grid gap-6" aria-label="Project inquiry">
            <div className="grid gap-6 sm:grid-cols-2">
              <label className="text-sm font-medium">
                Name <span aria-hidden="true">*</span>
                <input
                  className={fieldClass}
                  name="fullName"
                  autoComplete="name"
                  required
                  maxLength={120}
                />
              </label>
              <label className="text-sm font-medium">
                Email <span aria-hidden="true">*</span>
                <input
                  className={fieldClass}
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={200}
                />
              </label>
            </div>
            <label className="text-sm font-medium">
              Company <span className="text-muted-foreground">(optional)</span>
              <input
                className={fieldClass}
                name="company"
                autoComplete="organization"
                maxLength={160}
              />
            </label>
            <label className="text-sm font-medium">
              What can we help with? <span aria-hidden="true">*</span>
              <select className={fieldClass} name="service" required defaultValue="">
                <option value="" disabled>
                  Select a service
                </option>
                {serviceOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-sm font-medium">
              Tell us about your project <span aria-hidden="true">*</span>
              <textarea
                className={`${fieldClass} min-h-44 resize-y`}
                name="description"
                required
                minLength={20}
                maxLength={5000}
                placeholder="What are you trying to accomplish?"
              />
            </label>
            <div className="sr-only" aria-hidden="true">
              <label>
                Website
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            <p
              role="status"
              aria-live="polite"
              className={
                status === "error" ? "text-sm text-red-300" : "text-sm text-muted-foreground"
              }
            >
              {message}
            </p>
            <button
              type="submit"
              disabled={status === "sending"}
              className="w-fit rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              {status === "sending" ? "Sending…" : "Send inquiry"}
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
