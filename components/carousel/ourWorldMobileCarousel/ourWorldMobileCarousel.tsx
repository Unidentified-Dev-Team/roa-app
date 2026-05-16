"use client";

import { OurWorldSectionCard } from "@/components/card/ourWorldSectionCard/ourWorldSectionCard";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { useTranslation } from "react-i18next";
import Image from "next/image";
import { useParams } from "next/navigation";

export function OurWorldMobileCarousel() {
  const router = useRouter();
  const { t } = useTranslation("ourWorldCarousel");
  const carouselRef = useRef<any>(null);
  const params = useParams();
  const locale = (params?.locale as string) || "th";
  const [current, setCurrent] = useState(0);

  const sections = [
    {
      title: t("sections.construction.title"),
      description: t("sections.construction.description"),
      imagePath: "/images/SEO/11.jpg",
      path: "/ourworld/construction",
    },
    {
      title: t("sections.innovation.title"),
      description: t("sections.innovation.description"),
      imagePath: "/images/SEO/10.png",
      path: "/ourworld/innovation",
    },
    {
      title: t("sections.consultant.title"),
      description: t("sections.consultant.description"),
      imagePath: "/images/SEO/9.png",
      path: "/ourworld/consultant",
    },
    {
      title: t("sections.healthanddrink.title"),
      description: t("sections.healthanddrink.description"),
      imagePath: "/images/SEO/6.jpg",
      path: "/ourworld/healthanddrink",
    },
    {
      title: t("sections.organizer.title"),
      description: t("sections.organizer.description"),
      imagePath: "/images/SEO/7.jpg",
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
          <div
            key={index}
            onClick={() => router.push(`/${locale}${item.path}`)}
          >
            <OurWorldSectionCard
              title={item.title}
              description={item.description}
            >
              <div className="relative w-full h-80">
                <Image
                  src={item.imagePath}
                  alt="image"
                  fill
                  className="object-cover rounded-xl"
                />
              </div>
            </OurWorldSectionCard>
          </div>
        ))}
      </Carousel>

      <div className="flex justify-center items-center mt-6 gap-1">
        <button
          onClick={() => carouselRef.current?.previous()}
          className="bg-white p-2 rounded-full shadow cursor-pointer hover:bg-gray-100 shadow-[0_4px_12px_rgba(0,0,0,0.15)]"
        >
          <Image
            src="/images/leftarrow.png"
            alt="left arrow"
            width={24}
            height={24}
          />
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
          <Image
            src="/images/rightarrow.png"
            alt="right arrow"
            width={24}
            height={24}
          />
        </button>
      </div>
    </div>
  );
}
