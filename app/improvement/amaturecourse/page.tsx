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
        imageUrl="/images/courseImages/16.2.jpg"
        title="หัวข้อปิดงบ สำหรับคนทำเป็นจนถึง GL/Reconcile"
        imageStyle="translate-y-[-40%] 2xl:translate-y-[-40%]"
      />

      <div className="bg-linear-to-b from-white to-white via-[#007BFF]/15">
        <div className="mx-50 my-10 bg-white rounded-lg shadow-md py-4">
          <div className="px-20 mb-6">
            <p className="text-xl font-bold mb-4">เกี่ยวกับคอร์สนี้</p>
            <p>
              คอร์สนี้ออกแบบมาให้ตรงกับประเภทธุรกิจของคุณจริงๆเพื่อให้สามารถนำความรู้ไปใช้ได้ทันที
              เนื้อหาถูกปรับให้เข้ากับการสร้างโครงสร้างธุรกิจของผู้เรียนครอบคลุมตั้งแต่การจัดทำงบประมาณการจัดการบัญชี
              การเงินที่จำเป็นไปจนถึงการเตรียมเอกสารประกอบงบอย่างครบถ้วนเพื่อให้คุณมีเครื่องมือในการบริหารกิจการได้อย่างมีประสิทธิภาพมากที่สุด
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
                <p className="font-semibold my-1">-งบทดลอง TB/BAL</p>
                <p className="font-semibold my-1">-ค่าใช้จ่ายขาย</p>
                <p className="font-semibold my-1">-รายละเอียดประกอบงบทดลอง</p>
                <p className="font-semibold my-1">
                  -ทรัพย์สินค่าเสื่อมหนี้สินทุน
                </p>
                <p className="font-semibold my-1">-งบกำไรขาดทุน</p>
                <p className="font-semibold my-1">
                  -ปิดบันทึกภาษีซื้อขายและ ภงด
                </p>
                <p className="font-semibold my-1">-ต้นทุนซื้อและขาย</p>
                <p className="font-semibold my-1">-งบแสดงสถานะการเงิน</p>
                <p className="font-semibold my-1">-ค่าใช้จ่ายบริหาร</p>
                <p className="font-semibold my-1">-งบดุล</p>
                <p className="font-semibold my-1">
                  -ทรัพย์สินค่าเสื่อมหนี้สินทุน
                </p>
                <p className="font-semibold my-1">-เอกสารและดีเทลประกอบงบ</p>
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
                  <span className="font-normal">3,210 บาท (รวมภาษีแล้ว) </span>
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
                  <span className="font-normal">6 ชั่วโมง</span>
                </p>
              </div>
              {/* horizontal line */}
              <div className="border mx-10"></div>
              <BuyCourseButton price={3210} />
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
