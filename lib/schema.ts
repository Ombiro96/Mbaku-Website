import { SITE_NAME, SITE_URL, SITE_DESCRIPTION } from "./constants";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    sameAs: [],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      url: `${SITE_URL}/contact`,
    },
  };
}

export function softwareApplicationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    applicationCategory: "GameApplication",
    operatingSystem: "Web",
    url: SITE_URL,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    featureList: [
      "Import games from Chess.com",
      "Import games from Lichess",
      "Import OTB games from Chess-Results",
      "Opening repertoire analysis",
      "Opponent tendency reports",
      "Preparation summary cards",
    ],
  };
}

export function howToSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to Prepare for a Chess Opponent with Mbaku Preparatory",
    description:
      "Prepare for your next chess opponent in three simple steps using Mbaku Preparatory.",
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Enter Your Opponent",
        text: "Type your opponent's username from Chess.com or Lichess, or search their name on Chess-Results for OTB games.",
        url: `${SITE_URL}/how-it-works#step-1`,
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "We Analyse Their Games",
        text: "Mbaku Preparatory fetches their recent games and runs deep opening analysis to surface patterns, tendencies, and key lines.",
        url: `${SITE_URL}/how-it-works#step-2`,
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Get Your Prep Summary",
        text: "Receive a structured preparation report: their favourite openings, critical deviations, and where they tend to go wrong.",
        url: `${SITE_URL}/how-it-works#step-3`,
      },
    ],
  };
}

export function faqSchema(
  faqs: Array<{ question: string; answer: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function articleSchema({
  title,
  description,
  path,
  datePublished,
  dateModified,
}: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url: `${SITE_URL}${path}`,
    datePublished,
    dateModified: dateModified || datePublished,
    author: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}${path}`,
    },
  };
}

export function contactPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact | ${SITE_NAME}`,
    url: `${SITE_URL}/contact`,
    description:
      "Get in touch with the Mbaku Preparatory team. We'd love to hear from you.",
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/blog?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}
