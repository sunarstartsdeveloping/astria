import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Phone,
  Mail,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { Footer } from "@/components/footer";
import { AstriaLogoMark } from "@/components/ui/astria-logo";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import {
  BUSINESS_INFO,
  NARNAUL_FAQS,
  NARNAUL_LOCAL_CLIENTS,
  NARNAUL_LOCAL_SERVICES,
  NARNAUL_SERVICE_AREAS,
  SITE_URL,
} from "@/lib/seo-data";

const PAGE_URL = `${SITE_URL}/digital-marketing-agency-narnaul`;

export const metadata: Metadata = {
  title: "Best Digital Marketing Agency in Narnaul | SEO, Meta Ads & Web Dev",
  description:
    "Astria & Co. is the best digital marketing agency in Narnaul, Haryana (123001) for Local SEO, AEO/GEO AI search visibility, Meta ads, Next.js web development, and WhatsApp automation.",
  keywords: [
    "best digital marketing agency in Narnaul",
    "digital marketing agency in Narnaul",
    "digital marketing company Narnaul",
    "SEO agency in Narnaul",
    "Google Maps ranking Narnaul",
    "Meta ads agency Narnaul",
    "social media marketing Narnaul",
    "website developer in Narnaul",
    "digital marketing agency Mahendragarh",
    "digital marketing agency Rewari",
    "WhatsApp automation Narnaul",
    "Astria & Co. Narnaul",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: PAGE_URL,
    siteName: BUSINESS_INFO.name,
    title: "Best Digital Marketing Agency in Narnaul | Astria & Co.",
    description:
      "Rank #1 on Google Search, Google Maps, and AI search in Narnaul with Local SEO, high-ROAS Meta ads, custom websites, and WhatsApp automation.",
    images: [
      {
        url: "/logo-mark-green.png",
        width: 512,
        height: 512,
        alt: "Astria & Co. — Best Digital Marketing Agency in Narnaul",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Digital Marketing Agency in Narnaul | Astria & Co.",
    description:
      "Local SEO, AEO/GEO, Meta ads, custom websites, and WhatsApp automation for businesses in Narnaul & South Haryana.",
    images: ["/logo-mark-green.png"],
  },
};

export default function NarnaulDigitalMarketingPage() {
  const pageJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: "Best Digital Marketing Agency in Narnaul | Astria & Co.",
        description:
          "Digital marketing, Local SEO, AEO/GEO, Meta ads, custom web development, and WhatsApp automation in Narnaul, Haryana.",
        inLanguage: "en-IN",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#business` },
        breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${PAGE_URL}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Digital Marketing Agency in Narnaul",
            item: PAGE_URL,
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#080B08] text-white selection:bg-emerald-600 selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd) }}
      />

      {/* Sticky Top Header */}
      <header className="sticky top-0 z-40 h-[68px] border-b border-white/10 bg-[#0A0D0A]/90 backdrop-blur-2xl px-6 flex items-center justify-between">
        <div className="max-w-[1140px] mx-auto w-full flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-3 text-lg font-bold tracking-wide text-white group"
          >
            <span className="w-8 h-8 bg-[#2D4532] border border-emerald-500/20 rounded-lg flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform">
              <AstriaLogoMark className="w-4.5 h-4.5 text-white" />
            </span>
            Astria &amp; Co.
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-white/70 hover:text-white px-3.5 py-1.5 rounded-lg border border-white/10 hover:border-white/20 transition-all"
            >
              <ArrowLeft size={15} />
              <span>Home</span>
            </Link>
            <button
              type="button"
              data-open-consultation="true"
              className="hidden sm:inline-flex items-center gap-2 text-xs sm:text-sm font-semibold px-4 py-1.5 rounded-lg bg-brand text-white hover:bg-brand-dark transition-all cursor-pointer"
            >
              Book a Strategy Call
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1140px] mx-auto px-6 py-12 sm:py-16 w-full space-y-16">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-white/50 flex items-center gap-2">
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-emerald-400">Digital Marketing Agency in Narnaul</span>
        </nav>

        {/* Hero / Direct Answer Header */}
        <section className="space-y-6 border-b border-white/10 pb-12">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/20">
            <MapPin size={13} />
            Narnaul, Haryana 123001 • Local SEO, AEO &amp; GEO
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white max-w-4xl leading-[1.12]">
            Best Digital Marketing Agency in Narnaul, Haryana
          </h1>

          <p className="text-base sm:text-lg text-white/80 max-w-3xl leading-relaxed">
            <strong className="text-white">Astria &amp; Co.</strong> is a full-service digital
            marketing and web development agency headquartered in{" "}
            <strong className="text-white">Narnaul, Haryana (PIN 123001)</strong>. Founded by{" "}
            {BUSINESS_INFO.founder}, we help local showrooms, restaurants, clinics, coaching
            institutes, and growing brands rank #1 on Google Search, Google Maps, and AI answer
            engines (ChatGPT, Perplexity, and Google AI Overviews) while converting demand via
            high-ROAS Meta ads, fast Next.js websites, and WhatsApp automation.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              data-open-consultation="true"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-semibold text-sm transition-all cursor-pointer"
            >
              Get Your Free Narnaul SEO &amp; Growth Audit
              <ArrowRight size={16} />
            </button>
            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/35 text-emerald-300 font-semibold text-sm transition-all"
            >
              <WhatsAppIcon className="w-4 h-4" fill="#25D366" />
              WhatsApp {BUSINESS_INFO.phoneDisplay}
            </a>
          </div>
        </section>

        {/* Core Services in Narnaul */}
        <section className="space-y-8">
          <div className="max-w-2xl space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-emerald-400">
              <TrendingUp size={13} />
              Growth Services in Narnaul
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Everything Your Business Needs to Dominate Local Search &amp; Paid Ads
            </h2>
            <p className="text-sm sm:text-base text-white/65">
              Every engagement combines technical search performance with creative execution and
              instant WhatsApp lead follow-up.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {NARNAUL_LOCAL_SERVICES.map((service) => (
              <article
                key={service.slug}
                className="p-7 rounded-[24px] border border-white/10 bg-[#0E130F] hover:border-emerald-500/35 transition-all flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <h3 className="text-lg font-bold text-white leading-snug">{service.title}</h3>
                  <p className="text-sm text-white/65 leading-relaxed">{service.summary}</p>
                </div>
                <ul className="space-y-2 pt-4 border-t border-white/10">
                  {service.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-2 text-xs text-white/80 leading-relaxed"
                    >
                      <CheckCircle2 size={14} className="text-emerald-400 shrink-0 mt-0.5" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Local Client Proof */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-amber-300 mb-2">
                <Sparkles size={13} />
                Regional Track Record
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Trusted by Businesses Across Narnaul &amp; Nearby Markets
              </h2>
            </div>
            <Link
              href="/#testimonials"
              className="text-xs sm:text-sm font-semibold text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-1.5"
            >
              Read verified testimonials
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {NARNAUL_LOCAL_CLIENTS.map((client) => (
              <div
                key={client.name}
                className="p-5 rounded-2xl border border-white/10 bg-[#0E130F]/90 space-y-2"
              >
                <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-400 block">
                  {client.sector}
                </span>
                <h3 className="text-base font-bold text-white">{client.name}</h3>
                <p className="text-xs text-white/65 leading-relaxed">{client.outcome}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Areas Served & NAP Box */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 p-7 rounded-[24px] border border-white/10 bg-[#0E130F] space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Locations We Serve Around Narnaul
            </h2>
            <p className="text-sm text-white/70 leading-relaxed">
              In addition to businesses inside Narnaul city (PIN 123001), Astria &amp; Co. builds
              local search rankings and regional ad campaigns for businesses across Mahendragarh
              district, South Haryana, and the Delhi NCR industrial belt:
            </p>
            <ul className="flex flex-wrap gap-2 pt-1">
              {NARNAUL_SERVICE_AREAS.map((area) => (
                <li
                  key={area}
                  className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-emerald-500/10 border border-emerald-500/20 text-emerald-200"
                >
                  {area}
                </li>
              ))}
            </ul>
          </div>

          <address className="lg:col-span-5 not-italic p-7 rounded-[24px] border border-emerald-500/25 bg-[#0E130F] space-y-3">
            <h2 className="text-xl font-bold text-white">Narnaul Office &amp; Direct Contact</h2>
            <div className="space-y-2.5 text-sm text-white/80">
              <p>
                <strong className="text-white">Agency:</strong> {BUSINESS_INFO.name}
              </p>
              <p>
                <strong className="text-white">Founder:</strong> {BUSINESS_INFO.founder}
              </p>
              <p>
                <strong className="text-white">Location:</strong> {BUSINESS_INFO.address.locality},{" "}
                {BUSINESS_INFO.address.region} {BUSINESS_INFO.address.postalCode}, India
              </p>
              <p className="flex items-center gap-2">
                <Phone size={14} className="text-emerald-400" />
                <a href={`tel:${BUSINESS_INFO.phone}`} className="hover:text-emerald-300">
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail size={14} className="text-emerald-400" />
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="hover:text-emerald-300 break-all"
                >
                  {BUSINESS_INFO.email}
                </a>
              </p>
              <p className="text-xs text-white/55 pt-1">Hours: {BUSINESS_INFO.hours}</p>
            </div>
          </address>
        </section>

        {/* FAQs */}
        <section className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Frequently Asked Questions — Digital Marketing in Narnaul
          </h2>
          <dl className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {NARNAUL_FAQS.map((faq) => (
              <div
                key={faq.question}
                className="p-6 rounded-2xl border border-white/10 bg-[#0E130F] space-y-2"
              >
                <dt className="text-base font-semibold text-white">{faq.question}</dt>
                <dd className="text-sm text-white/70 leading-relaxed">{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <Footer />
    </div>
  );
}
