import { SectionHeader } from "@/components/header/sectionHeader/sectionHeader";
import Link from "next/link";
import Image from "next/image";

export default function InnovationPage() {
  return (
    <>
      {/* header */}
      <SectionHeader
        imageUrl="/images/innovation.png"
        title="Innovation Check Up"
        description="กลุ่มด้านเทคโนโลยี นวัตกรรม"
        imageStyle="object-[0%_30%]"
      />

      <div className="mt-10">
        <p className="text-center font-bold text-2xl">
          กลุ่มด้านเทคโนโลยีนวัตกรรม
        </p>
        <div className="mx-auto my-4 w-full max-w-[640px] border"></div>
        <p className="text-center px-4">
          เราใช้ความเชี่ยวชาญด้านเทคโนโลยีและนวัตกรรมเพื่อสร้างผลลัพธ์ที่เป็นประโยชน์ต่อผู้คนและสิ่งแวดล้อมเป้าหมาย
          <br className="hidden sm:block" />
          ของเราไม่เพียงแค่สร้างโครงสร้างที่แข็งแรงแต่ยังสร้าง
          &quot;คุณค่า&quot;
          ที่คงอยู่ในสังคมอย่างยั่งยืนเพราะเราเชื่อว่าเทคโนโลยี
          <br className="hidden sm:block" />
          จะมีความหมายก็ต่อเมื่อมันทำให้ชีวิตผู้คนดีขึ้น
        </p>

        {/* main content */}
        <div className="flex flex-col sm:flex-row gap-5 px-4 sm:px-10 md:px-20 lg:px-70 2xl:px-110 my-6">
          <div className="w-full sm:w-1/2">
            <Image
              src="/images/works/innovation/14.jpg"
              alt="innovation work"
              width={480}
              height={520}
              className="mx-auto w-full sm:w-80 md:w-100 h-80 sm:h-96 md:h-110 2xl:w-120 2xl:h-130 object-cover rounded-tl-3xl"
            />
            <p className="text-center font-semibold text-xl my-8">
              นำความรู้ด้านเทคโนโลยีมาสร้างสรรค์
              <br />
              ให้ตอบโจทย์และเกิดประโยชน์
              <br />
              อย่างแท้จริง
            </p>
          </div>
          <div className="w-full sm:w-1/2">
            <p className="text-center font-semibold text-xl my-8">
              เราใช้ความเชี่ยวชาญด้านเทคโนโลยี <br />
              และนวัตกรรมเพื่อสร้างผลลัพธ์ที่ <br />
              เป็นประโยชน์ต่อผู้คน
            </p>
            <Image
              src="/images/works/innovation/15.jpg"
              alt="innovation work"
              width={480}
              height={520}
              className="mx-auto w-full sm:w-80 md:w-100 h-80 sm:h-96 md:h-110 2xl:w-120 2xl:h-130 object-cover rounded-br-3xl"
            />
          </div>
        </div>

        {/* works */}
        <p className="text-center font-bold text-2xl mb-4">
          ผลงานจากความมุ่งมั่น
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 w-full">
          <div>
            <div className="relative w-full h-80 sm:h-96 lg:h-120">
              <Image
                src="/images/works/innovation/3.jpg"
                alt="innovation work"
                fill
                className="object-cover object-[65%_0%] 2xl:object-[80%_0%]"
              />
            </div>
            <p className="text-center text-xl font-semibold mt-3">
              นำเข้าหุ่นยนต์บริการ
            </p>
            <p className="text-center mb-3 px-2">
              เราได้นำเข้าหุ่นยนต์บริการจาก PUDU เพื่อเพิ่มระยะ ห่างของคนในช่วง
              Covid-19
            </p>
          </div>
          <div className="sm:border-l lg:border-r">
            <div className="relative w-full h-80 sm:h-96 lg:h-120">
              <Image
                src="/images/works/innovation/2.png"
                alt="innovation work"
                fill
                className="object-cover"
              />
            </div>
            <p className="text-center text-xl font-semibold mt-3">
              หุ่นยนต์เสริฟอาหาร
            </p>
            <p className="text-center px-2">
              ส่งมอบให้กับร้านค้าและร้านอาหารมากมาย
            </p>
          </div>
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="relative w-full h-80 sm:h-96 lg:h-120">
              <Image
                src="/images/works/innovation/1.jpg"
                alt="innovation work"
                fill
                className="object-cover"
              />
            </div>
            <p className="text-center text-xl font-semibold mt-3">
              หุ่นเสิร์ฟอาหารที่นิยมที่สุด
            </p>
            <p className="text-center px-2">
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
