"use client";

import { SectionHeader } from "@/components/header/sectionHeader/sectionHeader";
import Link from "next/link";
import Image from "next/image";
import { useTranslation } from "react-i18next";

export default function ConstructionPage() {
  const { t } = useTranslation("construction");

  return (
    <>
      {/* header */}
      <SectionHeader
        imageUrl="/images/SEO/11.jpg"
        title={t("title")}
        description={t("header_description")}
        imageStyle="object-[0%_50%]"
      />

      <div className="mt-10">
        <p className="text-center font-bold text-2xl">
          {t("section_title")}
        </p>

        <div className="mx-auto my-4 w-full max-w-[640px] border"></div>

        <p className="text-center px-4">
          {t("section_description1")}
          <br />
          {t("section_description2")}
          <br />
          {t("section_description3")}
        </p>

        {/* main content */}
        <div className="flex flex-col sm:flex-row gap-5 px-4 sm:px-10 md:px-20 lg:px-70 2xl:px-110 my-6">
          <div className="w-full sm:w-1/2">
            <Image
              src="/images/SEO/17.jpg"
              alt="construction work"
              width={480}
              height={520}
              className="mx-auto w-full sm:w-80 md:w-100 h-80 sm:h-96 md:h-110 2xl:w-120 2xl:h-130 object-cover rounded-tl-3xl"
            />

            <p className="text-center font-semibold text-xl my-8">
              {t("left_text")}
            </p>
          </div>

          <div className="w-full sm:w-1/2">
            <p className="text-center font-semibold text-xl my-8">
              {t("right_text")}
            </p>

            <Image
              src="/images/SEO/18.jpg"
              alt="construction work"
              width={480}
              height={520}
              className="mx-auto w-full sm:w-80 md:w-100 h-80 sm:h-96 md:h-110 2xl:w-120 2xl:h-130 object-cover rounded-br-3xl"
            />
          </div>
        </div>

        <div className="flex justify-center my-10">
          <Link
            href={"/workcredits?sec=construction"}
            className="rounded-tr-3xl rounded-bl-3xl px-4 py-2 text-xl border-1 border-[#007BFF] font-medium bg-white text-center"
          >
            {t("button")}
          </Link>
        </div>
      </div>
    </>
  );
}