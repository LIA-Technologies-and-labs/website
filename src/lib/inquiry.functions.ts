import { createServerFn } from "@tanstack/react-start";
import { inquirySchema } from "./inquiry";

const inquiryAvailable = () =>
  process.env["INQUIRY_ENABLED"] === "true" &&
  Boolean(process.env["SUPABASE_URL"] && process.env["SUPABASE_SERVICE_ROLE_KEY"]);

export const getInquiryAvailability = createServerFn({ method: "GET" }).handler(() => ({
  enabled: inquiryAvailable(),
}));

export const submitInquiry = createServerFn({ method: "POST" })
  .validator((d: unknown) => inquirySchema.parse(d))
  .handler(async ({ data }) => {
    // Silently accept submissions that fill the hidden honeypot without storing them.
    if (data.website?.trim()) return { ok: true as const };

    if (!inquiryAvailable()) {
      return { ok: false as const, reason: "configuration" as const };
    }

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("project_inquiries").insert({
      full_name: data.fullName,
      email: data.email,
      company: data.company ?? null,
      service: data.service,
      budget: data.budget ?? null,
      timeline: data.timeline ?? null,
      description: data.description,
    });
    if (error) {
      console.error("inquiry insert failed", error.code);
      return { ok: false as const, reason: "submission" as const };
    }
    return { ok: true as const };
  });
