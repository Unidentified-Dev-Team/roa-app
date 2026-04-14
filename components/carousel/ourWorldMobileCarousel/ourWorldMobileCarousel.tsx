"use client";

import { OurWorldSectionCard } from "@/components/card/ourWorldSectionCard/ourWorldSectionCard";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { useTranslation } from "react-i18next";

export function OurWorldMobileCarousel() {
  const router = useRouter();
  const { t } = useTranslation("ourWorldCarousel");
  const [current, setCurrent] = useState(0);
  const carouselRef = useRef<any>(null);

  const sections = [
    {
      title: t("sections.construction.title"),
      description: t("sections.construction.description"),
      imagePath: "/images/construction.png",
      path: "/ourworld/construction",
    },
    {
      title: t("sections.innovation.title"),
      description: t("sections.innovation.description"),
      imagePath: "/images/innovation.png",
      path: "/ourworld/innovation",
    },
    {
      title: t("sections.consultant.title"),
      description: t("sections.consultant.description"),
      imagePath: "/images/consultant.png",
      path: "/ourworld/consultant",
    },
    {
      title: t("sections.healthanddrink.title"),
      description: t("sections.healthanddrink.description"),
      imagePath: "/images/healthanddrink.jpg",
      path: "/ourworld/healthanddrink",
    },
    {
      title: t("sections.organizer.title"),
      description: t("sections.organizer.description"),
      imagePath: "/images/organizer.jpg",
      path: "/ourworld/organizer",
    },
  ];

  const responsive = {
    mobile: {
      breakpoint: { max: 768, min: 0 },
      items: 1,
      partialVisibilityGutter: 32,
    },
  };

  return (
    <div className="pb-6">
      <Carousel
        ref={carouselRef}
        responsive={responsive}
        arrows={false}
        partialVisible
        infinite
        containerClass="px-4"
        itemClass="px-2"
        afterChange={(prev, { currentSlide }) =>
          setCurrent(currentSlide % sections.length)
        }
      >
        {sections.map((item, index) => (
          <div key={index} onClick={() => router.push(item.path)}>
            <OurWorldSectionCard
              title={item.title}
              description={item.description}
            >
              <img
                src={item.imagePath}
                className="object-cover w-full h-80 rounded-xl"
              />
            </OurWorldSectionCard>
          </div>
        ))}
      </Carousel>

      <div className="flex justify-center items-center mt-6 gap-1">
        <button
          onClick={() => carouselRef.current?.previous()}
          className="bg-white p-2 rounded-full shadow cursor-pointer hover:bg-gray-100 shadow-[0_4px_12px_rgba(0,0,0,0.15)]"
        >
          <img src="/images/leftarrow.png" className="size-6" />
        </button>

        {sections.map((_, index) => (
          <div
            key={index}
            className={`w-4 h-4 rounded-full mx-1 ${
              index === current ? "bg-[#676767]" : "bg-[#D9D9D9]"
            }`}
          ></div>
        ))}

        <button
          onClick={() => carouselRef.current?.next()}
          className="bg-white p-2 rounded-full shadow cursor-pointer hover:bg-gray-100 shadow-[0_4px_12px_rgba(0,0,0,0.15)]"
        >
          <img src="/images/rightarrow.png" className="size-6" />
        </button>
      </div>
    </div>
  );
}