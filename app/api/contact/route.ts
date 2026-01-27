import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const { name, email, message } = (await request.json()) as {
      name?: string;
      email?: string;
      message?: string;
    };

    if (!email || !message) {
      return NextResponse.json(
        { error: "Email and message are required." },
        { status: 400 },
      );
    }

    const sender = String(email).trim();
    const displayName = String(name || "Someone").trim();

    const recipient = process.env.CONTACT_EMAIL;
    const fromAddress = process.env.RESEND_FROM;

    if (!recipient || !fromAddress) {
      return NextResponse.json(
        { error: "Email configuration is missing." },
        { status: 500 },
      );
    }

    await resend.emails.send({
      from: fromAddress,
      to: [recipient],
      replyTo: sender,
      subject: `New inquiry from ${displayName}`,
      text: `Name: ${displayName}\nEmail: ${sender}\n\n${message}`,
      html: `
        <div style="margin:0;padding:32px;background:#0b0d14;font-family:Arial,Helvetica,sans-serif;color:#e4e4e7;">
          <div style="max-width:560px;margin:0 auto;background:#0f111a;border:1px solid #27272a;border-radius:16px;padding:24px;">
            <p style="margin:0 0 8px;font-size:12px;letter-spacing:4px;text-transform:uppercase;color:#34d399;">New Message</p>
            <h1 style="margin:0 0 12px;font-size:20px;color:#f4f4f5;">${displayName} sent a note</h1>
            <p style="margin:0 0 16px;font-size:14px;color:#a1a1aa;">Reply to this message to reach them directly.</p>
            <div style="background:#111827;border:1px solid #1f2937;border-radius:12px;padding:16px;">
              <p style="margin:0 0 8px;font-size:13px;color:#e4e4e7;"><strong>Name:</strong> ${displayName}</p>
              <p style="margin:0 0 8px;font-size:13px;color:#e4e4e7;"><strong>Email:</strong> ${sender}</p>
              <p style="margin:0;font-size:13px;color:#e4e4e7;white-space:pre-line;">${message}</p>
            </div>
          </div>
        </div>
      `,
    });

    await resend.emails.send({
      from: fromAddress,
      to: [sender],
      subject: "Thanks for reaching out",
      text:
        "Thanks for reaching out to ZakLab. I received your message and will reply soon.",
      html: `
        <div style="margin:0;padding:32px;background:#0b0d14;font-family:Arial,Helvetica,sans-serif;color:#e4e4e7;">
          <div style="max-width:560px;margin:0 auto;background:#0f111a;border:1px solid #27272a;border-radius:16px;padding:24px;">
            <p style="margin:0 0 8px;font-size:12px;letter-spacing:4px;text-transform:uppercase;color:#60a5fa;">ZakLab</p>
            <h1 style="margin:0 0 12px;font-size:20px;color:#f4f4f5;">Thanks for the message</h1>
            <p style="margin:0 0 16px;font-size:14px;color:#a1a1aa;">
              Appreciate you reaching out. I received your note and will reply soon.
            </p>
            <div style="background:#111827;border:1px solid #1f2937;border-radius:12px;padding:16px;">
              <p style="margin:0;font-size:13px;color:#e4e4e7;">In the meantime, feel free to share timelines, goals, or links that help frame the project.</p>
            </div>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unexpected error occurred.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
