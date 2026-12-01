// src/app/local/alberton-central/page.tsx
import { Metadata } from 'next';
import { Phone, MapPin, Zap, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Separator } from '@/components/ui/separator';
import ProductSpotlight from '@/components/content/ProductSpotlight';
import { LocalDemandLinks } from '@/components/content/LocalDemandLinks';
import FaqSection from '@/components/layout/FaqSection';
import { JsonLd } from '@/components/seo/JsonLd';
import AtomicAnswers from '@/components/seo/AtomicAnswers';
import {
  BASE_URL,
  BUSINESS_ADDRESS,
  BUSINESS_CONTACT,
  LOCAL_BUSINESS_ID,
  STORE_COORDINATES,
  STRUCTURED_AREA_SERVED,
} from '@/lib/seo-constants';

// --- SEO: Hyper-Local Metadata ---
export const metadata: Metadata = {
  title: 'Car Batteries for Alberton Central Drivers | Drive-In Fitment at 28 St Columb Rd',
  description: 'Car batteries for Alberton Central drivers. Drive in to 28 St Columb Rd, New Redruth for a free Midtronics test and same-day fitment. Mobile callout if stranded.',
  keywords: [
    'battery replacement Alberton Central',
    'mobile battery service Alberton City',
    'car battery Alberton CBD',
    'battery callout Voortrekker Road',
    'on-site battery fitment Alberton',
  ],
  openGraph: {
    title: 'Car Batteries for Alberton Central Drivers | Drive-In Fitment at 28 St Columb Rd',
    description: 'Drive-in car batteries for Alberton Central at 28 St Columb Rd. We come to you. Free fitment & alternator testing.',
    url: 'https://www.albertonbatterymart.co.za/local/alberton-central',
    type: 'website',
    locale: 'en_ZA',
    siteName: 'Alberton Battery Mart',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Car batteries for Alberton Central - Alberton Battery Mart',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Car Batteries for Alberton Central Drivers | Drive-In Fitment at 28 St Columb Rd',
    description: 'Drive-in car batteries for Alberton Central at 28 St Columb Rd. We come to you. Free fitment & alternator testing.',
    images: ['/images/og-image.jpg'],
  },
  alternates: {
    canonical: 'https://www.albertonbatterymart.co.za/local/alberton-central',
  },
};

// --- CONTACTS ---
const EMERGENCY_PHONE_DISPLAY = "010 109 6211";
const EMERGENCY_PHONE_LINK = "0101096211";

