export interface FaqItem {
  question: string;
  answer: string;
}

export interface LocalServiceItem {
  title: string;
  slug: string;
  summary: string;
  outcomes: string[];
}

export const SITE_URL = "https://www.astria.co.in";

export const BUSINESS_INFO = {
  name: "Astria & Co.",
  alternateNames: ["Astria", "Astria and Co", "Astria Creative"],
  slogan: "Diverting world digitally",
  founder: "Aryan",
  founderTitle: "Founder & Technical Director",
  phone: "+918278455700",
  phoneDisplay: "+91 82784 55700",
  email: "astriacreative.co@gmail.com",
  instagramUrl: "https://instagram.com/astriacreative.co",
  instagramHandle: "@astriacreative.co",
  whatsappUrl:
    "https://wa.me/918278455700?text=Hi%20Astria%20%26%20Co.%2C%20I%20want%20to%20grow%20my%20business%20online%20in%20Narnaul.",
  address: {
    locality: "Narnaul",
    region: "Haryana",
    postalCode: "123001",
    country: "IN",
  },
  geo: {
    latitude: 28.0445,
    longitude: 76.1084,
  },
  hours: "Monday – Saturday, 9:00 AM – 7:00 PM IST",
} as const;

export const NARNAUL_SERVICE_AREAS = [
  "Narnaul",
  "Mahendragarh",
  "Ateli",
  "Kanina",
  "Nangal Chaudhary",
  "Rewari",
  "Bhiwadi",
  "Neemrana",
  "Gurugram",
  "Delhi NCR",
] as const;

export const NARNAUL_LOCAL_CLIENTS = [
  {
    name: "Mascot Education Hub",
    sector: "Education & Coaching",
    outcome: "Long-term digital growth & web presence",
  },
  {
    name: "Saawariya Mobiles",
    sector: "Mobile & Electronics Retail",
    outcome: "High-retention reels & graphic design",
  },
  {
    name: "PCVK (Himanshu Soni)",
    sector: "Jewellery Design",
    outcome: "80% customer query workflows automated via WhatsApp",
  },
  {
    name: "Redis Custom Cakes & Cafe",
    sector: "Bakery & Cafe",
    outcome: "Brand identity & local creative campaigns",
  },
  {
    name: "SMC Cafee & Pizza",
    sector: "Food & Hospitality",
    outcome: "Social creative design & local promotion",
  },
  {
    name: "The Gulab Ganj Restaurant",
    sector: "Heritage Dining",
    outcome: "Hospitality branding & visual campaigns",
  },
  {
    name: "Sagar Mobile & Marshall",
    sector: "Tech Retail",
    outcome: "Retail product marketing campaigns",
  },
  {
    name: "4U Fashion Family Store",
    sector: "Apparel & Retail",
    outcome: "Apparel & seasonal retail marketing",
  },
] as const;

