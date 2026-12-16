import { BUSINESS_INFO, NARNAUL_FAQS, SITE_URL } from "@/lib/seo-data";

export function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["ProfessionalService", "LocalBusiness"],
        "@id": `${SITE_URL}/#business`,
        name: BUSINESS_INFO.name,
        alternateName: [...BUSINESS_INFO.alternateNames],
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/logo-mark-green.png`,
          caption: "Astria & Co. — Best Digital Marketing Agency in Narnaul",
        },
        image: `${SITE_URL}/logo-mark-green.png`,
        description:
          "Astria & Co. is a full-service digital marketing, Local SEO, AEO/GEO, Meta ads, WhatsApp automation, and custom web development agency headquartered in Narnaul, Haryana, serving Mahendragarh, Rewari, Gurugram, Delhi NCR, and clients worldwide.",
        slogan: BUSINESS_INFO.slogan,
        telephone: BUSINESS_INFO.phone,
        email: BUSINESS_INFO.email,
        founder: {
          "@type": "Person",
          name: BUSINESS_INFO.founder,
          jobTitle: BUSINESS_INFO.founderTitle,
        },
        priceRange: "$$",
        currenciesAccepted: "INR, USD, EUR",
        paymentAccepted: "Credit Card, Debit Card, UPI, Net Banking, Stripe, Razorpay",
        address: {
          "@type": "PostalAddress",
          addressLocality: BUSINESS_INFO.address.locality,
          addressRegion: BUSINESS_INFO.address.region,
          postalCode: BUSINESS_INFO.address.postalCode,
          addressCountry: BUSINESS_INFO.address.country,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: BUSINESS_INFO.geo.latitude,
          longitude: BUSINESS_INFO.geo.longitude,
        },
        hasMap: "https://www.google.com/maps/search/?api=1&query=Narnaul+Haryana+123001",
        areaServed: [
          {
            "@type": "City",
            name: "Narnaul",
            sameAs: "https://en.wikipedia.org/wiki/Narnaul",
          },
          {
            "@type": "City",
            name: "Mahendragarh",
            sameAs: "https://en.wikipedia.org/wiki/Mahendragarh",
          },
          {
            "@type": "City",
            name: "Ateli",
          },
          {
            "@type": "City",
            name: "Kanina",
          },
          {
            "@type": "City",
            name: "Nangal Chaudhary",
          },
          {
            "@type": "City",
            name: "Rewari",
            sameAs: "https://en.wikipedia.org/wiki/Rewari",
          },
          {
            "@type": "City",
            name: "Bhiwadi",
          },
          {
            "@type": "City",
            name: "Neemrana",
          },
          {
            "@type": "City",
            name: "Gurugram",
            sameAs: "https://en.wikipedia.org/wiki/Gurgaon",
          },
          {
            "@type": "AdministrativeArea",
            name: "Delhi NCR",
          },
          {
            "@type": "State",
            name: "Haryana",
          },
          {
            "@type": "Country",
            name: "India",
          },
          {
            "@type": "AdministrativeArea",
            name: "Worldwide (Remote Services)",
          },
        ],
        knowsAbout: [
          "Digital Marketing",
          "Local SEO",
          "Search Engine Optimization",
          "Answer Engine Optimization (AEO)",
          "Generative Engine Optimization (GEO)",
          "Meta Ads Management",
          "Facebook and Instagram Advertising",
          "Custom Web Application Development",
          "Next.js Development",
          "Sales Funnels",
          "WhatsApp Business Automation",
          "Graphic Design",
          "Video Editing",
        ],
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "09:00",
            closes: "19:00",
          },
        ],
        sameAs: [BUSINESS_INFO.instagramUrl],
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: BUSINESS_INFO.phone,
            email: BUSINESS_INFO.email,
            contactType: "sales",
            areaServed: ["IN-HR", "IN", "Worldwide"],
            availableLanguage: ["English", "Hindi"],
          },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Digital Marketing & Web Development Services in Narnaul",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Local SEO, Google Maps & AI Search (AEO/GEO) in Narnaul",
                description:
                  "Search engine optimization, Google Business visibility, structured data, and AI answer engine optimization to help Narnaul and Haryana businesses rank at the top.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Website & Web Application Development",
                description:
                  "Custom responsive web development, Next.js web applications, and e-commerce platforms engineered for fast loading and top search ranking.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Meta Ads Management",
                description:
                  "Data-driven Facebook and Instagram advertising campaigns built for ROI, hyper-targeted local lead generation in Narnaul, and scalable client acquisition.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Business Automation & WhatsApp Workflows",
                description:
                  "Automated CRM workflows, customer onboarding pipelines, and WhatsApp API chatbots that streamline business operations.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "UI/UX & Graphic Design",
                description:
                  "Premium brand identity design, visual collateral, marketing creatives, and conversion-focused web and mobile interfaces.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Video Editing & Motion Graphics",
                description:
                  "Engaging short-form videos, promotional reels, and brand motion design tailored for organic retention and social media performance.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "High-Converting Sales Funnels",
                description:
                  "Turnkey landing page funnels, opt-in sequences, and checkout systems designed to maximize visitor-to-customer conversion rates.",
              },
            },
          ],
        },
        review: [
          {
            "@type": "Review",
            author: {
              "@type": "Person",
              name: "Yogesh Verma",
            },
            reviewRating: {
              "@type": "Rating",
              ratingValue: "5",
              bestRating: "5",
            },
            reviewBody:
              "It felt very nice working with Astria & Co. Gonna use their service for a long period.",
          },
          {
            "@type": "Review",
            author: {
              "@type": "Person",
              name: "Vicky",
            },
            reviewRating: {
              "@type": "Rating",
              ratingValue: "5",
              bestRating: "5",
            },
            reviewBody: "Loved the video editing and graphic design very much.",
          },
          {
            "@type": "Review",
            author: {
              "@type": "Person",
              name: "Rao Jatin",
            },
            reviewRating: {
              "@type": "Rating",
              ratingValue: "5",
              bestRating: "5",
            },
            reviewBody: "Loved 3D designs of web pages provided by Astria & Co.",
          },
          {
            "@type": "Review",
            author: {
              "@type": "Person",
              name: "Himanshu Soni",
            },
            reviewRating: {
              "@type": "Rating",
              ratingValue: "5",
              bestRating: "5",
            },
            reviewBody:
              "Got my 80% of problems solved just by WhatsApp automation, appreciate",
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: BUSINESS_INFO.name,
        alternateName: "Astria",
        inLanguage: "en-IN",
        description:
          "Best digital marketing, Local SEO, Meta ads, and web development agency in Narnaul, Haryana.",
        publisher: {
          "@id": `${SITE_URL}/#business`,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: NARNAUL_FAQS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
