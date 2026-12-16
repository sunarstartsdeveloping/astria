import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { ConsultationProvider } from "@/components/consultation-context";
import { ConsultationModal } from "@/components/consultation-modal";
import { WhatsAppFloatingButton } from "@/components/whatsapp-floating-button";
import { JsonLd } from "@/components/json-ld";
import { ClarityAnalytics } from "@/components/analytics/clarity";
import { VisitorTracker } from "@/components/analytics/visitor-tracker";

const poppins = Poppins({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.astria.co.in"),
  title: {
    default: "Astria & Co. — Best Digital Marketing & Web Development Agency in Narnaul",
    template: "%s | Astria & Co.",
  },
  description:
    "Astria & Co. is a full-service digital marketing, Local SEO, Meta ads, and custom web development agency in Narnaul, Haryana, serving Mahendragarh, Rewari, Gurugram & Delhi NCR.",
  keywords: [
    "best digital marketing agency in Narnaul",
    "digital marketing agency Narnaul",
    "digital marketing company in Narnaul",
    "SEO agency in Narnaul",
    "Meta ads agency Narnaul",
    "social media marketing Narnaul",
    "website developer in Narnaul",
    "web development agency Haryana",
    "digital marketing agency Mahendragarh",
    "digital marketing agency Rewari",
    "Meta ads management Gurugram",
    "marketing automation Delhi NCR",
    "WhatsApp automation Narnaul",
    "lead generation agency Narnaul",
    "graphic design agency Narnaul",
    "sales funnels",
    "video editing",
    "Astria & Co.",
  ],
  authors: [{ name: "Astria & Co.", url: "https://www.astria.co.in" }],
  creator: "Astria & Co.",
  publisher: "Astria & Co.",
  alternates: {
    canonical: "https://www.astria.co.in",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.astria.co.in",
    siteName: "Astria & Co.",
    title: "Astria & Co. | Best Digital Marketing & Web Development Agency in Narnaul",
    description:
      "Full-service digital marketing agency in Narnaul, Haryana offering Local SEO, AEO/GEO, high-ROAS Meta ads, custom web development, WhatsApp automation, and design.",
    images: [
      {
        url: "/logo-mark-green.png",
        width: 512,
        height: 512,
        alt: "Astria & Co. — Best Digital Marketing Agency in Narnaul, Haryana",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Astria & Co. | Best Digital Marketing & Web Development Agency in Narnaul",
    description:
      "Top digital marketing, SEO, Meta ads, and web development agency in Narnaul, Haryana & Delhi NCR.",
    images: ["/logo-mark-green.png"],
  },
  other: {
    "geo.region": "IN-HR",
    "geo.placename": "Narnaul, Haryana",
    "geo.position": "28.0445;76.1084",
    ICBM: "28.0445, 76.1084",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`dark ${poppins.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col bg-[#080908] text-white">
        <JsonLd />
        <ClarityAnalytics />
        <VisitorTracker />
        <ConsultationProvider>
          {children}
          <ConsultationModal />
          <WhatsAppFloatingButton />
        </ConsultationProvider>
      </body>
    </html>
  );
}