export default function AlbertonCentralPage() {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "AutoPartsStore", "AutoRepair"],
    "@id": LOCAL_BUSINESS_ID,
    name: "Alberton Battery Mart",
    description: "Mobile battery replacement service for Alberton Central, Alberton City, and Voortrekker Road area",
    address: {
      "@type": "PostalAddress",
      ...BUSINESS_ADDRESS,
    },
    telephone: BUSINESS_CONTACT.telephone,
    url: `${BASE_URL}/local/alberton-central`,
    geo: {
      "@type": "GeoCoordinates",
      latitude: STORE_COORDINATES.latitude,
      longitude: STORE_COORDINATES.longitude,
    },
    areaServed: [
      {
        "@type": "Place",
        name: "Alberton Central",
      },
      {
        "@type": "Place",
        name: "Alberton City",
      },
      ...STRUCTURED_AREA_SERVED,
    ],
    serviceType: "Drive-In Battery Testing & Fitment",
  };

  return (
    <div className="space-y-16">
      <JsonLd data={localBusinessSchema} id="alberton-central-schema" />
      
      {/* --- 1. HYPER-LOCAL HERO --- */}
      <section className="bg-card border-b border-border py-20">
        <div className="container text-center max-w-4xl space-y-6">
          <span className="text-battery font-bold text-lg uppercase">
            Drive-In Battery Shop for Alberton Central
          </span>
          <h1 className="text-5xl md:text-6xl font-extrabold text-foreground">
            Car Batteries for <span className="text-battery">Alberton Central</span> — Free Test & Same-Day Fitment Near You
          </h1>
          <p className="text-xl text-muted-foreground">
            Alberton Central drivers: pull into 28 St Columb Rd, New Redruth (one quiet turn off Voortrekker) for free testing and same-day fitment. Mobile callout if the car cannot move — typically around 60 minutes depending on traffic.
          </p>
          <Button asChild size="xl" variant="battery" className="shadow-lg" trackingId="local-alberton-central-call">
            <a href={`tel:${EMERGENCY_PHONE_LINK}`} className="flex items-center space-x-3 mx-auto">
              <Phone className="h-6 w-6" />
              <span>Call for Immediate Help in Alberton Central</span>
            </a>
          </Button>
        </div>
      </section>

      {/* --- 2. LOCAL PROOF & SERVICES --- */}
      <section className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Local Service Details */}
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-foreground">
              Your Specialist <span className="text-battery">On-Site</span> Service
            </h2>
            <p className="text-lg text-muted-foreground">
              Don't get stranded. We are your local Alberton specialists, based in New Redruth, ready to dispatch a full-service mobile unit to your location in Alberton Central.
            </p>
            <ul className="space-y-4 text-lg">
              <li className="flex items-start space-x-3">
                <Zap className="h-6 w-6 text-battery mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-foreground">Fast Mobile Dispatch</h3>
                  <p className="text-muted-foreground text-base">Our mobile unit is equipped to handle 99% of battery issues on-site.</p>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <ShieldCheck className="h-6 w-6 text-battery mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-foreground">Full Warranty & Testing</h3>
                  <p className="text-muted-foreground text-base">All batteries include a full manufacturer warranty, plus our free on-site alternator test to ensure your charging system is healthy.</p>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="h-6 w-6 text-battery mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-foreground">Visit Our Nearby Store</h3>
                  <p className="text-muted-foreground text-base">
                    Prefer to visit? Our main store is just down the road at <Link href="/contact" className="text-battery underline">28 St Columb Rd, New Redruth</Link>.
                  </p>
                </div>
              </li>
            </ul>
          </div>
          
          {/* Right: Local Image (Placeholder) */}
          <div className="w-full h-80 bg-secondary/20 rounded-lg flex items-center justify-center border-2 border-dashed border-border">
            <p className="text-muted-foreground">Placeholder: Image of Alberton City Mall or local landmark</p>
          </div>
        </div>
      </section>

      <Separator />

      {/* --- 2.5. ATOMIC ANSWERS FOR AI OVERVIEWS --- */}
      <section className="container">
        <AtomicAnswers
          answers={[
            {
              question: "How fast is mobile battery service in Alberton Central?",
              answer: "Our mobile unit typically reaches Alberton Central locations (Alberton City Mall, Voortrekker Road) within 60 minutes of your call. We carry Willard and Exide batteries in stock, so most swaps happen on-site.",
            },
            {
              question: "Do you test alternators during mobile callouts?",
              answer: "Yes. Every mobile battery replacement includes a free Midtronics digital alternator test. This prevents repeat failures and ensures your charging system is healthy before we leave.",
            },
            {
              question: "Can I visit your store instead of mobile service?",
              answer: "Absolutely. Our main store at 28 St Columb Rd, New Redruth is just minutes from Alberton Central. Walk-ins welcome Mon–Fri 08:00–17:00, Sat 08:00–12:00.",
            },
          ]}
        />
      </section>

      <Separator />

      <section className="container space-y-5">
        <h2 className="text-2xl font-bold text-foreground">Related service pages</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <Link
            href="/services/mobile-battery-replacement/alberton-central"
            className="rounded-lg border border-border bg-card p-4 hover:border-battery transition-colors"
          >
            <p className="font-semibold text-foreground">Mobile battery replacement in Alberton Central</p>
          </Link>
          <Link
            href="/services/free-battery-testing/alberton-central"
            className="rounded-lg border border-border bg-card p-4 hover:border-battery transition-colors"
          >
            <p className="font-semibold text-foreground">Free battery testing near Alberton Central</p>
          </Link>
          <Link
            href="/services/emergency-jump-start/alberton-central"
            className="rounded-lg border border-border bg-card p-4 hover:border-battery transition-colors"
          >
            <p className="font-semibold text-foreground">Emergency jump-start support in Alberton Central</p>
          </Link>
        </div>
      </section>

      <Separator />

      <LocalDemandLinks areaName="Alberton Central" areaSlug="alberton-central" />

      <Separator />

      {/* --- 3. RE-USED PRODUCT SPOTLIGHT --- */}
      <ProductSpotlight count={3} />

      {/* --- 4. RE-USED FAQ SECTION --- */}
      <FaqSection />

    </div>
  );
}