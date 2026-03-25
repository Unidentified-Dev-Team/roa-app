import { SectionHeader } from "@/components/header/sectionHeader/sectionHeader";
import Link from "next/link";
import Image from "next/image";
// TODO: update content
export default function ConstructionPage() {
  return (
    <>
      {/* header */}
      <SectionHeader
        imageUrl="/images/construction.png"
        title="Construction"
        description="กลุ่มผู้รับเหมาและการก่อสร้าง"
        imageStyle="translate-y-[-30%] xl:translate-y-[-40%]"
      />
 
      <div className="mt-10">
        <p className="text-center font-bold text-2xl">
          กลุ่มผู้รับเหมาและการก่อสร้าง
        </p>
        <div className="mx-auto my-4 w-full max-w-[640px] border"></div>
        <p className="text-center px-4">
          เรามุ่งมั่นพัฒนาโครงการด้วยการวางแผนที่ละเอียดและแม่นยำ
          <br className="hidden sm:block" />
          ควบคู่ไปกับมาตรฐานงานก่อสร้างที่เชื่อถือได้ทุกขั้นตอน
          เพื่อส่งมอบโครงสร้างที่แข็งแรง ปลอดภัย
          <br className="hidden sm:block" />
          และตอบสนองความต้องการของชุมชน พร้อมสร้างประโยชน์อย่างยั่งยืนในระยะยาว
        </p>
 
        {/* main content */}
        <div className="flex flex-col sm:flex-row gap-5 px-4 sm:px-10 md:px-20 lg:px-70 2xl:px-110 my-6">
          <div className="w-full sm:w-1/2">
            <Image
              src="/images/works/construction/17.jpg"
              alt="construction work"
              width={480}
              height={520}
              className="mx-auto w-full sm:w-80 md:w-100 h-80 sm:h-96 md:h-110 2xl:w-120 2xl:h-130 object-cover rounded-tl-3xl"
            />
            <p className="text-center font-semibold text-xl my-8">
              มุ่งมั่นพัฒนาโครงการด้วยทีมงานมืออาชีพ
              <br />
              และเพื่อส่งมอบผลงาน
              <br />
              ที่มีประสิทธิภาพ
            </p>
          </div>
          <div className="w-full sm:w-1/2">
            <p className="text-center font-semibold text-xl my-8">
              ผสานความเชี่ยวชาญ <br />
              ด้านวิศวกรรมและการออกแบบ
              <br />
              เพื่อสร้างโครงสร้างที่แม่นยำและตอบโจทย์ <br />
              ทุกความต้องการ
            </p>
            <Image
              src="/images/works/construction/18.jpg"
              alt="construction work"
              width={480}
              height={520}
              className="mx-auto w-full sm:w-80 md:w-100 h-80 sm:h-96 md:h-110 2xl:w-120 2xl:h-130 object-cover rounded-br-3xl"
            />
          </div>
        </div>
 
        {/* works */}
        {/* <p className="text-center font-bold text-2xl">ผลงานจากความมุ่งมั่น</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 w-full">
          <div>
            <img
              src="/images/works/construction/"
              className="w-full h-80 sm:h-96 lg:h-120 object-cover"
            />
            <p className="text-center text-xl font-semibold mt-3">
              หุ่นยนต์เสริฟอาหาร รอรูปตัวอย่าง
            </p>
            <p className="text-center mb-3 px-2">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry.
            </p>
          </div>
          <div className="sm:border-l lg:border-r">
            <img
              src="/images/works/construction"
              className="w-full h-80 sm:h-96 lg:h-120 object-cover"
            />
            <p className="text-center text-xl font-semibold mt-3">
              หุ่นยนต์เสริฟอาหาร รอรูปตัวอย่าง
            </p>
            <p className="text-center px-2">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry.
            </p>
          </div>
          <div className="sm:col-span-2 lg:col-span-1">
            <img
              src="/images/works/construction"
              className="w-full h-80 sm:h-96 lg:h-120 object-cover"
            />
            <p className="text-center text-xl font-semibold mt-3">
              หุ่นยนต์เสริฟอาหาร รอรูปตัวอย่าง
            </p>
            <p className="text-center px-2">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry.
            </p>
          </div>
        </div> */}
 
        <div className="flex justify-center my-10">
          <Link
            href={"/workcredits?sec=construction"}
            className="rounded-tr-3xl rounded-bl-3xl px-4 py-2 text-xl border-1 border-[#007BFF] font-medium bg-white text-center"
          >
            ชมพื้นที่แห่งผลงาน
          </Link>
        </div>
      </div>
    </>
  );
}