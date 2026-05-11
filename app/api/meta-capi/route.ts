import { NextResponse } from "next/server";

const GRAPH_API_VERSION = "v21.0";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const pixelId = process.env.META_PIXEL_ID || process.env.META_DATASET_ID;
    const accessToken = process.env.META_CAPI_ACCESS_TOKEN;

    if (!pixelId || !accessToken) {
      return NextResponse.json({
        success: true,
        skipped: true,
        message: "Meta CAPI env vars are not configured.",
      });
    }

    const payload = {
      data: [
        {
          event_name: body.eventName || "Lead",
          event_time: Math.floor(Date.now() / 1000),
          event_id: body.eventId,
          action_source: "website",
          event_source_url: body.sourceUrl,
          user_data: body.userData || {},
          custom_data: body.customData || {},
        },
      ],
    };

    const response = await fetch(
      `https://graph.facebook.com/${GRAPH_API_VERSION}/${pixelId}/events?access_token=${accessToken}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      }
    );

    const result = await response.json();

    return NextResponse.json({
      success: response.ok,
      result,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
