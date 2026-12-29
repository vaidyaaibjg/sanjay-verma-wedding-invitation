import type { Metadata, Viewport } from "next";
import {
  Alex_Brush,
  Cormorant_Garamond,
  Lora,
  Montserrat,
  Herr_Von_Muellerhoff,
} from "next/font/google";
import "./globals.css";

const scriptFont = Herr_Von_Muellerhoff({
  variable: "--font-script",
  subsets: ["latin"],
  weight: "400",
});

const brush = Alex_Brush({
  variable: "--font-brush",
  subsets: ["latin"],
  weight: "400",
});

const editorial = Cormorant_Garamond({
  variable: "--font-editorial",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const body = Lora({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const ui = Montserrat({
  variable: "--font-ui",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://sanjay-verma-wedding-invitation.vercel.app");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Sanjay & Krisha · 29 January 2027 · Pune",
  description:
    "With immense joy and love, Mr. Anil Verma & Mrs. Mona Verma cordially invite you to celebrate the Wedding of Sanjay & Krisha · 29th January 2027 · Hyatt Ista, Pune.",
  openGraph: {
    type: "website",
    url: "/",
    title: "Sanjay & Krisha · The Wedding",
    description:
      "29th January 2027 · Hyatt Ista, Pune · Kalyani Nagar, Pune, Maharashtra",
    images: [
      {
        url: "/og-invite.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Sanjay & Krisha · The Wedding",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sanjay & Krisha · The Wedding",
    description:
      "29th January 2027 · Hyatt Ista, Pune",
    images: ["/og-invite.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#aeb28f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const fontClasses = [
    scriptFont.variable,
    brush.variable,
    editorial.variable,
    body.variable,
    ui.variable,
  ].join(" ");

  return (
    <html lang="en" className={fontClasses} suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
