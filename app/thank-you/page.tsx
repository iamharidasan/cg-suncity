import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Thank You · Hiranandani Maitri Park, Chembur",
  robots: { index: false, follow: false },
};

export default async function ThankYou({ searchParams }: { searchParams: Promise<{ demo?: string }> }) {
  const params = await searchParams;
  const demo = !process.env.CRM_ENDPOINT || params.demo === "1";

  return (
    <div className="flex min-h-svh flex-col bg-white text-center text-[#3d3a35]">
      <main className="flex flex-1 flex-col items-center justify-center px-6 pt-[clamp(48px,8vh,90px)] pb-[clamp(36px,6vh,64px)]">
        <img
          className="mb-[clamp(30px,5vh,52px)] w-[clamp(150px,20vw,190px)]"
          src="/media/hoh-logo.png"
          alt="House of Hiranandani"
          width="812"
          height="425"
        />
        <div className="thanks-check" aria-hidden="true">
          ✓
        </div>
        <p className="mb-[clamp(14px,2.4vh,22px)] text-xs font-semibold tracking-[.42em] text-[#6b675f] uppercase">Thank You</p>
        <h1 className="max-w-[18ch] text-[clamp(34px,5.4vw,58px)] leading-[1.14] font-light">
          Your enquiry {demo ? "form is" : "has been"} <span className="text-[#c9a24a]">{demo ? "complete" : "received"}</span>
        </h1>
        <p className="mt-[clamp(16px,2.6vh,24px)] max-w-[46ch] text-[clamp(15px,1.3vw,18px)] leading-[1.65] font-light text-[#6b675f]">
          {demo
            ? "This is a demo. Your details were not sent to the sales team."
            : "Thank you for your interest in Hiranandani Maitri Park, Chembur. Our relationship manager will connect with you shortly."}
        </p>
        <Link className="button button-outline mt-[clamp(28px,4.5vh,44px)]" href="/maitriparklanding/">
          Back to Home
        </Link>
      </main>
      <footer className="border-t border-[#e7e2d6] px-6 py-[clamp(20px,3vh,28px)] text-[12.5px] leading-[1.9] font-light text-[#6b675f]">
        <p>
          Hiranandani Maitri Park, Chembur · MahaRERA No. PR1180002600200
          <br />© 2026 House of Hiranandani. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
