import { SectionHeader } from "@/components/header/sectionHeader/sectionHeader";
import Link from "next/link";

// TODO: update content
export default function ConstructionPage() {
  return (
    <>
      {/* header */}
      <SectionHeader
        imageUrl="/images/courseImages/16.3.png"
        title="Management Accounting and Finace"
        imageStyle="translate-y-[-770px]"
      />

      <div className="bg-linear-to-b from-white to-white via-[#007BFF]/15">
        <div className="mx-50 my-10 bg-white rounded-lg shadow-md py-4">
          <div className="px-20 mb-6">
            <p className="text-xl font-bold mb-4">เกี่ยวกับคอร์สนี้</p>
            <p>
              คอร์สนี้ออกแบบมาเพื่อพัฒนาทักษะด้านการบริหารจัดการและการตัดสินใจทางธุรกิจอย่างเป็นระบบช่วยให้ผู้เรียน
              เข้าใจภาพรวมการทำงานขององค์กร การวางแผนเชิงกลยุทธ์
              และการจัดการข้อมูลสำคัญได้อย่างมั่นใจ เหมาะสำหรับผู้บริหาร
              เจ้าของกิจการ
              และผู้ที่ต้องการต่อยอดการทำงานให้มีประสิทธิภาพและเป็นมืออาชีพมากขึ้น
            </p>
          </div>

          {/* horizontal line */}
          <div className="border mx-10"></div>

          <div className="grid grid-cols-2 px-20 mt-6">
            <div className="border-r">
              <div className="flex items-center gap-4 mb-6">
                <img src={"/images/bulbandbook.png"} className="size-12" />
                <p className="font-bold text-xl">สิ่งที่จะได้เรียนรู้</p>
              </div>
              <div className="grid grid-cols-2">
                <p className="font-semibold">-Estimate</p>
                <p className="font-semibold">-งบแสดงสถานะการเงิน</p>
                <p className="font-semibold">-Organization</p>
                <p className="font-semibold">-งบกำไรขาดทุน</p>
                <p className="font-semibold">-Report Budget</p>
                <p className="font-semibold">-TurnOver</p>
                <p className="font-semibold">-S curve Progress</p>
                <p className="font-semibold">-Sales Planning</p>
                <p className="font-semibold">-KPI/Okrs</p>
                <p className="font-semibold">-Purchacea</p>
                <p className="font-semibold">-Achievement</p>
                <p className="font-semibold">-Work Flow</p>
                <p className="font-semibold">-Health Check</p>
                <p className="font-semibold">-Crash Flow รายวัน - รายปี</p>
                <p className="font-semibold">-KPI. Sales Planning</p>
                <p className="font-semibold">-Budget / Actual</p>
                <p className="font-semibold">
                  -TT , TR , LC , BG , BL , OD , LG
                </p>
              </div>
            </div>

            <div>
              <div className="flex gap-4 pl-20 my-10">
                <img src={"/images/money.png"} className="size-12" />
                <p className="font-bold text-xl">
                  สิ่งที่จะได้เรียนรู้
                  <br />
                  <span className="font-normal">8,560 บาท (รวมภาษีแล้ว)</span>
                </p>
              </div>
              <div className="flex gap-4 pl-20 my-10">
                <img src={"/images/chronometer.png"} className="size-12" />
                <p className="font-bold text-xl">
                  สิ่งที่จะได้เรียนรู้
                  <br />
                  <span className="font-normal">15 ชั่วโมง</span>
                </p>
              </div>
              {/* horizontal line */}
              <div className="border mx-10"></div>
              <div>
                <p className="text-center font-bold text-xl mb-3 mt-6">
                  สนใจคอร์สติดต่อ
                </p>
                <a
                  className="bg-[#1877F2] flex items-center justify-center rounded-full border border-white mx-[130px] 2xl:mx-[240px] py-2"
                  href="https://www.facebook.com/derek.cough"
                  target="_blank"
                >
                  <img
                    src={"/images/facebook.png"}
                    className="size-9 mr-5 -translate-y-1"
                  />
                  <p className="text-white text-lg -translate-x-2">
                    Pathum Wat
                  </p>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex justify-center my-10">
        <Link
          href={"/improvement"}
          className="rounded-tr-3xl rounded-bl-3xl px-4 py-2 text-xl border-1 border-[#007BFF] font-medium bg-white text-center"
        >
          ดูคอร์สอื่นๆ
        </Link>
      </div>
    </>
  );
}
