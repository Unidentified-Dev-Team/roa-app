import { SectionHeader } from "@/components/header/sectionHeader/sectionHeader";
import { ImprovementPaymentsList } from "@/components/ImprovementPaymentsList";
import Link from "next/link";
import Image from "next/image";

// TODO: update content
export default function ConstructionPage() {
  return (
    <>
      <SectionHeader
        imageUrl="/images/courseImages/16.3.jpg"
        title="Management Accounting and Finace"
        imageStyle="translate-y-[-20%] 2xl:translate-y-[-35%]"
      />

      <div className="bg-linear-to-b from-white to-white via-[#007BFF]/15">
        <div className="mx-4 md:mx-10 lg:mx-20 xl:mx-40 my-10 bg-white rounded-lg shadow-md py-6">

          {/* About */}
          <div className="px-4 md:px-10 lg:px-20 mb-6">
            <p className="text-lg md:text-xl font-bold mb-4">เกี่ยวกับคอร์สนี้</p>
            <p className="text-sm md:text-base">
              คอร์สนี้ออกแบบมาเพื่อพัฒนาทักษะด้านการบริหารจัดการและการตัดสินใจทางธุรกิจอย่างเป็นระบบช่วยให้ผู้เรียน
              เข้าใจภาพรวมการทำงานขององค์กร การวางแผนเชิงกลยุทธ์
              และการจัดการข้อมูลสำคัญได้อย่างมั่นใจ เหมาะสำหรับผู้บริหาร
              เจ้าของกิจการ และผู้ที่ต้องการต่อยอดการทำงานให้มีประสิทธิภาพมากขึ้น
            </p>
          </div>

          <div className="border mx-4 md:mx-10 my-6"></div>

          {/* GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 px-4 md:px-10 lg:px-20">

            {/* LEFT */}
            <div className="md:border-r md:pr-6">
              <div className="flex items-center gap-4 mb-6">
                <Image src="/images/bulbandbook.png" alt="icon" width={40} height={40} />
                <p className="font-bold text-lg md:text-xl">สิ่งที่จะได้เรียนรู้</p>
              </div>

              {/* Responsive grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm md:text-base">
                <p>- Estimate</p>
                <p>- งบแสดงสถานะการเงิน</p>
                <p>- Organization</p>
                <p>- งบกำไรขาดทุน</p>
                <p>- Report Budget</p>
                <p>- TurnOver</p>
                <p>- S curve Progress</p>
                <p>- Sales Planning</p>
                <p>- KPI / OKRs</p>
                <p>- Purchacea</p>
                <p>- Achievement</p>
                <p>- Work Flow</p>
                <p>- Health Check</p>
                <p>- Crash Flow รายวัน - รายปี</p>
                <p>- Budget / Actual</p>
                <p>- TT , TR , LC , BG , BL , OD , LG</p>
              </div>
            </div>

            {/* RIGHT */}
            <div className="space-y-6">

              <div className="flex items-center gap-4">
                <Image src="/images/money.png" alt="money" width={40} height={40} />
                <p className="font-bold text-lg md:text-xl">
                  ราคาคอร์ส
                  <br />
                  <span className="font-normal text-sm md:text-base">
                    8,560 บาท (รวมภาษีแล้ว)
                  </span>
                </p>
              </div>

              <div className="flex items-center gap-4">
                <Image src="/images/chronometer.png" alt="time" width={40} height={40} />
                <p className="font-bold text-lg md:text-xl">
                  ระยะเวลาคอร์ส
                  <br />
                  <span className="font-normal text-sm md:text-base">
                    15 ชั่วโมง
                  </span>
                </p>
              </div>

              <div className="border my-4"></div>

              {/* BUTTON */}
              <Link
                href="/improvement"
                className="block text-center rounded-full w-full md:w-fit px-6 py-2 mx-auto border border-[#007BFF]"
              >
                ดูคอร์สอื่นๆ
              </Link>

              {/* CONTACT */}
              <div>
                <p className="text-center font-bold text-lg md:text-xl mb-3 mt-6">
                  สนใจคอร์สติดต่อ
                </p>

                <a
                  href="https://www.facebook.com/derek.cough"
                  target="_blank"
                  className="bg-[#1877F2] flex items-center justify-center rounded-full w-full md:w-[250px] mx-auto py-2"
                >
                  <Image
                    src="/images/facebook.png"
                    alt="facebook"
                    width={28}
                    height={28}
                    className="mr-3"
                  />
                  <p className="text-white text-sm md:text-lg">
                    Pathum Wat
                  </p>
                </a>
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