"use server";

import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { secretClient } from "@/lib/supabase/secret";
import { contactSchema, fieldErrors, type FieldErrors } from "@/lib/validation";

export type ContactState = {
  status: "idle" | "sent" | "invalid" | "failed";
  message?: string;
  errors?: FieldErrors;
  values?: { name: string; email: string; topic: string; body: string };
};

export async function sendMessage(_: ContactState, form: FormData): Promise<ContactState> {
  const read = (name: string) => String(form.get(name) ?? "");
  const values = { name: read("name"), email: read("email"), topic: read("topic"), body: read("body") };

  // Hidden field. People never see it, form-filling bots usually complete it.
  if (read("company_site")) return { status: "sent" };

  const parsed = contactSchema.safeParse(values);
  if (!parsed.success) {
    return { status: "invalid", errors: fieldErrors(parsed.error), values };
  }

  const supabase = secretClient();
  const salt = process.env.CONTACT_HASH_SALT;
  if (!supabase || !salt) {
    console.error("[contact] SUPABASE_SECRET_KEY or CONTACT_HASH_SALT is missing, message not saved.");
    return {
      status: "failed",
      message: "The form cannot send right now. Please email me instead, the address is on this page.",
      values,
    };
  }

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const { name, email, topic, body } = parsed.data;
  const { error } = await supabase.rpc("submit_message", {
    p_name: name,
    p_email: email,
    p_topic: topic,
    p_body: body,
    p_sender_hash: createHash("sha256").update(`${salt}:${ip}`).digest("hex"),
  });

  if (error) {
    const limited = error.message.includes("rate_limited");
    if (!limited) console.error("[contact] Message not saved:", error.message);
    return {
      status: "failed",
      message: limited
        ? "You have sent several messages in the last hour. Please wait a little, or email me."
        : "Your message was not sent. Please try again, or email me.",
      values,
    };
  }
  return { status: "sent" };
}
