import { NextResponse } from "next/server";
import { contactFormSchema, quoteFormSchema } from "@/lib/schemas";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON request body." },
      { status: 400 },
    );
  }

  const record = body as { formType?: string; company_website?: string };

  // Honeypot spam filter — silently accept bot submissions.
  if (record?.company_website) {
    return NextResponse.json({
      ok: true,
      message: "Thanks — your message is in. We'll be in touch within one business day.",
    });
  }

  const isQuote = record?.formType === "quote";
  const parsed = isQuote
    ? quoteFormSchema.safeParse(body)
    : contactFormSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please check your form details and try again.",
        issues: parsed.error.issues.map((i) => ({
          field: i.path.join("."),
          message: i.message,
        })),
      },
      { status: 400 },
    );
  }

  const webhookUrl = process.env.CONTACT_FORM_WEBHOOK_URL?.trim();

  if (webhookUrl) {
    try {
      const upstream = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: isQuote ? "quote" : "contact",
          submittedAt: new Date().toISOString(),
          data: parsed.data,
        }),
      });

      if (!upstream.ok) {
        return NextResponse.json(
          {
            ok: false,
            message:
              "We could not deliver your submission right now. Please email hello@vertexa.agency directly.",
          },
          { status: 502 },
        );
      }
    } catch {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Delivery service is temporarily unreachable. Please email hello@vertexa.agency directly.",
        },
        { status: 502 },
      );
    }
  }

  return NextResponse.json({
    ok: true,
    configured: Boolean(webhookUrl),
    message: isQuote
      ? "Thanks — your quote request is in. We'll reply with a scoped recommendation within one business day."
      : "Thanks — your message is in. We'll be in touch within one business day.",
  });
}
