import { NextRequest } from "next/server";

interface ContactPayload {
  name: string;
  email: string;
  message: string;
  company?: string;
  source?: string;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: NextRequest) {
  let body: ContactPayload;

  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { name, email, message, company, source } = body;

  // Server-side validation
  if (!name || typeof name !== "string" || name.trim().length < 2) {
    return Response.json({ error: "Please provide your name." }, { status: 400 });
  }

  if (!email || !isValidEmail(email)) {
    return Response.json({ error: "Please provide a valid email address." }, { status: 400 });
  }

  if (!message || typeof message !== "string" || message.trim().length < 10) {
    return Response.json(
      { error: "Please provide a message of at least 10 characters." },
      { status: 400 }
    );
  }

  // Basic spam check: prevent excessively long input
  if (name.length > 100 || email.length > 200 || message.length > 5000) {
    return Response.json({ error: "Input exceeds allowed length." }, { status: 400 });
  }

  const webhookUrl = process.env.MAKE_WEBHOOK_URL;

  if (!webhookUrl) {
    // In development without the webhook configured, log and return success
    console.log("[Contact Form] MAKE_WEBHOOK_URL not set. Payload:", {
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
      company: company?.trim() || null,
      source: source || null,
      submittedAt: new Date().toISOString(),
    });
    return Response.json({ ok: true });
  }

  try {
    const webhookRes = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
        company: company?.trim() || null,
        source: source || null,
        submittedAt: new Date().toISOString(),
        origin: request.headers.get("origin") || "unknown",
      }),
    });

    if (!webhookRes.ok) {
      console.error("[Contact Form] Webhook returned non-OK:", webhookRes.status);
      return Response.json(
        { error: "Failed to send your message. Please try again shortly." },
        { status: 502 }
      );
    }

    return Response.json({ ok: true });
  } catch (err) {
    console.error("[Contact Form] Webhook error:", err);
    return Response.json(
      { error: "Failed to send your message. Please try again shortly." },
      { status: 502 }
    );
  }
}
