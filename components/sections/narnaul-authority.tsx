import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, Search, Sparkles } from "lucide-react";
import {
  BUSINESS_INFO,
  NARNAUL_FAQS,
  NARNAUL_LOCAL_CLIENTS,
  NARNAUL_SERVICE_AREAS,
} from "@/lib/seo-data";

export function NarnaulAuthority() {
  return (
    <section
      id="narnaul-seo"
      className="py-24 bg-[#080B08] text-white border-t border-white/10 relative overflow-hidden"
    >
      {/* Subtle Ambient Glow */}
      <div className="absolute top-1/4 left-1/4 w-[480px] h-[480px] bg-emerald-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[420px] h-[420px] bg-[#C9A84C]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-[1140px] mx-auto px-6 relative z-10 space-y-14">
        {/* Section Header */}
        <div className="text-center max-w-[740px] mx-auto">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-400 mb-3">
            <MapPin size={13} />
            Narnaul &amp; South Haryana Growth Partner
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4">
            Digital Marketing &amp; SEO Built to Rank #1 in Narnaul
          </h2>
          <p className="text-white/70 text-sm sm:text-base leading-relaxed">
            Whether customers search Google, Google Maps, ChatGPT, or Perplexity for the{" "}
            <strong className="text-white font-semibold">
              best digital marketing agency in Narnaul
            </strong>
            , high-converting websites, or Meta ads management, Astria &amp; Co. engineers your
            brand to appear first and convert inquiries directly on WhatsApp.
          </p>
        </div>

        {/* AEO Direct-Answer Block + Local Footprint */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <article className="lg:col-span-7 rounded-[28px] border border-emerald-500/25 bg-[#0E130F]/95 p-7 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full">
                <Sparkles size={13} />
                Quick Answer (AEO / GEO Overview)
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Why is Astria &amp; Co. the go-to digital marketing agency in Narnaul?
              </h3>
              <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                Headquartered in <strong className="text-white">Narnaul, Haryana (PIN 123001)</strong>{" "}
                and founded by <strong className="text-white">{BUSINESS_INFO.founder}</strong>,{" "}
                <strong className="text-white">{BUSINESS_INFO.name}</strong> unifies{" "}
                <strong className="text-white">Local SEO</strong>,{" "}
                <strong className="text-white">AI Search Optimization (AEO &amp; GEO)</strong>,{" "}
                <strong className="text-white">Meta Ads</strong>,{" "}
                <strong className="text-white">Next.js web development</strong>, and{" "}
                <strong className="text-white">WhatsApp automation</strong> under one roof—helping
                local businesses turn searches into walk-ins, calls, and qualified leads.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-white/10">
              {NARNAUL_LOCAL_CLIENTS.slice(0, 4).map((client) => (
                <div
                  key={client.name}
                  className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
                    <CheckCircle2 size={13} className="shrink-0" />
                    <span>{client.name}</span>
                  </div>
                  <p className="text-xs text-white/60 mt-1 leading-snug">{client.outcome}</p>
                </div>
              ))}
            </div>
          </article>

          <aside className="lg:col-span-5 rounded-[28px] border border-white/10 bg-[#0E130F]/95 p-7 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-300 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full">
                <Search size={13} />
                Local Search Coverage
              </div>
              <h3 className="text-xl font-bold text-white tracking-tight">
                Serving Narnaul &amp; Nearby Growth Corridors
              </h3>
              <p className="text-sm text-white/65 leading-relaxed">
                Local-first SEO, Google Maps visibility, and hyper-targeted ad campaigns built for
                showrooms, institutes, clinics, cafes, and D2C brands across:
              </p>
              <ul className="flex flex-wrap gap-2 pt-1">
                {NARNAUL_SERVICE_AREAS.map((area) => (
                  <li
                    key={area}
                    className="px-3 py-1 rounded-full text-xs font-medium bg-white/[0.04] border border-white/10 text-white/85"
                  >
                    {area}
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
              <Link
                href="/digital-marketing-agency-narnaul"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-semibold text-sm transition-all"
              >
                Explore Narnaul Digital Marketing Page
                <ArrowRight size={15} />
              </Link>
              <p className="text-xs text-white/50 text-center">
                Direct WhatsApp:{" "}
                <a
                  href={BUSINESS_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:underline"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </p>
            </div>
          </aside>
        </div>

        {/* Crawlable FAQ Grid for Google Featured Snippets & AI Engines */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-5">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald-400 block mb-2">
                Frequently Asked Questions
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Digital Marketing in Narnaul — Answers
              </h3>
            </div>
            <Link
              href="/digital-marketing-agency-narnaul"
              className="text-xs sm:text-sm font-semibold text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-1.5"
            >
              See full Narnaul service breakdown
              <ArrowRight size={14} />
            </Link>
          </div>

          <dl className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {NARNAUL_FAQS.map((faq) => (
              <div
                key={faq.question}
                className="p-6 rounded-2xl border border-white/10 bg-[#0E130F]/80 hover:border-emerald-500/30 transition-colors space-y-2.5"
              >
                <dt className="text-base font-semibold text-white leading-snug">
                  {faq.question}
                </dt>
                <dd className="text-sm text-white/70 leading-relaxed">{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export default NarnaulAuthority;
