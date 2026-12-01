import { Metadata } from "next";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { EMAIL_PUBLIC, STORE_ADDRESS_LINE } from "@/lib/seo-constants";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Use | Alberton Battery Mart",
  description:
    "Website terms for Alberton Battery Mart: product information, quotes, warranties, and store services at 28 St Columb Rd, New Redruth.",
  path: "/terms",
  robots: { index: true, follow: true },
});

export default function TermsPage() {
  return (
    <main className="container max-w-3xl py-16 space-y-8">
      <h1 className="text-4xl font-extrabold text-foreground">Terms of Use</h1>
      <p className="text-muted-foreground">
        Last updated: 1 December 2026. By using albertonbatterymart.co.za you agree to these
        terms.
      </p>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-foreground">Who we are</h2>
        <p className="text-muted-foreground leading-relaxed">
          Alberton Battery Mart is an independent battery retailer and fitment counter at{" "}
          {STORE_ADDRESS_LINE}. Contact {EMAIL_PUBLIC} or 010 109 6211.
        </p>
        {/* TODO(owner): confirm registered legal entity name and registration number. */}
        <p className="text-sm text-muted-foreground border border-border rounded-lg p-4 bg-card">
          TODO for business owner: confirm the registered legal entity that operates this
          trading name, plus registration number, for final legal wording.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-foreground">Website information</h2>
        <p className="text-muted-foreground leading-relaxed">
          Product listings, fitted prices, stock signals, and response-time ranges are
          provided in good faith and may change without notice. Final pricing, availability,
          and fitment advice are confirmed at the counter or on the phone before purchase.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-foreground">Services</h2>
        <p className="text-muted-foreground leading-relaxed">
          Drive-in Midtronics testing and battery fitment are free with a battery purchase
          at the New Redruth store. Mobile callouts include a standard travel fee confirmed
          upfront before dispatch; testing and fitment remain free with your battery
          purchase. Warranties follow the manufacturer terms stated on your invoice.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-foreground">Acceptable use</h2>
        <p className="text-muted-foreground leading-relaxed">
          Do not misuse the site, attempt unauthorized access, scrape in a way that degrades
          service, or submit abusive or fraudulent enquiries.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-foreground">Limitation</h2>
        <p className="text-muted-foreground leading-relaxed">
          To the extent permitted by South African law, we are not liable for indirect or
          consequential loss arising from website use. Nothing here limits rights you have
          under the Consumer Protection Act or other mandatory law.
        </p>
      </section>

      <p className="text-sm text-muted-foreground">
        Related:{" "}
        <Link href="/privacy" className="text-battery underline">
          Privacy
        </Link>{" "}
        ·{" "}
        <Link href="/popia" className="text-battery underline">
          POPIA
        </Link>{" "}
        ·{" "}
        <Link href="/contact" className="text-battery underline">
          Contact
        </Link>
      </p>
    </main>
  );
}
