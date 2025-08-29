import type { Metadata } from "next";

export const defaultSEO: Metadata = {
  title: {
    default: "ShuraaTax – UAE Tax & Accounting Experts",
    template: "%s | ShuraaTax",
  },
  description:
    "ShuraaTax provides VAT, Corporate Tax, Accounting, and Bookkeeping services in UAE with expert assistance.",
  openGraph: {
    title: "ShuraaTax – Tax & Accounting Experts in UAE",
    description:
      "Trusted tax and accounting services in UAE. VAT, corporate tax, bookkeeping, and more.",
    url: "https://your-vercel-deployment.vercel.app",
    siteName: "ShuraaTax",
    images: [
      {
        url: "/assets/shuraa_tax_logo_wg.webp",
        width: 1200,
        height: 630,
        alt: "ShuraaTax Logo",
      },
    ],
    type: "website",
  },
};
