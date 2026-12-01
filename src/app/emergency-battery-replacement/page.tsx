// src/app/emergency-battery-replacement/page.tsx
import { Metadata } from "next";
import Link from "next/link";
import { YMMSearchWidget } from "@/components/content/YMMSearchWidget";
import { Button } from "@/components/ui/button";
import { Phone, MessageSquare, Zap, MapPin, Clock, AlertCircle } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  BASE_URL,
  buildWhatsAppUrl,
  CALLOUT_FEE_POLICY_SHORT,
  MOBILE_RESPONSE_SLA,
  PHONE_DISPLAY,
  PHONE_TEL,
} from "@/lib/seo-constants";

export const metadata: Metadata = {
  title: "Emergency Battery Replacement Alberton | Drive-In First",
  description:
    "Dead battery in Alberton? If the car can move, drive to 28 St Columb Rd for free testing and same-day fitment. Mobile callout typically 45–60 minutes when you cannot reach the shop.",
  keywords: [
    "emergency battery replacement",
    "dead battery help",
    "battery replacement near me",
    "mobile battery service",
    "emergency battery callout",
    "dead battery Alberton",
  ],
  openGraph: {
    title: "Emergency Battery Replacement Alberton | Drive-In First",
    description:
      "Dead battery? Drive in to 28 St Columb Rd if you can. Mobile callout typically 45–60 minutes across Alberton when the car cannot move.",
    url: `${BASE_URL}/emergency-battery-replacement`,
    type: "website",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Emergency Battery Replacement - Alberton Battery Mart",
      },
    ],
    locale: "en_ZA",
    siteName: "Alberton Battery Mart",
  },
  twitter: {
    card: "summary_large_image",
    title: "Emergency Battery Replacement Alberton | Drive-In First",
    description:
      "Dead battery? Drive in to 28 St Columb Rd if you can. Mobile callout typically 45–60 minutes when stranded. Call 010 109 6211.",
    images: ["/images/og-image.jpg"],
  },
  alternates: {
    canonical: `${BASE_URL}/emergency-battery-replacement`,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function EmergencyBatteryReplacementPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Emergency Battery Replacement",
    provider: {
      "@type": "LocalBusiness",
      name: "Alberton Battery Mart",
      telephone: "+27101096211",
      address: {
        "@type": "PostalAddress",
        streetAddress: "28 St Columb Rd",
        addressLocality: "New Redruth",
        addressRegion: "Alberton",
        postalCode: "1450",
        addressCountry: "ZA",
      },
    },
    areaServed: ["Alberton", "New Redruth", "Meyersdal"],
    description:
      "Emergency battery help in Alberton. Drive-in to 28 St Columb Rd for free Midtronics testing and same-day fitment when the car can move. Mobile callout typically 45–60 minutes depending on suburb and traffic when stranded.",
    offers: {
      "@type": "Offer",
      description:
        "Free Midtronics testing and free fitment on drive-in jobs; mobile callouts include a standard travel fee confirmed before dispatch",
    },
  };

  return (
    <>
      <JsonLd data={serviceSchema} id="emergency-service-schema" />

      <main className="min-h-screen bg-gradient-to-b from-background via-background to-background/95">
        <section className="relative w-full min-h-[calc(100vh-2rem)] flex items-center justify-center pt-8 pb-16 px-4">
          <div className="container max-w-4xl mx-auto space-y-8 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-600/20 border border-red-500/50 text-red-400">
              <AlertCircle className="h-5 w-5" />
              <span className="text-sm font-semibold">DEAD BATTERY HELP — ALBERTON</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-foreground leading-[1.1]">
              Dead Battery in Alberton?
              <br />
              <span className="text-battery">Drive In If You Can</span>
            </h1>

            <p className="text-xl sm:text-2xl text-muted-foreground max-w-2xl mx-auto">
              Fastest fix: pull into{" "}
              <Link href="/visit" className="text-battery underline underline-offset-2">
                28 St Columb Rd, New Redruth
              </Link>{" "}
              for a free Midtronics test and same-day fitment. If the car cannot move, we can
              dispatch a mobile callout — {MOBILE_RESPONSE_SLA}.
            </p>

            <div className="pt-6 space-y-4">
              <Button
                asChild
                size="lg"
                className="w-full sm:w-auto min-w-[300px] h-16 bg-red-600 hover:bg-red-700 text-white font-black text-xl shadow-[0_8px_30px_rgba(239,68,68,0.5)] hover:shadow-[0_12px_40px_rgba(239,68,68,0.6)] transition-all"
              >
                <a href={`tel:${PHONE_TEL}`} className="flex items-center justify-center gap-3">
                  <Phone className="h-7 w-7" />
                  <span>CALL NOW: {PHONE_DISPLAY}</span>
                </a>
              </Button>

              <p className="text-sm text-muted-foreground">
                Available now • Mon-Fri 08:00-17:00 • Sat 08:00-12:00
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 max-w-3xl mx-auto">
              <div className="flex flex-col items-center gap-2 p-4 rounded-lg bg-white/5 border border-white/10">
                <Zap className="h-6 w-6 text-battery" />
                <p className="text-sm font-bold text-white">Free Testing</p>
                <p className="text-xs text-white/60">Battery & Alternator</p>
              </div>
              <div className="flex flex-col items-center gap-2 p-4 rounded-lg bg-white/5 border border-white/10">
                <MapPin className="h-6 w-6 text-battery" />
                <p className="text-sm font-bold text-white">Drive-In First</p>
                <p className="text-xs text-white/60">Park at St Columb</p>
              </div>
              <div className="flex flex-col items-center gap-2 p-4 rounded-lg bg-white/5 border border-white/10">
                <Clock className="h-6 w-6 text-battery" />
                <p className="text-sm font-bold text-white">45–60 Min Callout</p>
                <p className="text-xs text-white/60">When you cannot drive in</p>
              </div>
            </div>

            <p className="text-sm text-muted-foreground max-w-2xl mx-auto pt-2">
              {CALLOUT_FEE_POLICY_SHORT}
            </p>
          </div>
        </section>

        <section className="container max-w-4xl mx-auto px-4 py-12 space-y-6">
          <div className="text-center space-y-3">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground">
              Find Your Battery <span className="text-battery">Instantly</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Enter your vehicle details to see compatible batteries with guaranteed fitment
            </p>
          </div>

          <div className="bg-card/40 border border-border rounded-2xl p-6 sm:p-8">
            <YMMSearchWidget variant="hero" />
          </div>
        </section>

        <section className="container max-w-4xl mx-auto px-4 py-12 space-y-6">
          <div className="bg-gradient-to-br from-red-600/20 to-red-700/20 border-2 border-red-500/50 rounded-2xl p-8 space-y-6 text-center">
            <h2 className="text-3xl sm:text-4xl font-black text-white">Need Help Right Now?</h2>
            <p className="text-lg text-white/80">
              Call or WhatsApp with your suburb and vehicle. We will tell you whether drive-in or
              mobile callout is the faster honest option.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="h-14 bg-red-600 hover:bg-red-700 text-white font-black text-lg shadow-lg"
              >
                <a href={`tel:${PHONE_TEL}`} className="flex items-center justify-center gap-2">
                  <Phone className="h-6 w-6" />
                  <span>Call {PHONE_DISPLAY}</span>
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="secondary"
                className="h-14 bg-green-600 hover:bg-green-700 text-white font-black text-lg"
              >
                <a
                  href={buildWhatsAppUrl("Emergency battery replacement needed")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2"
                >
                  <MessageSquare className="h-6 w-6" />
                  <span>WhatsApp Us</span>
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-14 font-black text-lg">
                <Link href="/visit">Directions to shop</Link>
              </Button>
            </div>
            <p className="text-sm text-white/60">
              Service Areas: Alberton • New Redruth • Meyersdal
            </p>
          </div>
        </section>

        <footer className="container max-w-4xl mx-auto px-4 py-8 text-center border-t border-border">
          <p className="text-sm text-muted-foreground">
            Alberton Battery Mart • 28 St Columb Rd, New Redruth, Alberton, 1450
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            <Link href="/" className="hover:text-battery">
              Return to Home
            </Link>{" "}
            •
            <Link href="/services" className="hover:text-battery ml-2">
              View All Services
            </Link>
          </p>
        </footer>
      </main>
    </>
  );
}
