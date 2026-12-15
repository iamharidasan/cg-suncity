import { NextResponse } from "next/server";
import { enquiryError, validateEnquiry } from "../../enquiry";

export async function POST(request: Request) {
  const input = await request.json().catch(() => null);
  const enquiry = validateEnquiry(input);

  if (!enquiry) {
    return NextResponse.json({ error: enquiryError }, { status: 400 });
  }

  const endpoint = process.env.CRM_ENDPOINT;
  if (!endpoint) return NextResponse.json({ demo: true });

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...enquiry,
        project: "Hiranandani Maitri Park",
        timestamp: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(8000),
    });

    if (response.ok) return NextResponse.json({ demo: false });
  } catch {
    // Keep the form open when the configured CRM is temporarily unavailable.
  }

  return NextResponse.json({ error: "We couldn’t send your enquiry. Please try again." }, { status: 502 });
}
