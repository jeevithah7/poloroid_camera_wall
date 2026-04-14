import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { message?: string; email?: string };
    const message = (body.message ?? "").toString().trim();
    const email = (body.email ?? "").toString().trim();

    if (message.length < 3) {
      return NextResponse.json({ ok: false, error: "Message too short" }, { status: 400 });
    }

    // Stub endpoint for v0.2 UI integration.
    // Next step: forward to Resend/EmailJS.
    console.log("[feedback]", { email, message, at: new Date().toISOString() });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }
}

