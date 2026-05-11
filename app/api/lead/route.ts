import { NextResponse } from "next/server";
import { createEventId } from "../../../lib/analytics/event-id";
import { createWhatsAppOrderUrl } from "../../../lib/whatsapp";
import { saveLead } from "../../../lib/server/lead-service";
import { validateLeadPayload } from "../../../lib/server/validation";
import type { LeadPayload } from "../../../types/lead";

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as LeadPayload;

    const validationError = validateLeadPayload(payload);

    if (validationError) {
      return NextResponse.json(
        {
          success: false,
          message: validationError,
        },
        { status: 400 }
      );
    }

    const eventId = createEventId("lead");

    await saveLead(payload);

    const sourceUrl = request.headers.get("referer") || "";

    await fetch(new URL("/api/meta-capi", request.url), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        eventName: "Lead",
        eventId,
        sourceUrl,
        userData: {
          ph: payload.phone,
          fn: payload.fullName,
        },
        customData: {
          content_name: "Terahertz Blower",
          package: payload.packageId,
          state: payload.state,
          payment_option: payload.paymentOption,
          source_page: payload.sourcePage || "unknown",
        },
      }),
    });

    return NextResponse.json({
      success: true,
      eventId,
      redirectUrl: createWhatsAppOrderUrl(payload),
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error ? error.message : "Unable to submit lead.",
      },
      { status: 500 }
    );
  }
}