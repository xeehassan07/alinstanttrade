import { site, siteUrl } from "@/lib/site";
import { faqs, steps, definition, howItWorksPage, reviewArticle, registerPage, productPage } from "@/lib/content";

/**
 * JSON-LD structured data. This is the single biggest competitive gap: none of
 * the competitor sites ship schema.org markup. Structured data powers rich
 * results, featured snippets, answer engines (AEO) and generative-engine
 * grounding (GEO). Rendered server-side as <script type="application/ld+json">.
 */

function Script({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/** Site-wide entities - render once in the root layout (applies to all routes). */
export function SiteJsonLd() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: site.name,
    legalName: site.legalName,
    url: siteUrl,
    logo: `${siteUrl}/icon.png`,
    description: site.description,
    slogan: site.tagline,
    foundingDate: String(site.foundingYear),
    email: site.contact.email,
    telephone: site.contact.phone,
    sameAs: [
      site.social.twitter,
      site.social.linkedin,
      site.social.facebook,
      site.social.telegram,
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: site.contact.email,
      availableLanguage: ["English"],
      hoursAvailable: "Mo-Su 00:00-24:00",
    },
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: site.name,
    description: site.description,
    inLanguage: site.language,
    publisher: { "@id": `${siteUrl}/#organization` },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteUrl}/?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <>
      <Script data={organization} />
      <Script data={website} />
    </>
  );
}

/** Page-specific entities - render on the home page. */
export function PageJsonLd({ pathname = "/" }: { pathname?: string }) {
  const url = `${siteUrl}${pathname}`;

  const webpage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: `${site.name} | ${site.tagline}`,
    description: site.description,
    inLanguage: site.language,
    isPartOf: { "@id": `${siteUrl}/#website` },
    about: { "@id": `${siteUrl}/#organization` },
    primaryImageOfPage: `${siteUrl}/opengraph-image.png`,
    breadcrumb: { "@id": `${url}#breadcrumb` },
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl,
      },
    ],
  };

  const faqPage = {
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

  const howTo = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to start trading on Solid Warranture",
    description:
      "Open a Solid Warranture account, fund it, set your strategy and monitor and withdraw - in four steps.",
    totalTime: "PT5M",
    step: steps.map((step, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: step.title,
      text: step.description,
    })),
  };

  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${siteUrl}/#service`,
    name: "Solid Warranture AI-assisted trading platform",
    description: definition.long,
    serviceType: "Online trading platform",
    provider: { "@id": `${siteUrl}/#organization` },
    areaServed: "Worldwide",
    category: "Financial services",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "AUD",
      description: "Free to open an account; minimum deposit applies.",
    },
  };

  return (
    <>
      <Script data={webpage} />
      <Script data={breadcrumb} />
      <Script data={faqPage} />
      <Script data={howTo} />
      <Script data={service} />
    </>
  );
}

/**
 * Page-specific entities for the /how-it-works route: WebPage, BreadcrumbList,
 * HowTo (step-by-step guide) and FAQPage. Structured data powers rich results
 * and gives answer engines a clean, quotable "how it works" answer.
 */
export function HowItWorksJsonLd() {
  const pathname = "/how-it-works";
  const url = `${siteUrl}${pathname}`;

  const webpage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: howItWorksPage.meta.title,
    description: howItWorksPage.meta.description,
    inLanguage: site.language,
    isPartOf: { "@id": `${siteUrl}/#website` },
    about: { "@id": `${siteUrl}/#organization` },
    breadcrumb: { "@id": `${url}#breadcrumb` },
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "How it works", item: url },
    ],
  };

  const howTo = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to start trading on Solid Warranture",
    description:
      "A step-by-step guide to opening a Solid Warranture account, funding it, setting a strategy and withdrawing - in four steps.",
    totalTime: "PT15M",
    step: howItWorksPage.steps.map((step, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: step.title,
      text: step.description,
      url: `${url}#step-${i + 1}`,
    })),
  };

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: howItWorksPage.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <>
      <Script data={webpage} />
      <Script data={breadcrumb} />
      <Script data={howTo} />
      <Script data={faqPage} />
    </>
  );
}

/**
 * Page-specific entities for the review article route: WebPage, BreadcrumbList,
 * Article (published by the organization itself - kept transparent) and FAQPage.
 * The Article type lets answer and generative engines lift the review's direct
 * "scam or legit" verdict cleanly.
 */
export function ReviewArticleJsonLd() {
  const pathname = "/solid-warreture-review";
  const url = `${siteUrl}${pathname}`;

  const webpage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: reviewArticle.meta.title,
    description: reviewArticle.meta.description,
    inLanguage: site.language,
    isPartOf: { "@id": `${siteUrl}/#website` },
    about: { "@id": `${siteUrl}/#organization` },
    breadcrumb: { "@id": `${url}#breadcrumb` },
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      {
        "@type": "ListItem",
        position: 2,
        name: "Solid Warreture review",
        item: url,
      },
    ],
  };

  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: reviewArticle.h1,
    description: reviewArticle.meta.description,
    inLanguage: site.language,
    articleSection: "Reviews",
    datePublished: reviewArticle.meta.datePublished,
    dateModified: reviewArticle.meta.dateModified,
    author: { "@id": `${siteUrl}/#organization` },
    publisher: { "@id": `${siteUrl}/#organization` },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${url}#webpage` },
    about: [{ "@type": "Thing", name: "Solid Warranture" }],
  };

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: reviewArticle.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <>
      <Script data={webpage} />
      <Script data={breadcrumb} />
      <Script data={article} />
      <Script data={faqPage} />
    </>
  );
}

/**
 * Page-specific entities for the /product route: WebPage + BreadcrumbList.
 */
export function ProductJsonLd() {
  const pathname = "/product";
  const url = `${siteUrl}${pathname}`;

  const webpage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: productPage.meta.title,
    description: productPage.meta.description,
    inLanguage: site.language,
    isPartOf: { "@id": `${siteUrl}/#website` },
    about: { "@id": `${siteUrl}/#organization` },
    breadcrumb: { "@id": `${url}#breadcrumb` },
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Product", item: url },
    ],
  };

  return (
    <>
      <Script data={webpage} />
      <Script data={breadcrumb} />
    </>
  );
}

/**
 * Page-specific entities for the legal routes: WebPage + BreadcrumbList.
 */
export function LegalJsonLd({
  pathname,
  title,
  description,
  label,
}: {
  pathname: string;
  title: string;
  description: string;
  label: string;
}) {
  const url = `${siteUrl}${pathname}`;

  const webpage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: site.language,
    isPartOf: { "@id": `${siteUrl}/#website` },
    about: { "@id": `${siteUrl}/#organization` },
    breadcrumb: { "@id": `${url}#breadcrumb` },
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: label, item: url },
    ],
  };

  return (
    <>
      <Script data={webpage} />
      <Script data={breadcrumb} />
    </>
  );
}

/**
 * Page-specific entities for the /register route: WebPage + BreadcrumbList.
 */
export function RegisterJsonLd() {
  const pathname = "/register";
  const url = `${siteUrl}${pathname}`;

  const webpage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: registerPage.meta.title,
    description: registerPage.meta.description,
    inLanguage: site.language,
    isPartOf: { "@id": `${siteUrl}/#website` },
    about: { "@id": `${siteUrl}/#organization` },
    breadcrumb: { "@id": `${url}#breadcrumb` },
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Register", item: url },
    ],
  };

  return (
    <>
      <Script data={webpage} />
      <Script data={breadcrumb} />
    </>
  );
}
