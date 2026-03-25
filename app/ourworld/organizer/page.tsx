import { SectionHeader } from "@/components/header/sectionHeader/sectionHeader";
import Link from "next/link";
import Image from "next/image";

// TODO: update content
export default function ConstructionPage() {
  return (
    <>
      {/* header */}
      <SectionHeader
        imageUrl="/images/organizer.jpg"
        title="Organizer"
        description="ออแกไนซ์/งานเอ็กซิบิชัน/จำหน่ายพื้นที่ร้านค้า"
        imageStyle="translate-y-[-30%] xl:translate-y-[-45%]"
      />
 
      <div className="mt-10">
        <p className="text-center font-bold text-2xl">
          กลุ่มด้านเทคโนโลยีนวัตกรรม
        </p>
        <div className="mx-auto my-4 w-full max-w-[640px] border"></div>
        <p className="text-center px-4">
          เรานำความเชี่ยวชาญด้านพื้นที่จัดแสดงและนวัตกรรมงานเอ็กซิบิชั่นมาสร้างประสบการณ์ที่เป็นประโยชน์ต่อผู้ประกอบการและ
          <br className="hidden sm:block" />
          ผู้เข้าชม เพราะพื้นที่จะแข็งแรงและมีคุณค่าจริง
          ก็ต่อเมื่อช่วยยกระดับโอกาสทางธุรกิจและประสบการณ์ของผู้คน
        </p>
 
        {/* main content */}
        <div className="flex flex-col sm:flex-row gap-5 px-4 sm:px-10 md:px-20 lg:px-70 2xl:px-110 my-6">
          <div className="w-full sm:w-1/2">
            <Image
              src="/images/works/organizer/21.png"
              alt="organizer work"
              width={480}
              height={520}
              className="mx-auto w-full sm:w-80 md:w-100 h-80 sm:h-96 md:h-110 2xl:w-120 2xl:h-130 object-cover rounded-tl-3xl"
            />
            <p className="text-center font-semibold text-xl my-8">
              ออกแบบพื้นที่ขายและโซนจัดแสดง
              <br />
              ตอบโจทย์ทั้งฟังก์ชันและคุณค่า <br />
              เพื่อสร้างผลลัพธ์ที่ชัดเจน
            </p>
          </div>
          <div className="w-full sm:w-1/2">
            <p className="text-center font-semibold text-xl my-8">
              เรานำความเชี่ยวชาญด้านพื้นที่จัดแสดง <br />
              และนวัตกรรมงานเอ็กซิบิชัน <br />
              มาช่วยสร้างประสบการณ์ <br />
              ที่เป็นประโยชน์ต่อ
              <br />
              ผู้ประกอบการและผู้เข้าชม
              <br />
            </p>
            <Image
              src="/images/works/organizer/22.png"
              alt="organizer work"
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
                src="/images/works/organizer/ex1.jpg"
                alt="organizer work"
                fill
                className="object-cover"
              />
            </div>
            <p className="text-center text-xl font-semibold mt-3">
              ใส่ใจในทุกงาน
            </p>
            <p className="text-center mb-3 px-2">
              เราทุ่มเทและใส่ใจในทุกๆงานอีกทั้งเก็บทุกรายละเอียดให้ออกมาดีที่สุด
            </p>
          </div>
          <div className="sm:border-l lg:border-r">
            <div className="relative w-full h-80 sm:h-96 lg:h-120">
              <Image
                src="/images/works/organizer/ex2.jpg"
                alt="organizer work"
                fill
                className="object-cover"
              />
            </div>
            <p className="text-center text-xl font-semibold mt-3">
              พร้อมออกแบบและแนะนำ
            </p>
            <p className="text-center px-2">
              แนะนำและช่วยในการออกแบบตลอดการร่วมงานกับเรา
            </p>
          </div>
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="relative w-full h-80 sm:h-96 lg:h-120">
              <Image
                src="/images/works/organizer/ex3.jpg"
                alt="organizer work"
                fill
                className="object-cover"
              />
            </div>
            <p className="text-center text-xl font-semibold mt-3">
              รองรับทุกงาน exhibition
            </p>
            <p className="text-center px-2">
              พร้อมรับงานทุกประเภทตั้งแต่พื้นที่จำหน่ายร้านค้าจนถึงเอ็กซิบิชั่น
            </p>
          </div>
        </div>
        <div className="flex justify-center my-10">
          <Link
            href={"/workcredits?sec=organizer"}
            className="rounded-tr-3xl rounded-bl-3xl px-4 py-2 text-xl border-1 border-[#007BFF] font-medium bg-white text-center"
          >
            ชมพื้นที่แห่งผลงาน
          </Link>
        </div>
      </div>
    </>
  );
}
