import { SectionHeader } from "@/components/header/sectionHeader/sectionHeader";
import { ImprovementPaymentsList } from "@/components/ImprovementPaymentsList";
import Link from "next/link";
import Image from "next/image";
// TODO: update content
export default function ConstructionPage() {
  return (
    <>
      <SectionHeader
        imageUrl="/images/courseImages/16.1.jpg"
        title="สอนตั้งแต่เริ่มต้นจนถึงปิดงบสำหรับคนที่ยังไม่เป็นตั้งแต่เริ่ม"
        imageStyle="translate-y-[-30%] xl:translate-y-[-55%] 2xl:translate-y-[-55%]"
      />

      <div className="bg-linear-to-b from-white to-white via-[#007BFF]/15">
        <div className="mx-4 md:mx-10 lg:mx-20 xl:mx-40 my-10 bg-white rounded-lg shadow-md py-6">

          {/* About */}
          <div className="px-4 md:px-10 lg:px-20 mb-6">
            <p className="text-lg md:text-xl font-bold mb-4">เกี่ยวกับคอร์สนี้</p>
            <p className="text-sm md:text-base">
              คอร์สนี้จะช่วยเปลี่ยนงานบัญชีที่เคยยุ่งยากให้กลายเป็นเรื่องเข้าใจง่าย
              ด้วยการเรียนรู้ “เส้นทางของเงินและเอกสาร” ในธุรกิจตั้งแต่ต้นจนจบ
              ไปจนถึงขั้นตอนสำคัญอย่างการปิดงบและอ่านงบการเงิน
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm md:text-base">
                <p>- ลงบันทึกบัญชี PO, AP, OE, PS, PV</p>
                <p>- งบดุล</p>
                <p>- ลงบันทึกบัญชี PR, AR, SO, IV, RE</p>
                <p>- งบแสดงสถานะการเงิน</p>
                <p>- ต้นทุน ซื้อ-ขาย ค่าใช้จ่ายขาย</p>
                <p>- เอกสารและดีเทลประกอบงบ</p>
                <p>- งบทดลอง TB/BAL</p>
                <p>- ทรัพย์สินหนี้สินทุน</p>
                <p>- รายละเอียดประกอบงบทดลอง</p>
                <p>- ค่าใช้จ่ายบริหาร</p>
                <p>- ปิดบันทึกภาษีซื้อขายและภงด</p>
                <p>- GL / Reconcile</p>
                <p>- เดบิต เครดิต ของเส้นทางเอกสาร</p>
                <p>- งบกำไรขาดทุน</p>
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
                    4,815 บาท (รวมภาษีแล้ว)
                  </span>
                </p>
              </div>

              <div className="flex items-center gap-4">
                <Image src="/images/chronometer.png" alt="time" width={40} height={40} />
                <p className="font-bold text-lg md:text-xl">
                  ระยะเวลาคอร์ส
                  <br />
                  <span className="font-normal text-sm md:text-base">
                    9 ชั่วโมง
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