import { Metadata } from "next";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { EMAIL_PUBLIC, STORE_ADDRESS_LINE } from "@/lib/seo-constants";

export const metadata: Metadata = buildPageMetadata({
  title: "POPIA Notice | Alberton Battery Mart",
  description:
    "POPIA notice for Alberton Battery Mart: purpose of processing, your rights, and how to contact us about personal information.",
  path: "/popia",
  robots: { index: true, follow: true },
});

export default function PopiaPage() {
  return (
    <main className="container max-w-3xl py-16 space-y-8">
      <h1 className="text-4xl font-extrabold text-foreground">POPIA Notice</h1>
      <p className="text-muted-foreground">
        This notice summarises how Alberton Battery Mart processes personal information
        under the Protection of Personal Information Act 4 of 2013 (POPIA).
      </p>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-foreground">Responsible party</h2>
        <p className="text-muted-foreground leading-relaxed">
          Trading as Alberton Battery Mart, {STORE_ADDRESS_LINE}. Email {EMAIL_PUBLIC}. Phone
          010 109 6211.
        </p>
        {/* TODO(owner): appoint and publish Information Officer + deputy if required. */}
        <p className="text-sm text-muted-foreground border border-border rounded-lg p-4 bg-card">
          TODO for business owner: name the Information Officer (and deputy, if any), and
          confirm the registered company details that should appear on this notice.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-foreground">Purpose of processing</h2>
        <ul className="list-disc pl-6 text-muted-foreground space-y-2">
          <li>Responding to website, phone, and WhatsApp enquiries</li>
          <li>Quoting, selling, fitting, and warranting batteries</li>
          <li>Scheduling mobile callouts when a vehicle cannot reach the store</li>
          <li>Security, fraud prevention, and basic website analytics</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-foreground">Your rights</h2>
        <p className="text-muted-foreground leading-relaxed">
          Subject to POPIA, you may request access to your personal information, ask for
          correction or deletion, object to certain processing, and lodge a complaint with
          the Information Regulator. Start with an email to {EMAIL_PUBLIC}.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-foreground">Security</h2>
        <p className="text-muted-foreground leading-relaxed">
          We take reasonable technical and organisational steps to protect personal
          information. No online transmission is completely secure; please avoid sending
          unnecessary sensitive data via public forms.
        </p>
      </section>

      <p className="text-sm text-muted-foreground">
        Full detail:{" "}
        <Link href="/privacy" className="text-battery underline">
          Privacy Policy
        </Link>{" "}
        ·{" "}
        <Link href="/terms" className="text-battery underline">
          Terms
        </Link>
      </p>
    </main>
  );
}
