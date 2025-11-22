import Link from "next/link";
import { OurWorldCarousel } from "../carousel/ourWorldCarousel/ourWorldCarousel";

export function OurWorldSection() {
  return (
    <div className="bg-[#007BFF]/10 py-20">
      {/* content */}
      <div className="flex h-100 bg-white mx-20 border-4 border-[#9A9A9A] relative overflow-visible">
        {/* left panel */}
        <div className="w-[30%] relative">
          {/* header text */}
          <div className="bg-linear-to-r from-[#007BFF] to-[#9A9A9A] absolute rounded-br-3xl rounded-tl-3xl -top-7 -left-1 border-4 border-[#9A9A9A]">
            <Link href={"ourworld"}>
              <p className="text-white px-26 py-3 text-2xl font-bold">
                โลกของเรา
              </p>
            </Link>
            <button
              className="absolute z-10 top-3 right-3 bg-white border border-[#007BFF] p-2 rounded-full cursor-pointer"
              aria-label="Go to our world"
            >
              <svg
                className="h-4 w-4 translate-x-0.5"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="ourworld-next-gradient" x1="0" x2="1">
                    <stop offset="0%" stopColor="#06b6d4" />
                    <stop offset="100%" stopColor="#7c3aed" />
                  </linearGradient>
                </defs>

                <path d="M8 5l8 7-8 7V5z" fill="url(#ourworld-next-gradient)" />
              </svg>
            </button>
          </div>
          {/* main text */}
          <p className="text-center text-lg font-semibold pb-26 pt-36 px-6 h-full">
            เรามุ่งมั่นผสานพลังระหว่าง
            {/* <br /> */}
            “เทคโนโลยี นวัตกรรม และความเชี่ยวชาญ”
            {/* <br /> */}
            เพื่อสร้างสรรค์โครงสร้างพื้นฐานและโซลูชันอัจฉริยะ
            {/* <br /> */}
            ที่ยกระดับคุณภาพชีวิตและขับเคลื่อนโลกธุรกิจให้ก้าว
            {/* <br /> */}
            ไปข้างหน้า
          </p>
        </div>

        {/* carouesel panel */}
        <div className="absolute left-[30%] -top-4 w-[72%] h-[105%]">
          <OurWorldCarousel />
        </div>
      </div>
    </div>
  );
}
