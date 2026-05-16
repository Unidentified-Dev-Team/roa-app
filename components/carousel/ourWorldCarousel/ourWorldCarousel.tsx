"use client";
import { useState, useRef } from "react";
import Carousel from "react-multi-carousel";
import { OurWorldSectionCard } from "@/components/card/ourWorldSectionCard/ourWorldSectionCard";
import { useRouter } from "next/navigation";
import "react-multi-carousel/lib/styles.css";
import Image from "next/image";
import { useParams } from "next/navigation";

export function OurWorldCarousel() {
  const sections = [
    {
      title: "Construction",
      description: "กลุ่มผู้รับเหมาและการก่อสร้าง",
      imagePath: "/images/construction.png",
      path: "/ourworld/construction",
    },
    {
      title: "Innovation Check up",
      description: "กลุ่มด้านเทคโนโลยี นวัตกรรม",
      imagePath: "/images/innovation.png",
      path: "/ourworld/innovation",
    },
    {
      title: "Consultant",
      description: "งานด้านที่ปรึกษาด้านธุรกิจ",
      imagePath: "/images/consultant.png",
      path: "/ourworld/consultant",
    },
    {
      title: "Health and Drink",
      description: "กลุ่มธุรกิจด้านสุขภาพและเครื่องดื่ม",
      imagePath: "/images/healthanddrink.jpg",
      path: "/ourworld/healthanddrink",
    },
    {
      title: "Organizer",
      description: "กลุ่มธุรกิจด้านการจัดงาน",
      imagePath: "/images/organizer.jpg",
      path: "/ourworld/organizer",
    },
  ];

  const router = useRouter();
  const [current, setCurrent] = useState(0);
  const carouselRef = useRef<any>(null);
  const params = useParams();
  const locale = (params?.locale as string) || "th";

  return (
    <div className="h-full relative">
      {/* Carousel */}
      <Carousel
        ref={carouselRef}
        infinite
        autoPlay
        arrows={false}
        containerClass="carousel-container h-full"
        itemClass="carousel-item px-1"
        responsive={{
          desktop: {
            breakpoint: { max: 3000, min: 1024 },
            items: 3,
          },
          tablet: {
            breakpoint: { max: 1024, min: 640 },
            items: 2,
          },
          mobile: {
            breakpoint: { max: 640, min: 0 },
            items: 1,
          },
        }}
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
              <div className="relative w-full h-60 sm:h-72 md:h-80 lg:h-92 2xl:h-105">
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

      {/* Custom indicator with arrows */}
      <div className="flex justify-center items-center mt-6 gap-3">
        {/* Prev button */}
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

        {/* Dots */}
        {sections.map((_, index) => (
          <div
            key={index}
            className={`w-4 h-4 rounded-full mx-1 ${
              index === current ? "bg-[#676767]" : "bg-[#D9D9D9]"
            }`}
          ></div>
        ))}

        {/* Next button */}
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
