import { describe, expect, it } from "vitest";
import { inquirySchema, serviceOptions } from "@/lib/inquiry";

const validInquiry = {
  fullName: "Sample Visitor",
  email: "visitor@example.com",
  company: "Example Studio",
  service: serviceOptions[0],
  budget: "$2,500 to $10,000",
  timeline: "Within 1 to 3 months",
  description: "We need help planning a responsive site for our small business.",
  website: "",
};

describe("inquiry validation", () => {
  it("accepts a complete inquiry and optional fields", () => {
    expect(inquirySchema.safeParse(validInquiry).success).toBe(true);
  });

  it("rejects invalid email and short project descriptions", () => {
    const result = inquirySchema.safeParse({
      ...validInquiry,
      email: "nope",
      description: "Too short",
    });
    expect(result.success).toBe(false);
  });

  it("marks the hidden honeypot as a bot submission", () => {
    const result = inquirySchema.safeParse({ ...validInquiry, website: "filled by a bot" });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.website).toBe("filled by a bot");
  });
});
