import nodemailer from "nodemailer";
import { siteConfig } from "@/config/site";
import { BROADBAND_PLANS } from "@/data/plans";
import type { InquiryInput } from "./validation";

export interface DispatchResult {
  channel: "smtp" | "webhook" | "console";
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatPlanLabel(planSlug?: string, tenure?: string): string {
  if (!planSlug) return "Not specified";
  const found = BROADBAND_PLANS.find((p) => p.slug === planSlug);
  if (!found) return planSlug;
  const tenureLabel = tenure ? ` (${tenure} days)` : "";
  return `${found.name} — ${found.speedMbps} Mbps${tenureLabel}`;
}

export async function dispatchInquiry(
  data: InquiryInput
): Promise<DispatchResult> {
  const planLabel = formatPlanLabel(data.planSlug, data.tenure);
  const webhookUrl = process.env.INQUIRY_WEBHOOK_URL;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  if (webhookUrl) {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        source: siteConfig.brandName,
        receivedAt: new Date().toISOString(),
        ...data,
        planLabel,
      }),
    });
    if (!res.ok) {
      throw new Error(`Webhook responded with status ${res.status}`);
    }
  }

  if (smtpUser && smtpPass) {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const toEmail = process.env.INQUIRY_TO_EMAIL || siteConfig.contact.email;
    const subject = `New ${data.connectionType.toUpperCase()} Inquiry: ${data.name} (${data.area})`;

    const textBody = [
      `New inquiry received for ${siteConfig.brandName}`,
      `----------------------------------------`,
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      `Email: ${data.email || "Not provided"}`,
      `Customer Type: ${data.connectionType}`,
      `Service: ${data.serviceType}`,
      `Plan: ${planLabel}`,
      `Area / Town: ${data.area}`,
      `Address: ${data.address}`,
      `Message: ${data.message || "None"}`,
    ].join("\n");

    const htmlBody = `
      <h2>New Connection / Service Inquiry</h2>
      <table cellpadding="6" cellspacing="0" border="1" style="border-collapse:collapse;border-color:#cbd5e1;">
        <tr><td><strong>Name</strong></td><td>${escapeHtml(data.name)}</td></tr>
        <tr><td><strong>Phone</strong></td><td>${escapeHtml(data.phone)}</td></tr>
        <tr><td><strong>Email</strong></td><td>${escapeHtml(data.email || "Not provided")}</td></tr>
        <tr><td><strong>Type</strong></td><td>${escapeHtml(data.connectionType)}</td></tr>
        <tr><td><strong>Service</strong></td><td>${escapeHtml(data.serviceType)}</td></tr>
        <tr><td><strong>Selected Plan</strong></td><td>${escapeHtml(planLabel)}</td></tr>
        <tr><td><strong>Area / Town</strong></td><td>${escapeHtml(data.area)}</td></tr>
        <tr><td><strong>Address</strong></td><td>${escapeHtml(data.address)}</td></tr>
        <tr><td><strong>Message</strong></td><td>${escapeHtml(data.message || "None")}</td></tr>
      </table>
    `;

    await transporter.sendMail({
      from: `"${siteConfig.brandName} Website" <${smtpUser}>`,
      to: toEmail,
      replyTo: data.email || undefined,
      subject,
      text: textBody,
      html: htmlBody,
    });

    return { channel: "smtp" };
  }

  if (webhookUrl) {
    return { channel: "webhook" };
  }

  // Fallback for local development when SMTP/webhook env vars are not configured yet.
  console.info("[Inquiry Received - Dev Log]", {
    ...data,
    planLabel,
    timestamp: new Date().toISOString(),
  });
  return { channel: "console" };
}
