"use client";

import { useTranslation } from "react-i18next";
import Image from "next/image";
import { useEffect, useState } from "react";

export function BrochureSection() {
  const { t } = useTranslation("brochureSection");

  // ✅ fix hydration mismatch
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <section className="brochure-section mt-16 px-4 lg:px-20 xl:px-50">
      <div className="flex justify-center items-center mb-4">
        <div className="w-[40px] md:w-[60px] border-t-2 border-black/50"></div>

        <h1 className="text-center mx-2 text-2xl md:text-3xl font-bold">
          {t("title")}
        </h1>

        <div className="w-[40px] md:w-[60px] border-t-2 border-black/50"></div>
      </div>

      <p className="text-center font-semibold px-8 md:px-20 lg:px-72 mb-6">
        {t("description")}
      </p>

      <Image
        src="/images/SEO/Brouchure.png"
        alt="brochure"
        width={1200}
        height={800}
        className="w-full h-auto rounded-3xl"
      />
    </section>
  );
}
