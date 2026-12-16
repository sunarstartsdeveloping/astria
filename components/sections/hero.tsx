"use client";

import { ShaderHeader } from "@/components/ui/shader-header";

export function Hero() {
  return (
    <section id="hero" className="relative w-full bg-background overflow-hidden">
      <ShaderHeader
        badgeText="Narnaul, Haryana • Diverting World Digitally"
        srTitle="Astria & Co. — Best Digital Marketing, Local SEO, Meta Ads & Web Development Agency in Narnaul, Haryana"
        word1="Transformative"
        word2="Digital"
        word3="Experiences"
        description="Narnaul's full-service digital marketing and web development agency — scaling brands across Haryana & Delhi NCR with Local SEO, AI search visibility (AEO/GEO), high-ROAS Meta ads, custom web apps, and WhatsApp automation."
        primaryCtaText="Get Started"
        primaryCtaLink="#contact"
        secondaryCtaText="Explore Services"
        secondaryCtaLink="#services"
      />
    </section>
  );
}

export default Hero;
