import { SectionHeader } from "@/components/header/sectionHeader/sectionHeader";
import { ImprovementPaymentsList } from "@/components/ImprovementPaymentsList";
import Link from "next/link";
import Image from "next/image";
import { BuyCourseButton } from "@/components/BuyCourseButton";
// TODO: update content
export default function ConstructionPage() {
  return (
    <>
      <SectionHeader
        imageUrl="/images/courseImages/16.4.jpg"
        title="สอนงาน การเงิน Finance Business"
        imageStyle="object-[0%_70%]"
      />

      <div className="bg-linear-to-b from-white to-white via-[#007BFF]/15">
        <div className="mx-4 md:mx-10 lg:mx-20 xl:mx-40 my-10 bg-white rounded-lg shadow-md py-6">
          {/* About */}
          <div className="px-4 md:px-10 lg:px-20 mb-6">
            <p className="text-lg md:text-xl font-bold mb-4">
              เกี่ยวกับคอร์สนี้
            </p>
            <p className="text-sm md:text-base">
              การเรียนรู้แบบเฉพาะเจาะจงตามประเภทธุรกิจเพื่อให้เกิดประโยชน์สูงสุดในการนำไปปฏิบัติจริง
              เนื้อหาในหลักสูตรจะถูกออกแบบและปรับเปลี่ยนให้สอดคล้องกับโครงสร้างธุรกิจของผู้เรียน
            </p>
          </div>

          <div className="border mx-4 md:mx-10 my-6"></div>

          {/* GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 px-4 md:px-10 lg:px-20">
            {/* LEFT */}
            <div className="md:border-r md:pr-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="rounded-full border-2 p-2">
                  <Image
                    src="/images/bulbandbook.png"
                    alt="bulb and book"
                    width={48}
                    height={48}
                  />
                </div>
                <p className="font-bold text-xl">สิ่งที่จะได้เรียนรู้</p>
              </div>

              <div className="space-y-2 text-sm md:text-base">
                <p>- Estimate</p>
                <p>- Crash Flow รายวัน - รายปี</p>
                <p>- Report Budget</p>
                <p>- S curve Progress</p>
              </div>

              <div className="mt-8">
                <p className="font-bold text-lg md:text-xl">เงื่อนไข</p>
                <p className="font-semibold text-sm md:text-base">
                  ต้องบอกประเภทธุรกิจที่คุณต้องการเรียน
                  (รับเหมา,นำเข้าและส่งออก)
                </p>
              </div>
            </div>

            <div>
              <div className="flex gap-4 pl-3 lg:pl-14 xl:pl-20 my-10">
                <div className="rounded-full border-2 p-2">
                  <Image
                    src="/images/money.png"
                    alt="money icon"
                    width={48}
                    height={48}
                  />
                </div>
                <p className="font-bold text-xl">
                  ราคาคอร์ส
                  <br />
                  <span className="font-normal text-sm md:text-base">
                    5,350 บาท (รวมภาษีแล้ว)
                  </span>
                </p>
              </div>
              <div className="flex gap-4 pl-3 lg:pl-14 xl:pl-20 my-10">
                <div className="rounded-full border-2 p-2">
                  <Image
                    src="/images/chronometer.png"
                    alt="chronometer icon"
                    width={48}
                    height={48}
                  />
                </div>
                <p className="font-bold text-xl">
                  ระยะเวลาคอร์ส
                  <br />
                  <span className="font-normal text-sm md:text-base">
                    6 ชั่วโมง
                  </span>
                </p>
              </div>

              {/* horizontal line */}
              <div className="border mx-10"></div>
              <BuyCourseButton price={5350} />
              <div>
                <p className="text-center font-bold text-xl my-2">
                  ต้องการสอบถามเพิ่มหรือดูคอร์สอื่นๆ ?
                </p>
                <div className="flex gap-2 items-center justify-center">
                  <a
                    className="bg-[#1877F2] flex items-center justify-center rounded-full border border-white w-50 py-2"
                    href="https://www.facebook.com/derek.cough"
                    target="_blank"
                  >
                    <Image
                      src="/images/facebook.png"
                      alt="facebook icon"
                      width={36}
                      height={36}
                      className="size-9 mr-5 -translate-y-1"
                    />
                    <p className="text-white text-lg -translate-x-2">
                      Pathum Wat
                    </p>
                  </a>
                  <div className="inline-block h-9 w-px bg-black"></div>
                  <Link
                    className=" flex items-center justify-center rounded-full w-40 py-2 text-lg border border-[#007BFF]"
                    href={"/improvement"}
                  >
                    ดูคอร์สอื่นๆ
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="border mx-4 md:mx-10 my-6"></div>

          {/* Payments */}
          <div className="px-4 md:px-10 lg:px-20">
            <ImprovementPaymentsList />
          </div>
        </div>
      </div>
    </>
  );
}
