"use client";
import { OurWorldSectionCard } from "@/components/card/ourWorldSectionCard/ourWorldSectionCard";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

export function OurWorldMobileCarousel() {
  const router = useRouter();
  const [current, setCurrent] = useState(0);
  const carouselRef = useRef<any>(null);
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

      {/* Custom indicator with arrows */}
      <div className="flex justify-center items-center mt-6 gap-1">
        {/* Prev button */}
        <button
          onClick={() => carouselRef.current?.previous()}
          className="bg-white p-2 rounded-full shadow cursor-pointer hover:bg-gray-100 shadow-[0_4px_12px_rgba(0,0,0,0.15)]"
        >
          <img src="/images/leftarrow.png" className="size-6" />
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
          <img src="/images/rightarrow.png" className="size-6" />
        </button>
      </div>
    </div>
  );
}
