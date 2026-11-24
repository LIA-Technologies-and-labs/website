import { createServerFn } from "@tanstack/react-start";
import { inquirySchema } from "./inquiry";

export const submitInquiry = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => inquirySchema.parse(d))
  .handler(async ({ data }) => {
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
      console.error("inquiry insert failed", error);
      return { ok: false as const };
    }
    return { ok: true as const };
  });
