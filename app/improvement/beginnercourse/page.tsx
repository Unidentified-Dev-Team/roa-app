import { SectionHeader } from "@/components/header/sectionHeader/sectionHeader";
import { ImprovementPaymentsList } from "@/components/ImprovementPaymentsList";
import Link from "next/link";
import Image from "next/image";
import { BuyCourseButton } from "@/components/BuyCourseButton";
// TODO: update content
export default function ConstructionPage() {
  return (
    <>
      {/* header */}
      <SectionHeader
        imageUrl="/images/courseImages/16.1.jpg"
        title="สอนตั้งแต่เริ่มต้นจนถึงปิดงบสำหรับคนที่ยังไม่เป็นตั้งแต่เริ่ม"
        imageStyle="translate-y-[-30%] xl:translate-y-[-55%] 2xl:translate-y-[-55%]"
      />

      <div className="bg-linear-to-b from-white to-white via-[#007BFF]/15">
        <div className="mx-50 my-10 bg-white rounded-lg shadow-md py-4">
          <div className="px-20 mb-6">
            <p className="text-xl font-bold mb-4">เกี่ยวกับคอร์สนี้</p>
            <p>
              คอร์สนี้จะช่วยเปลี่ยนงานบัญชีที่เคยยุ่งยากให้กลายเป็นเรื่องเข้าใจง่าย
              ด้วยการเรียนรู้ “เส้นทางของเงินและเอกสาร”
              ในธุรกิจตั้งแต่ต้นจนจบไปจนถึงขั้นตอนสำคัญอย่างการปิดงบและอ่านงบการเงินเพื่อให้เห็นสถานะทางการเงิน
              ของธุรกิจได้อย่างชัดเจนและถูกต้อง
            </p>
          </div>

          {/* horizontal line */}
          <div className="border mx-10 my-6"></div>

          <div className="grid grid-cols-2 px-20">
            <div className="border-r">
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
              <div className="grid grid-cols-2">
                <p className="font-semibold my-1">
                  -ลงบันทึกบัญชี PO,AP,OE,PS,PV
                </p>
                <p className="font-semibold my-1">-งบดุล</p>
                <p className="font-semibold my-1">
                  -ลงบันทึกบัญชี PR,AR,SO,IV,RE
                </p>
                <p className="font-semibold my-1">-งบแสดงสถานะการเงิน</p>
                <p className="font-semibold my-1">
                  -ต้นทุน ซื้อ-ขาย ค่าใช้จ่ายขาย
                </p>
                <p className="font-semibold my-1">-เอกสารและดีเทลประกอบงบ</p>
                <p className="font-semibold my-1">-งบทดลอง TB/BAL</p>
                <p className="font-semibold my-1">-ทรัพย์สินหนี้สินทุน</p>
                <p className="font-semibold my-1">-รายละเอียดประกอบงบทดลอง</p>
                <p className="font-semibold my-1">-ค่าใช้จ่ายบริหาร</p>
                <p className="font-semibold my-1">
                  -ปิดบันทึกภาษีซื้อขายและภงด
                </p>
                <p className="font-semibold my-1">
                  -รู้และเข้าใจการ-กระทบยอด GL/Reconcile
                </p>
                <p className="font-semibold my-1">
                  -ลงบันทึกประจำวัน เดบิต เครดิต ของเส้นทางเอกสาร
                </p>
                <p className="font-semibold my-1">-งบกำไรขาดทุน</p>
              </div>
            </div>

            <div>
              <div className="flex gap-4 pl-20 my-10">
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
                  <span className="font-normal">4,815 บาท (รวมภาษีแล้ว) </span>
                </p>
              </div>
              <div className="flex gap-4 pl-20 my-10">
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
                  <span className="font-normal">9 ชั่วโมง</span>
                </p>
              </div>

              {/* horizontal line */}
              <div className="border mx-10"></div>
              <BuyCourseButton price={4815} />
              <div>
                <p className="text-center font-bold text-xl my-2">
                  ต้องสอบถามเพิ่มหรือดูคอร์สอื่นๆ ?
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
