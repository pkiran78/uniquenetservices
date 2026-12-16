import { NextRequest, NextResponse } from "next/server";
import { dispatchInquiry } from "@/lib/mailer";
import { inquirySchema } from "@/lib/validation";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 8;
const ipRequests = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipRequests.get(ip) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX) {
    ipRequests.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipRequests.set(ip, timestamps);

  // Prevent unbounded map growth across long-lived processes.
  if (ipRequests.size > 1000) {
    for (const [key, list] of ipRequests.entries()) {
      if (list.every((ts) => now - ts >= RATE_LIMIT_WINDOW_MS)) {
        ipRequests.delete(key);
      }
    }
  }
  return false;
}

export async function POST(request: NextRequest) {
  const clientIp =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown";

  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        success: false,
        message: "Too many requests. Please wait a few minutes or call us directly.",
      },
      { status: 429 }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = inquirySchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        message: "Please check the highlighted fields.",
        errors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  // Silently accept honeypot-triggered bot submissions without dispatching.
  if (parsed.data.website && parsed.data.website.length > 0) {
    return NextResponse.json({
      success: true,
      message: "Inquiry received.",
    });
  }

  try {
    const result = await dispatchInquiry(parsed.data);
    return NextResponse.json({
      success: true,
      channel: result.channel,
      message:
        "Thank you! Your request has been received. Our team will contact you shortly.",
    });
  } catch (error) {
    console.error("Failed to dispatch inquiry:", error);
    return NextResponse.json(
      {
        success: false,
        message:
          "Unable to send email right now. Please contact us via phone or WhatsApp below.",
      },
      { status: 500 }
    );
  }
}
