import { NextRequest, NextResponse } from "next/server";

const MAX_FIELD_LENGTH = 200;
const MAX_MESSAGE_LENGTH = 5000;
const DEFAULT_TO_EMAIL = "chand.mohamed@safeglobal.world";
const DEFAULT_FROM_EMAIL = "Safeglobal Contact <onboarding@resend.dev>";

function sanitize(value: unknown, maxLength: number): string {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: NextRequest) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error("Contact API error: RESEND_API_KEY is not configured.");
      return NextResponse.json(
        { error: "Email service is not configured yet. Please contact us directly." },
        { status: 500 }
      );
    }

    const body = await request.json();

    const firstName = sanitize(body.firstName, MAX_FIELD_LENGTH);
    const lastName = sanitize(body.lastName, MAX_FIELD_LENGTH);
    const email = sanitize(body.email, MAX_FIELD_LENGTH);
    const company = sanitize(body.company, MAX_FIELD_LENGTH);
    const industry = sanitize(body.industry, MAX_FIELD_LENGTH);
    const employees = sanitize(body.employees, MAX_FIELD_LENGTH);
    const message = sanitize(body.message, MAX_MESSAGE_LENGTH);

    if (!firstName || !lastName || !email || !company) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      );
    }

    const toEmail = process.env.CONTACT_TO_EMAIL || DEFAULT_TO_EMAIL;
    const fromEmail = process.env.RESEND_FROM_EMAIL || DEFAULT_FROM_EMAIL;

    const html = `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${escapeHtml(firstName)} ${escapeHtml(lastName)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Company:</strong> ${escapeHtml(company)}</p>
      <p><strong>Industry:</strong> ${escapeHtml(industry || "N/A")}</p>
      <p><strong>Employees:</strong> ${escapeHtml(employees || "N/A")}</p>
      <h3>Message:</h3>
      <p>${escapeHtml(message).replace(/\n/g, "<br>") || "No message provided."}</p>
      <hr />
      <small>Submitted at: ${new Date().toISOString()}</small>
    `;

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `New Lead: ${firstName} ${lastName} from ${company}`,
        html,
      }),
    });

    if (!res.ok) {
      const errorText = await res.text().catch(() => "");
      console.error("Resend API error:", res.status, errorText);
      return NextResponse.json(
        { error: "Failed to send message. Please try again later." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Thank you for your interest! Our team will be in touch soon.",
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { error: "Failed to send message. Please try again later." },
      { status: 500 }
    );
  }
}
