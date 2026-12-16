import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { WhyUs } from "@/components/sections/why-us";
import { Process } from "@/components/sections/process";
import { Portfolio } from "@/components/sections/portfolio";
import { Testimonials } from "@/components/sections/testimonials";
import { NarnaulAuthority } from "@/components/sections/narnaul-authority";
import { CtaBanner } from "@/components/sections/cta-banner";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: {
    absolute: "Astria & Co. — Best Digital Marketing & Web Development Agency in Narnaul",
  },
  description:
    "Looking for the best digital marketing agency in Narnaul? Astria & Co. delivers Local SEO, AEO/GEO AI search visibility, high-ROAS Meta ads, custom Next.js websites, and WhatsApp automation across Narnaul, Haryana & Delhi NCR.",
  alternates: {
    canonical: "https://www.astria.co.in",
  },
  openGraph: {
    title: "Astria & Co. — Best Digital Marketing & Web Development Agency in Narnaul",
    description:
      "Top digital marketing agency in Narnaul, Haryana offering Local SEO, Meta ads, custom web development, sales funnels, and WhatsApp automation.",
    url: "https://www.astria.co.in",
    type: "website",
  },
};

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-brand selection:text-white">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Services />
        <WhyUs />
        <Process />
        <Portfolio />
        <Testimonials />
        <NarnaulAuthority />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}
