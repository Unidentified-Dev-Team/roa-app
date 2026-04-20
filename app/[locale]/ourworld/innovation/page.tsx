"use client";

import { SectionHeader } from "@/components/header/sectionHeader/sectionHeader";
import Link from "next/link";
import Image from "next/image";
import { useTranslation } from "react-i18next";

export default function InnovationPage() {
  const { t } = useTranslation("innovation");

  return (
    <>
      <SectionHeader
        imageUrl="/images/SEO/10.png"
        title={t("title")}
        description={t("header_description")}
        imageStyle="object-[0%_30%]"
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

        <div className="flex flex-col sm:flex-row gap-5 px-4 sm:px-10 md:px-20 lg:px-70 2xl:px-110 my-6">
          <div className="w-full sm:w-1/2">
            <Image
              src="/images/SEO/14.jpg"
              alt="innovation work"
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
              src="/images/SEO/15.jpg"
              alt="innovation work"
              width={480}
              height={520}
              className="mx-auto w-full sm:w-80 md:w-100 h-80 sm:h-96 md:h-110 2xl:w-120 2xl:h-130 object-cover rounded-br-3xl"
            />
          </div>
        </div>

        <p className="text-center font-bold text-2xl mb-4">
          {t("works_title")}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 w-full">
          <div>
            <div className="relative w-full h-80 sm:h-96 lg:h-120">
              <Image
                src="/images/works/innovation/3.jpg"
                alt=""
                fill
                className="object-cover object-[65%_0%] 2xl:object-[80%_0%]"
              />
            </div>
            <p className="text-center text-xl font-semibold mt-3">
              {t("work1_title")}
            </p>
            <p className="text-center mb-3 px-2">
              {t("work1_desc")}
            </p>
          </div>

          <div className="sm:border-l lg:border-r">
            <div className="relative w-full h-80 sm:h-96 lg:h-120">
              <Image
                src="/images/works/innovation/2.png"
                alt=""
                fill
                className="object-cover"
              />
            </div>
            <p className="text-center text-xl font-semibold mt-3">
              {t("work2_title")}
            </p>
            <p className="text-center px-2">
              {t("work2_desc")}
            </p>
          </div>

          <div className="sm:col-span-2 lg:col-span-1">
            <div className="relative w-full h-80 sm:h-96 lg:h-120">
              <Image
                src="/images/works/innovation/1.jpg"
                alt=""
                fill
                className="object-cover"
              />
            </div>
            <p className="text-center text-xl font-semibold mt-3">
              {t("work3_title")}
            </p>
            <p className="text-center px-2">
              {t("work3_desc")}
            </p>
          </div>
        </div>

        <div className="flex justify-center my-10">
          <Link
            href={"/workcredits?sec=innovation"}
            className="rounded-tr-3xl rounded-bl-3xl px-4 py-2 text-xl border border-[#007BFF]"
          >
            {t("button")}
          </Link>
        </div>
      </div>
    </>
  );
}