"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { useParams } from "next/navigation";
import Image from "next/image";
import { useEffect, useState } from "react";

export function OurExperience() {
  const { t } = useTranslation("ourExperience");

  const params = useParams();
  const locale = (params?.locale as string) || "th";

  // ✅ fix hydration mismatch
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const imageDatas = [
    { path: "/images/works/innovation/2.png", option: "rounded-tl-4xl" },
    {
      path: "/images/works/workCredits/consultant/consultant5.jpg",
      option: "rounded-tr-4xl md:rounded-none",
    },
    {
      path: "/images/works/workCredits/healthdrink/healthdrink28.jpg",
      option: "md:rounded-tr-4xl",
    },
    {
      path: "/images/works/workCredits/exhibition/exhibition8.jpg",
      option: "md:rounded-bl-4xl",
    },
    {
      path: "/images/works/innovation/3.jpg",
      option: "object-[65%_0%] rounded-bl-4xl md:rounded-none",
    },
    {
      path: "/images/works/workCredits/healthdrink/healthdrink27.jpg",
      option: "rounded-br-4xl",
    },
  ];

  return (
    <div className="min-w-full py-10 flex flex-col bg-gradient-to-b from-white via-[#007BFF]/15 to-white px-4 lg:px-20 xl:px-50">
      {/* headers */}
      <h1 className="text-center mx-2 text-3xl font-bold">
        {t("title")}
      </h1>

      <p className="text-center mb-4 text-lg">
        {t("description")}
      </p>

      {/* images */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-4 mb-4 md:px-0">
        {imageDatas.map(({ path, option }, index) => (
          <div
            key={index}
            className={`relative w-full size-40 md:size-104 2xl:size-120 mx-auto ${option}`}
          >
            <Image
              src={path}
              alt="experience"
              fill
              className="object-cover"
            />
          </div>
        ))}
      </div>

      {/* nav button */}
      <Link
        href={`/${locale}/workcredits`}
        className="rounded-tr-3xl rounded-bl-3xl px-4 py-2 text-xl border-1 border-[#007BFF] font-medium mx-auto bg-white text-center"
      >
        {t("button")}
      </Link>
    </div>
  );
}