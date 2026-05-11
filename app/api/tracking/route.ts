import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();

  console.log("Tracking event:", body);

  return NextResponse.json({
    success: true,
  });
}
