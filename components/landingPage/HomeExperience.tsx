"use client";

import { useEffect, useState, type ReactNode } from "react";

import { HugePreloader } from "@/components/landingPage/HugePreloader";
import { HugeHero } from "@/components/landingPage/HugeHero";

export function HomeExperience({ children }: { children?: ReactNode }) {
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
      {children}
    </div>
  );
}
