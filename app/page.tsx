import { IntroSection } from "@/components/section/introSection";
import { OurExperience } from "@/components/section/ourExperience";
import { ValueSection } from "@/components/section/valueSection";

export default function Home() {
  return (
    <div className="min-h-screen items-center ">
      <main className="sm:items-start">
        <IntroSection />
        <ValueSection />
        <OurExperience />
      </main>
    </div>
  );
}
