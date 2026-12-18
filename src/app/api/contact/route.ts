import { NextResponse } from "next/server";
import { PERSONAL_INFO } from "@/data/portfolio";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
}

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (name.length < 2 || name.length > 120) {
    return NextResponse.json(
      { ok: false, message: "Please provide a valid name (2–120 characters)." },
      { status: 400 }
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) {
    return NextResponse.json(
      { ok: false, message: "Please provide a valid email address." },
      { status: 400 }
    );
  }

  if (subject.length < 3 || subject.length > 200) {
    return NextResponse.json(
      { ok: false, message: "Please provide a subject (3–200 characters)." },
      { status: 400 }
    );
  }

  if (message.length < 10 || message.length > 4000) {
    return NextResponse.json(
      { ok: false, message: "Message must be between 10 and 4000 characters." },
      { status: 400 }
    );
  }

  // Option 1: Resend API (recommended for Vercel)
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";
    const toEmail = process.env.CONTACT_TO_EMAIL || PERSONAL_INFO.email;

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        html: `
          <h2>New Portfolio Inquiry</h2>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
          <hr />
          <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
        `,
      }),
    });

    if (!resendRes.ok) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Email service rejected the delivery request. Please try emailing directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Your message has been delivered to Md Ashad. Thank you for reaching out!",
    });
  }

  // Option 2: Formspree endpoint if configured
  const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT;
  if (formspreeEndpoint) {
    const fsRes = await fetch(formspreeEndpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ name, email, subject, message }),
    });

    if (!fsRes.ok) {
      return NextResponse.json(
        {
          ok: false,
          message: "Form forwarding failed. Please email directly instead.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Your message has been delivered to Md Ashad. Thank you for reaching out!",
    });
  }

  // Honest unconfigured fallback (no fake success state)
  const fallbackMailto = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;

  return NextResponse.json(
    {
      ok: false,
      code: "EMAIL_NOT_CONFIGURED",
      message:
        "Your message passed validation, but server email credentials (RESEND_API_KEY or FORMSPREE_ENDPOINT) are not configured in this environment yet. Use the button below to send directly via your email app.",
      fallbackMailto,
    },
    { status: 503 }
  );
}
