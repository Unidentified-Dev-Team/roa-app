import { SectionHeader } from "@/components/header/sectionHeader/sectionHeader";
import Link from "next/link";
import Image from "next/image";

// TODO: update content
export default function ConstructionPage() {
  return (
    <>
      {/* header */}
      <SectionHeader
        imageUrl="/images/healthanddrink.jpg"
        title="Health Drink"
        description="เครื่องดื่มด้านสุขภาพและอาหารเพื่อสุขภาพ"
        imageStyle="translate-y-[-30%]"
      />

      <div className="mt-10">
        <p className="text-center font-bold text-2xl">
          กลุ่มด้านเครื่องดื่มและอาหารเพื่อสุขภาพ
        </p>
        <div className="mx-auto my-4 w-full max-w-[640px] border"></div>
        <p className="text-center px-4">
          เราคัดสรรวัตถุดิบจากเกษตรกรท้อถิ่นที่ปลูกด้วยวิธีธรรมชาติ
          <br />
          พร้อมพัฒนาสูตรอาหารและเครื่องดื่มอย่างพิธีพิถัน
          เพื่อสร้างผลิดภัณฑ์ที่ดีต่อสุขภาพ
          <br className="hidden sm:block" />
          และช่วยขับเคลื่อนความเป็นอยู่อย่างยั่งยืนทั้งต่อผู้บริโภคและขุมชนเกษตรกรไปพร้อมกัน
        </p>

        {/* main content */}
        <div className="flex flex-col sm:flex-row gap-5 px-4 sm:px-10 md:px-20 lg:px-70 2xl:px-110 my-6">
          <div className="w-full sm:w-1/2">
            <Image
              src="/images/works/healthdrink/23.png"
              alt="health drink"
              width={480}
              height={520}
              className="mx-auto w-full sm:w-80 md:w-100 h-80 sm:h-96 md:h-110 2xl:w-120 2xl:h-130 object-cover rounded-tl-3xl"
            />
            <p className="text-center font-semibold text-xl my-8">
              คัดสรรโกโก้คุณภาพดี
              <br />
              และนำเปลือกโกโก้มาพัฒนาเป็นชาที่ดื่มง่าย
              <br />
              และมีประโยชน์เพื่อสร้างสรรค์
              <br />
              เครื่องดื่มเพื่อสุขภาพที่ช่วยเติมเต็ม
              <br />
              ความสดชื่นและดีต่อร่างกายในทุกวัน
            </p>
          </div>
          <div className="w-full sm:w-1/2">
            <p className="text-center font-semibold text-xl my-8">
              เราใส่ใจคุณภาพของเครื่องดื่มเพื่อ <br />
              สุขภาพที่มีประโยชน์ ดื่มง่าย <br />
              และตอบโจทย์การดูแลร่างกาย <br />
              ในทุกวันของผู้บริโภค
            </p>
            <Image
              src="/images/works/healthdrink/24.png"
              alt="health drink"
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
                src="/images/works/healthdrink/drink1.jpg"
                alt="health drink"
                fill
                className="object-cover"
              />
            </div>
            <p className="text-center text-xl font-semibold mt-3">
              บูธขายโกโก้และชาเปลือกโกโก้
            </p>
            <p className="text-center mb-3 px-2">
              เราออกบูธตามงานต่างๆเพื่อเสริฟความสดใหม่ของโกโก้
              จากเกษตรกรไทยสู่ผู้คนมากมาย
            </p>
          </div>
          <div className="sm:border-l lg:border-r">
            <div className="relative w-full h-80 sm:h-96 lg:h-120">
              <Image
                src="/images/works/healthdrink/drink2.jpg"
                alt="health drink"
                fill
                className="object-cover"
              />
            </div>
            <p className="text-center text-xl font-semibold mt-3">
              ผลิตภัณฑ์โกโก้แท้ 100 %
            </p>
            <p className="text-center px-2">
              โกโก้และชาเปลือกโกโก้ของเราเป็นแบบเพียวไม่มีผสมนมน้ำตาล
              ปลูกและผลิตเองเหมาะกับคนรักสุขภาพทดแทนการดื่มกาแฟ
            </p>
          </div>
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="relative w-full h-80 sm:h-96 lg:h-120">
              <Image
                src="/images/works/healthdrink/drink3.jpg"
                alt="health drink"
                fill
                className="object-cover"
              />
            </div>
            <p className="text-center text-xl font-semibold mt-3">
              ได้รับความสนใจจากลูกค้า
            </p>
            <p className="text-center px-2">
              ฐานลูกค้ามากมายชื่นชอบและสนใจในผลิตภัณฑ์ของเรา
              และยังพร้อมสนับสนุนเกษตรกรไทย
            </p>
          </div>
        </div>
        <div className="flex justify-center my-10">
          <Link
            href={"/workcredits?sec=health"}
            className="rounded-tr-3xl rounded-bl-3xl px-4 py-2 text-xl border-1 border-[#007BFF] font-medium bg-white text-center"
          >
            ชมพื้นที่แห่งผลงาน
          </Link>
        </div>
      </div>
    </>
  );
}