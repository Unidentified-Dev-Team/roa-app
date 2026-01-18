"use client";
import { BrochureSection } from "@/components/section/brochure";
import { IntroSection } from "@/components/section/introSection";
import { OurExperience } from "@/components/section/ourExperience";
import { OurWorldSection } from "@/components/section/ourWorldSection";
import { ValueSection } from "@/components/section/valueSection";
import { useRef } from "react";

export default function Home() {
  const ourworldRef = useRef<HTMLDivElement>(null);
  return (
    <div className="min-h-screen items-center ">
      <main className="sm:items-start">
        <IntroSection
          onClick={() =>
            window.scrollTo({ top: 800, left: 0, behavior: "smooth" })
          }
        />
        <OurWorldSection sectionRef={ourworldRef} />
        <BrochureSection />
        <ValueSection />
        <OurExperience />
      </main>
    </div>
  );
}
