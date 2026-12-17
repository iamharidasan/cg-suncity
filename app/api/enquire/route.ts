import { NextResponse } from "next/server";
import { enquiryError, validateEnquiry } from "../../enquiry";

export async function POST(request: Request) {
  const input = await request.json().catch(() => null);
  const enquiry = validateEnquiry(input);

  if (!enquiry) {
    return NextResponse.json({ error: enquiryError }, { status: 400 });
  }

  const endpoint = process.env.CRM_ENDPOINT?.trim();
  const project = process.env.CRM_PROJECT_ID?.trim();

  if (!endpoint || !project) {
    return NextResponse.json(
      { error: "The enquiry form is temporarily unavailable. Please try again later." },
      { status: 503 },
    );
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...enquiry,
        project,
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
