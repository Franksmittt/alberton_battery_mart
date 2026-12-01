import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Not Found",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

/** Former internal map playground — kept as a hard 404 with noindex. */
export default function TestMapHiddenPage() {
  notFound();
}
