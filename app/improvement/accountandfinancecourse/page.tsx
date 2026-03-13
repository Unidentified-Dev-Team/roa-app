import { SectionHeader } from "@/components/header/sectionHeader/sectionHeader";
import { ImprovementPaymentsList } from "@/components/ImprovementPaymentsList";
import Link from "next/link";
import Image from "next/image";

// TODO: update content
export default function ConstructionPage() {
  return (
    <>
      {/* header */}
      <SectionHeader
        imageUrl="/images/courseImages/16.3.jpg"
        title="Management Accounting and Finace"
        imageStyle="translate-y-[-20%] 2xl:translate-y-[-35%]"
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
          <div className="border mx-10 my-6"></div>

          <div className="grid grid-cols-2 px-20">
            <div className="border-r">
              <div className="flex items-center gap-4 mb-6">
<<<<<<< HEAD
                <Image
                  src="/images/bulbandbook.png"
                  alt="bulb and book"
                  width={48}
                  height={48}
                />
=======
                <div className="rounded-full border-2 p-2">
                  <img src={"/images/bulbandbook.png"} className="size-12" />
                </div>
>>>>>>> 72b671393ff423880894a82931080201112a83fa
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
<<<<<<< HEAD
                <Image
                  src="/images/money.png"
                  alt="money icon"
                  width={48}
                  height={48}
                />
=======
                <div className="rounded-full border-2 p-2">
                  <img src={"/images/money.png"} className="size-12" />
                </div>
>>>>>>> 72b671393ff423880894a82931080201112a83fa
                <p className="font-bold text-xl">
                  ราคาคอร์ส
                  <br />
                  <span className="font-normal">8,560 บาท (รวมภาษีแล้ว)</span>
                </p>
              </div>
              <div className="flex gap-4 pl-20 my-10">
<<<<<<< HEAD
                <Image
                  src="/images/chronometer.png"
                  alt="chronometer icon"
                  width={48}
                  height={48}
                />
=======
                <div className="rounded-full border-2 p-2">
                  <img src={"/images/chronometer.png"} className="size-12" />
                </div>
>>>>>>> 72b671393ff423880894a82931080201112a83fa
                <p className="font-bold text-xl">
                  ระยะเวลาคอร์ส
                  <br />
                  <span className="font-normal">15 ชั่วโมง</span>
                </p>
              </div>

              {/* horizontal line */}
              <div className="border mx-10"></div>
              <Link
                className=" flex items-center mt-6 justify-center rounded-full w-[10vw] mx-auto py-2 text-lg border border-[#007BFF]"
                href={"/improvement"}
              >
                ดูคอร์สอื่นๆ
              </Link>
              <div>
                <p className="text-center font-bold text-xl mb-3 mt-6">
                  สนใจคอร์สติดต่อ
                </p>
                <a
                  className="bg-[#1877F2] flex items-center justify-center rounded-full border border-white w-[15vw] mb-4 mx-auto py-2"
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
              </div>
            </div>
          </div>
          {/* horizontal line */}
          <div className="border mx-10 my-6"></div>
          {/* Payments */}
          <div className="col-span-2 px-20">
            <ImprovementPaymentsList />
          </div>
        </div>
      </div>
    </>
  );
}
