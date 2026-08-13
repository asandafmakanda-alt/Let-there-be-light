import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Human-readable subject + heading per form. Add a new entry here if a
// new form is ever added to the site.
const FORM_LABELS: Record<string, string> = {
  "apply-land": "Agricultural Land Application",
  "apply-retail": "Vuka Retail Application",
  donate: "Donor / Partner Signup",
  contact: "Contact Form Message",
};

// Turns a field's `name` attribute (e.g. "contact-name") into a readable
// label (e.g. "Contact Name") for the email body.
function prettifyKey(key: string): string {
  return key
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function buildEmailBody(data: Record<string, string | string[]>): string {
  return Object.entries(data)
    .map(([key, value]) => {
      const label = prettifyKey(key);
      const displayValue = Array.isArray(value) ? value.join(", ") : value;
      return `${label}: ${displayValue}`;
    })
    .join("\n");
}

export async function POST(request: Request) {
  try {
    const { formType, data } = (await request.json()) as {
      formType?: string;
      data?: Record<string, string | string[]>;
    };

    if (!formType || !data || !(formType in FORM_LABELS)) {
      return NextResponse.json(
        { error: "Invalid form submission." },
        { status: 400 }
      );
    }

    const {
      SMTP_HOST,
      SMTP_PORT,
      SMTP_USER,
      SMTP_PASSWORD,
      SMTP_TO,
    } = process.env;

    if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASSWORD) {
      console.error("Missing SMTP environment variables.");
      return NextResponse.json(
        { error: "Email is not configured on the server." },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT),
      secure: Number(SMTP_PORT) === 465, // true for 465 (SSL), false for 587/25
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASSWORD,
      },
    });

    const label = FORM_LABELS[formType];
    const submitterEmail =
      typeof data.email === "string" ? data.email : undefined;

    await transporter.sendMail({
      from: `"LTBL Website" <${SMTP_USER}>`,
      to: SMTP_TO || SMTP_USER,
      replyTo: submitterEmail,
      subject: `New submission: ${label}`,
      text: `A new "${label}" form was submitted on the LTBL website.\n\n${buildEmailBody(
        data
      )}`,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Form submission failed:", err);
    return NextResponse.json(
      { error: "Something went wrong sending this submission." },
      { status: 500 }
    );
  }
}