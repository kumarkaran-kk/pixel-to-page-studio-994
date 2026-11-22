import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { enquirySchema } from "./enquiry";

export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => enquirySchema.parse(input))
  .handler(async ({ data }) => {
    // Spam protection: honeypot filled, or submitted impossibly fast.
    if (data.website || (data.startedAt && Date.now() - data.startedAt < 2500)) {
      return { ok: true as const };
    }
    const url = process.env["SUPABASE_URL"];
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
    if (!url || !key) return { ok: false as const, error: "Enquiries aren't configured yet." };
    const supabase = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
    const { error } = await supabase.from("enquiries").insert({
      full_name: data.full_name,
      email: data.email,
      phone: data.phone || null,
      company: data.company || null,
      service: data.service,
      budget: data.budget || null,
      message: data.message,
    });
    if (error) {
      console.error("enquiry insert failed", error.message);
      return { ok: false as const, error: "We couldn't save your message. Please try again." };
    }
    return { ok: true as const };
  });
