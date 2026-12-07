import type { Metadata } from "next";

import { HomeExperience } from "@/components/landingPage/HomeExperience";
import { HOME_FAQS, HOME_SEO } from "@/data/home-page-content";
import { pageAlternates } from "@/lib/site";
import { withEditedPageSeo } from "@/lib/cms/erp-edits";

const pageMetadata: Metadata = {
  title: HOME_SEO.title,
  description: HOME_SEO.description,
  alternates: pageAlternates("/"),
};

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return withEditedPageSeo("/", pageMetadata);
}

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: HOME_FAQS.faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: [
        ...faq.answer,
        ...(faq.list ?? []),
        ...(faq.answerAfterList ? [faq.answerAfterList] : []),
      ].join(" "),
    },
  })),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <HomeExperience />
    </>
  );
}
