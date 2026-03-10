import Link from "next/link";
import { OurWorldCarousel } from "../carousel/ourWorldCarousel/ourWorldCarousel";
import { Ref } from "react";
import { OurWorldMobileCarousel } from "../carousel/ourWorldMobileCarousel/ourWorldMobileCarousel";

interface OurWorldSectionProps {
  sectionRef: Ref<HTMLDivElement>;
}

export function OurWorldSection({ sectionRef }: OurWorldSectionProps) {
  return (
    <div
      className="bg-[#007BFF]/10 md:pt-20 md:pb-25 lg:px-20 2xl:px-50"
      ref={sectionRef}
    >
      {/* mobile content */}
      <div className="block lg:hidden">
        {/* header */}
        <div className="bg-gradient-to-r from-[#007BFF] to-[#A9A9A9] py-4 border-y-4 border-[#A9A9A9]">
          <p className="text-center text-white text-2xl font-semibold">
            โลกของเรา
          </p>
        </div>

        {/* carouesel */}
        <div>
          <p className="text-center font-semibold my-4 px-4">
            เรามุ่งมั่นผสานพลังระหว่าง “เทคโนโลยี นวัตกรรม และความเชี่ยวชาญ”
            เพื่อสร้างสรรค์โครงสร้างพื้นฐาน
            และโซลูชันอัจฉริยะที่ยกระดับคุณภาพชีวิต
            และขับเคลื่อนโลกธุรกิจให้ก้าวไปข้างหน้า
          </p>

          <OurWorldMobileCarousel />
        </div>
      </div>

      {/*desktop content */}
      <div className="flex h-90 2xl:h-100 bg-white  border-4 border-[#9A9A9A] relative overflow-visible hidden lg:block">
        {/* left panel */}
        <div className="w-[30%] h-full relative">
          {/* header text */}
          <div className="bg-linear-to-r from-[#007BFF] to-[#9A9A9A] absolute rounded-br-3xl rounded-tl-3xl -top-7 -left-1 border-4 border-[#9A9A9A]">
            <Link href={"ourworld"}>
              <p className="text-white px-12 lg:px-15 py-3 text-2xl font-bold">
                โลกของเรา
              </p>
            </Link>
            <button className="absolute z-10 top-3 right-3 bg-white border border-[#007BFF] p-2 rounded-full cursor-pointer">
              <img
                src={"/images/next.png"}
                className="size-4 translate-x-0.5"
              />
            </button>
          </div>
          {/* main text */}
          <p className="text-center text-lg font-semibold flex flex-col justify-center lg:px-10 md:px-5 md:pt-9 h-full">
            เรามุ่งมั่นผสานพลังระหว่าง
            <br />
            “เทคโนโลยี นวัตกรรม และความเชี่ยวชาญ”
            <br />
            เพื่อสร้างสรรค์โครงสร้างพื้นฐาน
            <br />
            และโซลูชันอัจฉริยะ
            ที่ยกระดับคุณภาพชีวิตและขับเคลื่อนโลกธุรกิจให้ก้าว
            {/* <br /> */}
            ไปข้างหน้า
          </p>
        </div>

        {/* carouesel panel */}
        <div className="absolute  left-[28.5%] -top-5 w-[72%] h-[110%]">
          <OurWorldCarousel />
        </div>
      </div>
    </div>
  );
}
