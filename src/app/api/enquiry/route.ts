import { NextResponse } from "next/server";
import { Resend } from "resend";
import { SITE_CONFIG } from "@/data/site-content";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const phone = typeof body?.phone === "string" ? body.phone.trim() : "";
    const destination =
      typeof body?.destination === "string" ? body.destination.trim() : "";
    const category =
      typeof body?.category === "string" ? body.category.trim() : "";
    const message = typeof body?.message === "string" ? body.message.trim() : "";
    const privacyAccepted = Boolean(body?.privacyAccepted);

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!privacyAccepted) {
      return NextResponse.json(
        { error: "Privacy Policy consent is required." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "Email dispatch is not configured yet (missing RESEND_API_KEY). Please contact us directly at (+91) 7995707796 or via WhatsApp.",
        },
        { status: 503 }
      );
    }

    const resend = new Resend(apiKey);
    const toEmail =
      process.env.CONTACT_RECIPIENT_EMAIL || SITE_CONFIG.contact.email;
    const fromEmail =
      process.env.RESEND_FROM_EMAIL ||
      "VDP Global Logistics <onboarding@resend.dev>";

    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `New Dispatch Enquiry: ${category || "Shipment"} — ${name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone / WhatsApp: ${phone || "Not provided"}`,
        `Destination: ${destination || "Not specified"}`,
        `Category: ${category || "Not specified"}`,
        "",
        "Message:",
        message,
      ].join("\n"),
    });

    if (error) {
      return NextResponse.json(
        {
          error:
            "Failed to deliver enquiry email. Please call (+91) 7995707796 or use WhatsApp.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      message:
        "Thank you. Your dispatch enquiry has been sent to our Hyderabad team.",
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
