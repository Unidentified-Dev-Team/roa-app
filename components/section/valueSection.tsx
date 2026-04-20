"use client";

import { useTranslation } from "react-i18next";
import Image from "next/image";

export function ValueSection() {
  const { t } = useTranslation("valueSection");

  const valueItems = [
    {
      title: t("items.item1.title"),
      description: t("items.item1.description"),
      imageUrl: "/images/smalltreeleaf.jpg",
    },
    {
      title: t("items.item2.title"),
      description: t("items.item2.description"),
      imageUrl: "/images/kidsholdinghands.jpg",
    },
    {
      title: t("items.item3.title"),
      description: t("items.item3.description"),
      imageUrl: "/images/handandtree.jpg",
    },
  ];

  return (
    <div className="min-w-full py-18 px-4 lg:px-20 xl:px-50">
      {/* header with line */}
      <div className="flex justify-center items-center mb-4 px-8">
        <div className="w-[40px] md:w-[60px] border-t-2 border-black/50"></div>

        <h1 className="text-center mx-2 text-2xl md:text-3xl font-bold">
          {t("title")}
        </h1>

        <div className="w-[40px] md:w-[60px] border-t-2 border-black/50"></div>
      </div>

      {/* descriptions */}
      <p className="text-center px-6 md:px-20 lg:60 mb-6 text-lg">
        {t("description")}
      </p>

      {/* details */}
      <div className="flex flex-col md:flex-row items-start justify-between gap-8">
        {valueItems.map((item, index: number) => (
          <div
            key={index}
            className="w-full md:w-1/3 flex flex-col items-center"
          >
            <div className="relative w-[200px] h-[300px] md:w-[300px] md:h-[410px] 2xl:w-[500px] 2xl:h-[610px] mx-auto mb-3">
              <Image
                src={item.imageUrl}
                alt={item.title}
                fill
                className="object-cover rounded-b-2xl rounded-tr-4xl"
              />
            </div>
            <p className="text-center text-xl font-semibold">{item.title}</p>
            <p className="text-center px-6 md:px-4 lg:px-8 max-w-[320px] md:max-w-[360px] mx-auto">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}