"use client";

export function OurWorldSection() {
  return (
    <div className="bg-[#007BFF]/10 py-12">
      {/* content */}
      <div className="flex bg-white mx-32 border-4 border-[#9A9A9A]">
        {/* left panel */}
        <div className="w-[30%] relative">
          {/* header text */}
          <div className="bg-linear-to-r from-[#007BFF] to-[#9A9A9A] absolute rounded-br-3xl rounded-tl-3xl -top-7 -left-1 border-4 border-[#9A9A9A]">
            <p className="text-white px-26 py-3 text-2xl font-bold">
              โลกของเรา
            </p>
          </div>
          {/* main text */}
          <p className="text-center text-lg font-semibold py-26 px-6">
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

        {/* images panel */}
        <div className="w-[70%]"></div>
      </div>

      {/* images indicator */}
      <div className="flex justify-center items-center mt-6">
        {/* to left button*/}
        <div className="size-8 bg-white rounded-full mr-4 cursor-pointer">
          <img className="p-1" src={"/images/leftarrow.png"} />
        </div>

        {/* image indicator */}
        <div className="flex gap-2">
          <div className="size-5 bg-[#676767] rounded-full cursor-pointer"></div>
          <div className="size-5 bg-[#D9D9D9] rounded-full cursor-pointer"></div>
          <div className="size-5 bg-[#D9D9D9] rounded-full cursor-pointer"></div>
          <div className="size-5 bg-[#D9D9D9] rounded-full cursor-pointer"></div>
        </div>

        {/* to right button*/}
        <div className="size-8 bg-white rounded-full ml-4 cursor-pointer">
          <img className="p-1" src={"/images/rightarrow.png"} />
        </div>
      </div>
    </div>
  );
}
