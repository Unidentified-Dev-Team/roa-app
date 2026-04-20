"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useTranslation } from "react-i18next";
import Image from "next/image";

export default function OurWorldPage() {
  const { t } = useTranslation("ourworld");
  const params = useParams();
  const locale = (params?.locale as string) || "th";

  const sections = [
    {
      key: "consultant",
      imagePath: "/images/SEO/9.png",
      path: "/ourworld/consultant",
    },
    {
      key: "innovation",
      imagePath: "/images/SEO/10.png",
      path: "/ourworld/innovation",
    },
    {
      key: "construction",
      imagePath: "/images/SEO/11.jpg",
      path: "/ourworld/construction",
    },
    {
      key: "health",
      imagePath: "/images/SEO/6.jpg",
      path: "/ourworld/healthanddrink",
    },
    {
      key: "organizer",
      imagePath: "/images/SEO/7.jpg",
      path: "/ourworld/organizer",
    },
  ];

  return (
    <div className="bg-gradient-to-b from-white via-[#007BFF]/15 to-white px-4 lg:px-20 xl:px-50">
      <div className="flex justify-center items-center mb-4 mt-18">
        <div className="w-[60px] border-t-2 border-black/50"></div>

        <h1 className="text-center mx-3 text-3xl font-bold">
          {t("title")}
        </h1>

        <div className="w-[60px] border-t-2 border-black/50"></div>
      </div>

      <p className="text-center font-semibold">
        {t("description")}
      </p>

      <div className="flex flex-col md:flex-row md:flex-wrap justify-center gap-5 my-10">
        {sections.map(({ key, path, imagePath }, index) => (
          <Link
            href={`/${locale}${path}` as `/${string}`}
            key={index}
            className="w-full xl:w-[49%]"
          >
            <div className="overflow-hidden relative cursor-pointer group h-full w-full">
              <Image
                src={imagePath}
                className="w-full h-full rounded-xl"
                alt={t(`sections.${key}.title`)}
                width={700}
                height={700}
              />

              <div className="w-full h-full absolute top-0 left-0 bg-black opacity-20 transition-transform duration-500 group-hover:translate-y-full rounded-xl"></div>

              <p className="z-10 absolute bottom-6 left-1/2 -translate-x-1/2 text-white text-2xl font-semibold text-center w-full">
                {t(`sections.${key}.title`)}
              </p>

              <p className="z-10 absolute bottom-1 left-1/2 -translate-x-1/2 text-white text-center w-full">
                {t(`sections.${key}.description`)}
              </p>

              <button className="absolute z-10 top-3 right-3 bg-white border border-[#007BFF] p-2 rounded-full">
                <Image
                  src="/images/next.png"
                  alt="next"
                  width={16}
                  height={16}
                  className="translate-x-0.5"
                />
              </button>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}