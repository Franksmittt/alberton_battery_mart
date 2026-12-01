import { Metadata } from "next";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { EMAIL_PUBLIC, STORE_ADDRESS_LINE } from "@/lib/seo-constants";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy | Alberton Battery Mart",
  description:
    "How Alberton Battery Mart collects and uses personal information from website forms, calls, and WhatsApp enquiries under POPIA.",
  path: "/privacy",
  robots: { index: true, follow: true },
});

export default function PrivacyPage() {
  return (
    <main className="container max-w-3xl py-16 space-y-8">
      <h1 className="text-4xl font-extrabold text-foreground">Privacy Policy</h1>
      <p className="text-muted-foreground">
        Last updated: 1 December 2026. This policy explains how Alberton Battery Mart
        (“we”, “us”) handles personal information collected through{" "}
        <Link href="/" className="text-battery underline">
          albertonbatterymart.co.za
        </Link>
        , phone, and WhatsApp.
      </p>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-foreground">Who we are</h2>
        <p className="text-muted-foreground leading-relaxed">
          Alberton Battery Mart operates a battery retail and fitment counter at{" "}
          {STORE_ADDRESS_LINE}. Contact: {EMAIL_PUBLIC} or 010 109 6211.
        </p>
        {/* TODO(owner): confirm registered legal entity name, company registration number, and Information Officer details for POPIA. */}
        <p className="text-sm text-muted-foreground border border-border rounded-lg p-4 bg-card">
          TODO for business owner: replace this placeholder with the registered legal
          entity name, registration number, and appointed Information Officer (name +
          contact) once confirmed.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-foreground">Information we collect</h2>
        <ul className="list-disc pl-6 text-muted-foreground space-y-2">
          <li>Name, phone number, email, and message content from contact/quote forms</li>
          <li>Call and WhatsApp enquiry details you choose to share</li>
          <li>Vehicle / battery details needed to quote or fit a product</li>
          <li>Basic technical logs (IP, device/browser) for security and analytics</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-foreground">How we use information</h2>
        <p className="text-muted-foreground leading-relaxed">
          We use personal information to respond to enquiries, quote and supply batteries,
          arrange fitment or mobile callouts, process warranties, improve the website, and
          meet legal obligations. We do not sell personal information.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-foreground">Sharing</h2>
        <p className="text-muted-foreground leading-relaxed">
          We may share information with service providers who host forms, email, analytics,
          or payment tooling strictly to operate the business, and with authorities when
          required by law.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-foreground">Your rights (POPIA)</h2>
        <p className="text-muted-foreground leading-relaxed">
          You may request access to, correction of, or deletion of your personal information
          where applicable. See our{" "}
          <Link href="/popia" className="text-battery underline">
            POPIA notice
          </Link>
          . Email {EMAIL_PUBLIC} to exercise these rights.
        </p>
      </section>

      <p className="text-sm text-muted-foreground">
        Related:{" "}
        <Link href="/terms" className="text-battery underline">
          Terms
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
