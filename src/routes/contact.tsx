import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import { Eyebrow } from "@/components/site/Section";
import { inquirySchema, serviceOptions, type InquiryInput } from "@/lib/inquiry";
import { pageHead, projectEmailLink, site } from "@/lib/site";
import { getInquiryAvailability, submitInquiry } from "@/lib/inquiry.functions";

export const Route = createFileRoute("/contact")({
  loader: () => getInquiryAvailability(),
  head: () =>
    pageHead(
      "Contact",
      "Tell LIA Technologies & Labs about your project and the technology challenge you are working through.",
    ),
  component: Contact,
});

type FieldErrors = Partial<Record<keyof InquiryInput, string>>;

function Contact() {
  const { enabled } = Route.useLoaderData();
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [formError, setFormError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");
    setSent(false);
    const form = event.currentTarget;
    const parsed = inquirySchema.safeParse(Object.fromEntries(new FormData(form)));

    if (!parsed.success) {
      const next: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof InquiryInput;
        if (key && !next[key]) next[key] = issue.message;
      }
      setFieldErrors(next);
      setFormError("Please review the highlighted fields and try again.");
      return;
    }

    setFieldErrors({});
    setBusy(true);
    try {
      const result = await submitInquiry({ data: parsed.data });
      if (result.ok) {
        setSent(true);
        form.reset();
      } else if (result.reason === "configuration") {
        setFormError(
          "This form is not connected yet. LIA needs to configure its Supabase server credentials before inquiries can be delivered.",
        );
      } else {
        setFormError("We could not submit your inquiry right now. Please try again later.");
      }
    } catch {
      setFormError("We could not submit your inquiry right now. Please try again later.");
    } finally {
      setBusy(false);
    }
  }

  const inputClass =
    "mt-2 w-full rounded-md border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  const labelClass = "block text-sm font-medium";

  return (
    <>
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 pb-20 pt-24 md:grid-cols-[0.8fr_1.2fr] md:gap-20 md:pb-28 md:pt-32">
          <div>
            <Eyebrow>CONTACT</Eyebrow>
            <h1 className="animate-rise mt-6 max-w-xl text-5xl font-semibold tracking-tight md:text-7xl">
              Let&apos;s build something meaningful.
            </h1>
            <p className="mt-6 max-w-md text-lg text-muted-foreground">
              {enabled
                ? "Share what you are working on, where things feel stuck and what a useful next step would look like. We will use your note to understand the project and follow up with you."
                : "We are preparing a reliable way to receive project inquiries. The form will appear here when it is ready."}
            </p>
            <p className="mt-5 text-sm text-muted-foreground">
              Prefer email?{" "}
              <a href={projectEmailLink} className="text-violet-soft underline underline-offset-4">
                {site.email}
              </a>
            </p>
            {enabled && (
              <div className="mt-10 border-t border-border pt-6 text-sm text-muted-foreground">
                <p className="font-mono text-xs tracking-widest">WHAT HAPPENS NEXT</p>
                <p className="mt-3">
                  We review your inquiry, ask any follow up questions and discuss a practical way to
                  move forward.
                </p>
              </div>
            )}
          </div>

          {!enabled && (
            <div className="border border-border bg-secondary p-7 md:p-9" role="status">
              <p className="font-mono text-xs tracking-widest text-violet-soft">
                INQUIRIES TEMPORARILY UNAVAILABLE
              </p>
              <h2 className="mt-5 text-2xl font-medium">Our contact channel is being set up.</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Email us directly and we will get back to you about your project.
              </p>
              <a href={projectEmailLink} className="mt-6 inline-flex rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground">
                Email LIA Technologies &amp; Labs
                <ArrowUpRight className="ml-2 h-4 w-4" />
              </a>
            </div>
          )}
          {enabled && (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-xl border border-border bg-secondary p-6 md:p-8"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label className={labelClass} htmlFor="fullName">
                    Full name{" "}
                    <span aria-hidden="true" className="text-violet-soft">
                      *
                    </span>
                  </label>
                  <input
                    className={inputClass}
                    id="fullName"
                    name="fullName"
                    autoComplete="name"
                    required
                    minLength={2}
                    maxLength={120}
                    aria-invalid={Boolean(fieldErrors.fullName)}
                    aria-describedby={fieldErrors.fullName ? "fullName-error" : undefined}
                  />
                  {fieldErrors.fullName && (
                    <p id="fullName-error" className="mt-1 text-sm text-destructive">
                      {fieldErrors.fullName}
                    </p>
                  )}
                </div>
                <div>
                  <label className={labelClass} htmlFor="email">
                    Business email{" "}
                    <span aria-hidden="true" className="text-violet-soft">
                      *
                    </span>
                  </label>
                  <input
                    className={inputClass}
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={200}
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={fieldErrors.email ? "email-error" : undefined}
                  />
                  {fieldErrors.email && (
                    <p id="email-error" className="mt-1 text-sm text-destructive">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
                <div>
                  <label className={labelClass} htmlFor="company">
                    Company or organization
                  </label>
                  <input
                    className={inputClass}
                    id="company"
                    name="company"
                    autoComplete="organization"
                    maxLength={160}
                    aria-invalid={Boolean(fieldErrors.company)}
                  />
                  {fieldErrors.company && (
                    <p className="mt-1 text-sm text-destructive">{fieldErrors.company}</p>
                  )}
                </div>
                <div>
                  <label className={labelClass} htmlFor="service">
                    What can we help with?{" "}
                    <span aria-hidden="true" className="text-violet-soft">
                      *
                    </span>
                  </label>
                  <select
                    className={inputClass}
                    id="service"
                    name="service"
                    defaultValue=""
                    required
                    aria-invalid={Boolean(fieldErrors.service)}
                    aria-describedby={fieldErrors.service ? "service-error" : undefined}
                  >
                    <option value="" disabled>
                      Select a service
                    </option>
                    {serviceOptions.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.service && (
                    <p id="service-error" className="mt-1 text-sm text-destructive">
                      {fieldErrors.service}
                    </p>
                  )}
                </div>
                <div>
                  <label className={labelClass} htmlFor="budget">
                    Estimated budget{" "}
                    <span className="font-normal text-muted-foreground">(optional)</span>
                  </label>
                  <select className={inputClass} id="budget" name="budget" defaultValue="">
                    <option value="">Choose a range</option>
                    <option>Under $2,500</option>
                    <option>$2,500 to $10,000</option>
                    <option>$10,000 to $25,000</option>
                    <option>Over $25,000</option>
                    <option>Not sure yet</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass} htmlFor="timeline">
                    Ideal timeline{" "}
                    <span className="font-normal text-muted-foreground">(optional)</span>
                  </label>
                  <select className={inputClass} id="timeline" name="timeline" defaultValue="">
                    <option value="">Choose a timeline</option>
                    <option>As soon as possible</option>
                    <option>Within 1 to 3 months</option>
                    <option>Within 3 to 6 months</option>
                    <option>Still exploring</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass} htmlFor="description">
                    Tell us about the project{" "}
                    <span aria-hidden="true" className="text-violet-soft">
                      *
                    </span>
                  </label>
                  <textarea
                    className={`${inputClass} min-h-36 resize-y`}
                    id="description"
                    name="description"
                    required
                    minLength={20}
                    maxLength={5000}
                    placeholder="What are you trying to make easier, improve or bring to life?"
                    aria-invalid={Boolean(fieldErrors.description)}
                    aria-describedby={
                      fieldErrors.description ? "description-error" : "description-hint"
                    }
                  />
                  <p id="description-hint" className="mt-2 text-xs text-muted-foreground">
                    Please include at least 20 characters. A few sentences is plenty.
                  </p>
                  {fieldErrors.description && (
                    <p id="description-error" className="mt-1 text-sm text-destructive">
                      {fieldErrors.description}
                    </p>
                  )}
                </div>
              </div>

              <div
                className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden"
                aria-hidden="true"
              >
                <label htmlFor="website">Leave this field empty</label>
                <input id="website" name="website" tabIndex={-1} autoComplete="off" />
              </div>

              <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
                We use the information you provide to review your request and respond to you. Do not
                include passwords or sensitive personal information.
              </p>
              {formError && (
                <p
                  className="mt-5 rounded-md border border-destructive/40 bg-destructive/10 p-3 text-sm text-foreground"
                  role="alert"
                >
                  {formError}
                </p>
              )}
              {sent && (
                <p
                  className="mt-5 flex items-center gap-2 rounded-md border border-violet/40 bg-violet/10 p-3 text-sm text-foreground"
                  role="status"
                >
                  <Check className="h-4 w-4 text-violet-soft" />
                  Thank you. Your inquiry has been received.
                </p>
              )}
              <button
                className="mt-6 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-60"
                type="submit"
                disabled={busy}
              >
                {busy ? "Sending…" : "Send inquiry"}
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
