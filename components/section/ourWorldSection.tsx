import Link from "next/link";
import { OurWorldCarousel } from "../carousel/ourWorldCarousel/ourWorldCarousel";
import { Ref } from "react";

interface OurWorldSectionProps {
  sectionRef: Ref<HTMLDivElement>;
}

export function OurWorldSection({ sectionRef }: OurWorldSectionProps) {
  return (
    <div className="bg-[#007BFF]/10 py-20 px-50" ref={sectionRef}>
      {/* content */}
      <div className="flex h-90 2xl:h-100 bg-white  border-4 border-[#9A9A9A] relative overflow-visible">
        {/* left panel */}
        <div className="w-[30%] relative">
          {/* header text */}
          <div className="bg-linear-to-r from-[#007BFF] to-[#9A9A9A] absolute rounded-br-3xl rounded-tl-3xl -top-7 -left-1 border-4 border-[#9A9A9A]">
            <Link href={"ourworld"}>
              <p className="text-white px-[90px] py-3 text-2xl font-bold">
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
          <p className="text-center text-lg font-semibold flex flex-col justify-center px-10 h-full">
            เรามุ่งมั่นผสานพลังระหว่าง
            <br className="" />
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
        <div className="absolute  left-[28.5%] -top-4 w-[72%] h-[105%]">
          <OurWorldCarousel />
        </div>
      </div>
    </div>
  );
}
