"use server";

import type { ContactState } from "@/lib/contact";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function field(formData: FormData, name: string) {
  const v = formData.get(name);
  return typeof v === "string" ? v.trim() : "";
}

export async function submitContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const values = {
    name: field(formData, "name"),
    email: field(formData, "email"),
    phone: field(formData, "phone"),
    city: field(formData, "city"),
    service: field(formData, "service"),
    homeType: field(formData, "homeType"),
    message: field(formData, "message"),
  };

  // Honeypot: real people never fill this hidden field.
  if (field(formData, "company")) {
    return { status: "success", message: "Thanks! We'll be in touch soon." };
  }

  const errors: ContactState["errors"] = {};
  if (values.name.length < 2) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(values.email)) errors.email = "Please enter a valid email.";
  if (values.phone && values.phone.replace(/\D/g, "").length < 10)
    errors.phone = "Please enter a 10-digit phone number.";
  if (!values.service) errors.service = "Please pick what you're interested in.";
  if (values.message.length > 2000) errors.message = "Please keep it under 2,000 characters.";

  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      message: "Please fix the highlighted fields.",
      errors,
      values,
    };
  }

  // TODO: deliver the lead — e.g. send an email (Resend, SendGrid),
  // post to a CRM, or save to a database. For now it's logged on the server.
  console.log("[contact] New quote request:", values);

  return {
    status: "success",
    message: `Thanks, ${values.name.split(" ")[0]}! We got your request and will reach out within one business day.`,
  };
}
