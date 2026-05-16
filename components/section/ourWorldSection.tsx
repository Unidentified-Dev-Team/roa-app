"use client";

import Link from "next/link";
import { OurWorldCarousel } from "../carousel/ourWorldCarousel/ourWorldCarousel";
import { Ref, useEffect, useState } from "react";
import { OurWorldMobileCarousel } from "../carousel/ourWorldMobileCarousel/ourWorldMobileCarousel";
import { useTranslation } from "react-i18next";
import { useParams } from "next/navigation";
import Image from "next/image";

interface OurWorldSectionProps {
  sectionRef: Ref<HTMLDivElement>;
}

export function OurWorldSection({ sectionRef }: OurWorldSectionProps) {
  const { t } = useTranslation("ourWorldSection");
  const params = useParams();
  const locale = (params?.locale as string) || "th";

  // ✅ FIX hydration mismatch
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div
      className="bg-[#007BFF]/10 md:pt-20 md:pb-25 lg:px-20 xl:px-50"
      ref={sectionRef}
    >
      {/* mobile content */}
      <div className="block lg:hidden">
        <div className="bg-gradient-to-r from-[#007BFF] to-[#A9A9A9] py-4 border-y-4 border-[#A9A9A9]">
          <h1 className="text-center text-white text-2xl font-semibold">
            {t("mobile.title")}
          </h1>
        </div>

        <div>
          <p className="text-center font-semibold my-4 px-4">
            {t("mobile.description")}
          </p>

          <OurWorldMobileCarousel />
        </div>
      </div>

      {/* desktop */}
      <div className="flex h-90 2xl:h-100 bg-white border-4 border-[#9A9A9A] relative overflow-visible hidden lg:block">
        <div className="w-[30%] h-full relative">
          <div className="bg-linear-to-r from-[#007BFF] to-[#9A9A9A] absolute rounded-br-3xl rounded-tl-3xl -top-7 -left-1 border-4 border-[#9A9A9A]">
            <Link href={`/${locale}/ourworld`}>
              <p className="text-white px-12 lg:px-15 py-3 text-2xl font-bold">
                {t("desktop.title")}
              </p>
            </Link>

            <button className="absolute z-10 top-3 right-3 bg-white border border-[#007BFF] p-2 rounded-full cursor-pointer">
              <Image
                src="/images/next.png"
                alt="next icon"
                width={16}
                height={16}
                className="translate-x-0.5"
              />
            </button>
          </div>

          <p className="text-center text-lg font-semibold flex flex-col justify-center lg:px-10 md:px-5 md:pt-9 h-full">
            {t("desktop.description")}
          </p>
        </div>

        <div className="absolute left-[28.5%] -top-5 w-[72%] h-[110%]">
          <OurWorldCarousel />
        </div>
      </div>
    </div>
  );
}
