"use client";

import { useEffect, useState } from "react";

import { HugePreloader } from "@/components/landingPage/HugePreloader";
import { HugeHero } from "@/components/landingPage/HugeHero";
import { HugeAbout } from "@/components/landingPage/HugeAbout";
import { HugeProcess } from "@/components/landingPage/HugeProcess";
import {
  HomeCaseStudies,
  HomeContactCta,
  HomeFaqs,
  HomeServices,
  HomeWhyChoose,
} from "@/components/landingPage/HomeSections";

export function HomeExperience() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!loaded) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [loaded]);

  return (
    <div className="bg-background">
      <HugePreloader onComplete={() => setLoaded(true)} />
      <HugeHero visible={loaded} />
      <HugeAbout />
      <HomeServices />
      <HomeWhyChoose />
      <HugeProcess />
      <HomeCaseStudies />
      <HomeFaqs />
      <HomeContactCta />
    </div>
  );
}
