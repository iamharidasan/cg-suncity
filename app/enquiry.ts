export const enquiryError =
  "Please share your name, a valid mobile number with at least 10 digits, and accept the consent.";

type EnquiryInput = {
  name?: unknown;
  phone?: unknown;
  email?: unknown;
  consent?: unknown;
  source?: unknown;
  interest?: unknown;
};

export type Interest = "general" | "brochure" | "pricing";
export const consentLabel =
  "I agree and authorize team to contact me. This will override the registry with DNC / NDNC";

export function validateEnquiry(input: unknown) {
  if (!input || typeof input !== "object") return null;

  const { name, phone, email, consent, source, interest } = input as EnquiryInput;
  const fullName = typeof name === "string" ? name.trim() : "";
  const mobile = typeof phone === "string" ? phone.replace(/\D/g, "") : "";
  const emailAddress = typeof email === "string" ? email.trim() : "";

  if (
    !fullName || fullName.length > 120 || mobile.length < 10 || mobile.length > 15 ||
    consent !== true ||
    (emailAddress && (emailAddress.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailAddress)))
  ) {
    return null;
  }

  return {
    name: fullName,
    phone: mobile,
    email: emailAddress,
    consent: true,
    source: source === "popup" ? "popup" : "cinematic-landing",
    interest: interest === "brochure" || interest === "pricing" ? interest : "general",
  };
}
