"use server";

import { Resend } from "resend";
import { contact } from "@/lib/content";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<"name" | "email" | "topic" | "message", string>>;
  values?: Record<string, string>;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const get = (k: string) => String(formData.get(k) ?? "").trim();
  const values = {
    name: get("name"),
    email: get("email"),
    phone: get("phone"),
    organization: get("organization"),
    topic: get("topic"),
    timing: get("timing"),
    parties: get("parties"),
    opposingCounsel: get("opposingCounsel"),
    message: get("message"),
  };

  // Honeypot: real visitors never fill this hidden field.
  if (get("website")) return { status: "success", message: "Thank you. Your message has been sent." };

  const errors: ContactState["errors"] = {};
  if (values.name.length < 2) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(values.email)) errors.email = "Please enter a valid email address.";
  if (!contact.topics.includes(values.topic)) errors.topic = "Please choose a topic.";
  if (values.message.length < 10) errors.message = "Please write a short message (10+ characters).";
  for (const k of ["phone", "organization", "timing", "parties", "opposingCounsel"] as const) {
    if (values[k].length > 300) values[k] = values[k].slice(0, 300);
  }
  if (values.message.length > 5000) errors.message = "Please keep your message under 5,000 characters.";
  if (Object.keys(errors).length) return { status: "error", errors, values };

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL;
  // Optional: comma-separated addresses blind-copied (BCC) on every enquiry.
  const bcc = (process.env.CONTACT_BCC_EMAIL ?? "")
    .split(",")
    .map((e) => e.trim())
    .filter(Boolean);
  if (!apiKey || !from || !to) {
    console.error("Contact form: RESEND_API_KEY, CONTACT_FROM_EMAIL or CONTACT_TO_EMAIL is not set.");
    return {
      status: "error",
      message: "The form is not configured yet. Please email directly instead.",
      values,
    };
  }

  const rows: [string, string][] = [
    ["Name", values.name],
    ["Email", values.email],
    ["Phone", values.phone || "—"],
    ["Organization", values.organization || "—"],
    ["Topic", values.topic],
    ["Timing / deadlines", values.timing || "—"],
  ];
  if (values.topic === "Expert witness") {
    rows.push(["Parties involved", values.parties || "—"], ["Opposing counsel", values.opposingCounsel || "—"]);
  }

  const { error } = await new Resend(apiKey).emails.send({
    from,
    to,
    ...(bcc.length ? { bcc } : {}),
    replyTo: values.email,
    subject: `Website enquiry: ${values.topic} — ${values.name}`,
    text: `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${values.message}`,
    html: `<table style="font-family:sans-serif;font-size:14px">${rows
      .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#595959">${k}</td><td>${escapeHtml(v)}</td></tr>`)
      .join("")}</table><p style="font-family:sans-serif;font-size:14px;white-space:pre-wrap">${escapeHtml(
      values.message,
    )}</p>`,
  });

  if (error) {
    console.error("Contact form: Resend error", error);
    return {
      status: "error",
      message: "Sorry, something went wrong sending your message. Please try again or email directly.",
      values,
    };
  }

  return { status: "success", message: "Thank you. Your message has been sent and I will reply shortly." };
}