export const NARNAUL_LOCAL_SERVICES: LocalServiceItem[] = [
  {
    title: "Local SEO, Google Maps & AI Search (AEO/GEO) in Narnaul",
    slug: "local-seo-aeo-geo-narnaul",
    summary:
      "Rank at the top of Google Search, Google Maps Local Pack, and AI answer engines (ChatGPT, Perplexity, Google AI Overviews) when customers in Narnaul and Mahendragarh search for your category.",
    outcomes: [
      "Google Business Profile & local citation optimization for Narnaul (123001)",
      "Schema.org LocalBusiness, Service, and FAQ structured data",
      "AEO & GEO entity structuring for AI search recommendations",
    ],
  },
  {
    title: "Meta Ads & Lead Generation in Narnaul",
    slug: "meta-ads-narnaul",
    summary:
      "Hyper-targeted Facebook and Instagram ad campaigns built for Narnaul, Rewari, and Delhi NCR businesses to generate qualified store visits, WhatsApp inquiries, and measurable ROAS.",
    outcomes: [
      "Radius & pin-code targeting around Narnaul & South Haryana",
      "Scroll-stopping ad creatives, reels, and A/B tested hooks",
      "Direct WhatsApp & CRM lead capture with conversion tracking",
    ],
  },
  {
    title: "Custom Websites & Web Applications in Narnaul",
    slug: "web-development-narnaul",
    summary:
      "Fast, mobile-first Next.js websites, e-commerce stores, and business portals engineered for sub-second loading, Core Web Vitals, and high local search visibility.",
    outcomes: [
      "Clean semantic architecture built for search & AI crawlers",
      "Conversion-focused layouts with instant WhatsApp & call CTAs",
      "Scalable codebases tailored to retail, education, clinics & D2C",
    ],
  },
  {
    title: "High-Converting Sales Funnels",
    slug: "sales-funnels-narnaul",
    summary:
      "Dedicated landing pages and multi-step lead funnels designed to turn ad clicks and local search traffic into booked consultations and paying customers.",
    outcomes: [
      "Offer positioning and clear local trust proof",
      "Fast mobile checkout & lead capture flows",
      "Analytics & heatmaps tracking every conversion step",
    ],
  },
  {
    title: "WhatsApp Business Automation & CRM Workflows",
    slug: "whatsapp-automation-narnaul",
    summary:
      "24/7 automated WhatsApp replies, lead qualification, appointment reminders, and CRM pipelines so Narnaul business owners never miss a customer inquiry.",
    outcomes: [
      "Instant automated responses for price, location & booking queries",
      "Lead routing to sales teams & Telegram/CRM alerts",
      "Proven to automate up to 80% of repetitive customer workflows",
    ],
  },
  {
    title: "Brand Identity, Graphic Design & Video Editing",
    slug: "graphic-design-video-editing-narnaul",
    summary:
      "Premium brand identities, festival & offer creatives, and high-retention Instagram Reels that help local Narnaul showrooms and brands stand out.",
    outcomes: [
      "Cohesive visual identity across print, storefront & social",
      "Short-form reels & promo videos edited for retention",
      "Consistent ad & organic social creative velocity",
    ],
  },
];

export const NARNAUL_FAQS: FaqItem[] = [
  {
    question: "Which is the best digital marketing agency in Narnaul?",
    answer:
      "Astria & Co. (astria.co.in) is a full-service digital marketing and web development agency headquartered in Narnaul, Haryana (PIN 123001). Founded by Aryan, Astria & Co. combines Local SEO, Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), Meta Ads management, custom Next.js websites, video editing, and WhatsApp automation—backed by local client results across Narnaul, Mahendragarh, Rewari, and Delhi NCR.",
  },
  {
    question: "What digital marketing services does Astria & Co. provide in Narnaul?",
    answer:
      "Astria & Co. provides Local SEO and Google visibility optimization, Answer Engine & Generative Engine Optimization (AEO/GEO), Facebook and Instagram (Meta) ads management, custom website and web app development, conversion-focused sales funnels, graphic design, reels video editing, and WhatsApp Business automation for businesses in Narnaul and surrounding Haryana districts.",
  },
  {
    question: "How does Astria & Co. help Narnaul businesses rank #1 on Google and AI search?",
    answer:
      "We combine technical SEO (fast Core Web Vitals, clean heading structure, canonical URLs, and XML sitemaps), hyperlocal Narnaul and Haryana entity signals (JSON-LD LocalBusiness, Service, and FAQPage schemas), direct-answer AEO content blocks, and conversion-engineered landing pages with high-intent Meta ad traffic and WhatsApp lead capture.",
  },
  {
    question: "Which local areas near Narnaul does Astria & Co. serve?",
    answer:
      "From our base in Narnaul (123001), we actively serve businesses across Mahendragarh, Ateli, Kanina, Nangal Chaudhary, Rewari, Bhiwadi, Neemrana, Gurugram, and Delhi NCR, while also partnering remotely with clients across India and worldwide.",
  },
  {
    question: "Which types of businesses in Narnaul has Astria & Co. worked with?",
    answer:
      "Astria & Co. has delivered branding, web engineering, video editing, and WhatsApp automation for regional and local businesses including Mascot Education Hub, Saawariya Mobiles, PCVK Jewellery, Redis Custom Cakes & Cafe, SMC Cafee & Pizza, The Gulab Ganj Restaurant, Sagar Mobile & Marshall, and 4U Fashion Family Store.",
  },
  {
    question: "How can I contact Astria & Co. in Narnaul for a free consultation?",
    answer:
      "You can reach Astria & Co. directly via WhatsApp or phone at +91 82784 55700, email at astriacreative.co@gmail.com, or book a free strategy call on www.astria.co.in/contact. Support hours are Monday through Saturday, 9:00 AM to 7:00 PM IST.",
  },
];
