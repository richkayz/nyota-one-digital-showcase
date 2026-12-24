import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";

import { enquirySchema } from "./enquiry-schema";

/** Stores one project enquiry and tells the project's owner about it. */
export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((d) => enquirySchema.parse(d))
  .handler(async ({ data }): Promise<{ ok: boolean }> => {
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("project_enquiries").insert({
      id,
      full_name: data.fullName,
      organisation: data.organisation,
      email: data.email,
      whatsapp: data.whatsapp,
      country: data.country,
      service: data.service,
      budget: data.budget,
      description: data.description,
    });
    if (error) {
      console.error("project enquiry not stored", error.message);
      return { ok: false };
    }
    if (data.website) return { ok: true }; // a bot: stored, not emailed

    await notifyOwner(
      {
        subject: "New project enquiry from the NyotaOne website",
        text: [
          `Name: ${data.fullName}`,
          `Business or organisation: ${data.organisation || "-"}`,
          `Email: ${data.email}`,
          `WhatsApp: ${data.whatsapp || "-"}`,
          `Country: ${data.country}`,
          `Service required: ${data.service}`,
          `Estimated budget: ${data.budget || "-"}`,
          "",
          data.description,
        ].join("\n"),
        replyTo: data.email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `enquiry-${id}` },
    );
    return { ok: true };
  });
