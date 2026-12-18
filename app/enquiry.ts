export const enquiryError =
  "Please share your name, a valid mobile number with at least 10 digits, and accept the consent.";

export const trackingKeys = ["utm_campaign", "utm_content", "utm_medium", "utm_source", "utm_term", "gclid"] as const;

type EnquiryInput = {
  name?: unknown;
  phone?: unknown;
  email?: unknown;
  consent?: unknown;
  source?: unknown;
  interest?: unknown;
  apartment?: unknown;
  tracking?: unknown;
};

export type Interest = "general" | "brochure" | "pricing";
export const consentLabel =
  "I agree and authorize team to contact me. This will override the registry with DNC / NDNC";

function normalizeMobile(value: unknown) {
  if (typeof value !== "string") return null;
  const number = value.replace(/[\s().-]/g, "");
  if (/^0?[1-9]\d{9}$/.test(number)) return `+91${number.slice(-10)}`;
  const international = number.replace(/^(?:00|\+)/, "");
  if (!/^[1-9]\d{9,14}$/.test(international)) return null;
  if (international.startsWith("91") && international.length !== 12) return null;
  return `+${international}`;
}

export function validateEnquiry(input: unknown) {
  if (!input || typeof input !== "object") return null;

  const { name, phone, email, consent, source, interest, apartment, tracking } = input as EnquiryInput;
  const fullName = typeof name === "string" ? name.trim() : "";
  const mobile = normalizeMobile(phone);
  const emailAddress = typeof email === "string" ? email.trim() : "";

  if (
    !fullName || fullName.length > 120 || !mobile ||
    consent !== true ||
    (emailAddress && (emailAddress.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailAddress)))
  ) {
    return null;
  }

  const attribution: Partial<Record<(typeof trackingKeys)[number], string>> = {};
  if (tracking && typeof tracking === "object") {
    for (const key of trackingKeys) {
      const value = (tracking as Record<string, unknown>)[key];
      if (typeof value === "string" && value.trim()) attribution[key] = value.trim().slice(0, 255);
    }
  }

  return {
    name: fullName,
    phone: mobile,
    email: emailAddress,
    consent: true,
    source: source === "popup" ? "popup" : "cinematic-landing",
    interest: interest === "brochure" || interest === "pricing" ? interest : "general",
    apartment: interest === "pricing" && typeof apartment === "string" && /^[234] ?BHK$/.test(apartment)
      ? apartment.replace(" ", "") : undefined,
    tracking: attribution,
  };
}
