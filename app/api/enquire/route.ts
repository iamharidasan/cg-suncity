import { NextResponse } from "next/server";
import { enquiryError, validateEnquiry } from "../../enquiry";
import { leadAccepted, leadPayload, salesforceConfig } from "./salesforce";

export async function POST(request: Request) {
  const input = await request.json().catch(() => null);
  const enquiry = validateEnquiry(input);

  if (!enquiry) {
    return NextResponse.json({ error: enquiryError }, { status: 400 });
  }

  const config = salesforceConfig();
  if (!config) {
    return NextResponse.json(
      { error: "The enquiry form is temporarily unavailable. Please try again later." },
      { status: 503 },
    );
  }

  try {
    const response = await fetch(config.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      redirect: "error",
      body: JSON.stringify(leadPayload(enquiry, config)),
      signal: AbortSignal.timeout(8000),
    });

    if (await leadAccepted(response)) return NextResponse.json({ success: true });
  } catch {
    // Keep the form open when the configured CRM is temporarily unavailable.
  }

  return NextResponse.json({ error: "We couldn’t send your enquiry. Please try again." }, { status: 502 });
}
