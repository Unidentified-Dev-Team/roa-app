import { SectionHeader } from "@/components/header/sectionHeader/sectionHeader";
import Link from "next/link";

export default function InnovationPage() {
  return (
    <>
      {/* header */}
      <SectionHeader
        imageUrl="/images/innovation.png"
        title="Innovation Check Up"
        description="กลุ่มด้านเทคโนโลยี นวัตกรรม"
        imageStyle="translate-y-[-30%] xl:translate-y-[-30%]"
      />

      <div className="mt-10">
        <p className="text-center font-bold text-2xl">
          กลุ่มด้านเทคโนโลยีนวัตกรรม
        </p>
        <div className="mx-auto my-4 w-160 border"></div>
        <p className="text-center">
          เราใช้ความเชี่ยวชาญด้านเทคโนโลยีและนวัตกรรมเพื่อสร้างผลลัพธ์ที่เป็นประโยชน์ต่อผู้คนและสิ่งแวดล้อมเป้าหมาย
          <br />
          ของเราไม่เพียงแค่สร้างโครงสร้างที่แข็งแรงแต่ยังสร้าง“คุณค่า”ที่คงอยู่ในสังคมอย่างยั่งยืนเพราะเราเชื่อว่าเทคโนโลยี
          <br />
          จะมีความหมายก็ต่อเมื่อมันทำให้ชีวิตผู้คนดีขึ้น
        </p>

        {/* main content */}
        <div className="flex gap-5 px-70 2xl:px-110 my-6">
          <div className="w-1/2">
            <img
              src="/images/works/innovation/14.jpg"
              className="mx-auto w-100 h-110  2xl:w-120 2xl:h-130 object-cover rounded-tl-3xl"
            />
            <p className="text-center font-semibold text-xl my-8">
              นำความรู้ด้านเทคโนโลยีมาสร้างสรรค์
              <br />
              ให้ตอบโจทย์และเกิดประโยชน์
              <br />
              อย่างแท้จริง
            </p>
          </div>
          <div className="w-1/2">
            <p className="text-center font-semibold text-xl my-8">
              เราใช้ความเชี่ยวชาญด้านเทคโนโลยี <br />
              และนวัตกรรมเพื่อสร้างผลลัพธ์ที่ <br />
              เป็นประโยชน์ต่อผู้คน
            </p>
            <img
              src="/images/works/innovation/15.jpg"
              className="mx-auto w-100 h-110 2xl:w-120 2xl:h-130 object-cover rounded-br-3xl"
            />
          </div>
        </div>

        {/* works */}
        <p className="text-center font-bold text-2xl mb-4">
          ผลงานจากความมุ่งมั่น
        </p>
        <div className="grid grid-cols-3 w-full">
          <div>
            <img
              src="/images/works/innovation/3.jpg"
              className="w-full h-120 object-cover object-[65%_0%] 2xl:object-[80%_0%]"
            />
            <p className="text-center text-xl font-semibold mt-3">
              นำเข้าหุ่นยนต์บริการ
            </p>
            <p className="text-center mb-3">
              เราได้นำเข้าหุ่นยนต์บริการจาก PUDU เพื่อเพิ่มระยะ ห่างของคนในช่วง
              Covid-19
            </p>
          </div>
          <div className="border-l border-r ">
            <img
              src="/images/works/innovation/2.png"
              className="w-full h-120 object-cover"
            />
            <p className="text-center text-xl font-semibold mt-3">
              หุ่นยนต์เสริฟอาหาร
            </p>
            <p className="text-center">ส่งมอบให้กับร้านค้าและร้านอาหารมากมาย</p>
          </div>
          <div>
            <img
              src="/images/works/innovation/1.jpg"
              className="w-full h-120 object-cover"
            />
            <p className="text-center text-xl font-semibold mt-3">
              หุ่นเสิร์ฟอาหารที่นิยมที่สุด
            </p>
            <p className="text-center">
              เป็นผู้บุกเบิกหุ่นยนต์เสิร์ฟอาหารที่คุ้นหน้าคุ้นตาที่สุดในไทย
            </p>
          </div>
        </div>
        <div className="flex justify-center my-10">
          <Link
            href={"/workcredits?sec=innovation"}
            className="rounded-tr-3xl rounded-bl-3xl px-4 py-2 text-xl border-1 border-[#007BFF] font-medium bg-white text-center"
          >
            ชมพื้นที่แห่งผลงาน
          </Link>
        </div>
      </div>
    </>
  );
}
