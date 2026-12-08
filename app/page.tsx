import type { Metadata } from "next";

import { HomeContent } from "@/components/landingPage/HomeContent";
import { HomeExperience } from "@/components/landingPage/HomeExperience";
import { pageAlternates } from "@/lib/site";
import { withEditedPageSeo } from "@/lib/cms/erp-edits";

const HOME_TITLE = "AI Development Company | Custom AI Solutions | ClickMasters";
const HOME_DESCRIPTION =
  "ClickMasters builds custom AI software, LLM applications, RAG systems, and AI agents for businesses across the United States. Projects start at $20,000.";

const pageMetadata: Metadata = {
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  alternates: pageAlternates("/"),
};

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return withEditedPageSeo("/", pageMetadata);
}

export default function HomePage() {
  return (
    <HomeExperience>
      <HomeContent />
    </HomeExperience>
  );
}
