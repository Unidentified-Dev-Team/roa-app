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
        imageUrl="/images/courseImages/16.4.jpg"
        title="สอนงาน การเงิน Finance Business"
        imageStyle="translate-y-[-50%] 2xl:translate-y-[-60%]"
      />

      <div className="bg-linear-to-b from-white to-white via-[#007BFF]/15">
        <div className="mx-50 my-10 bg-white rounded-lg shadow-md py-4">
          <div className="px-20 mb-6">
            <p className="text-xl font-bold mb-4">เกี่ยวกับคอร์สนี้</p>
            <p>
              การเรียนรู้แบบเฉพาะเจาะจงตามประเภทธุรกิจเพื่อให้เกิดประโยชน์สูงสุดในการนำไปปฏิบัติจริง
              เนื้อหาในหลักสูตรจะถูก
              ออกแบบและปรับเปลี่ยนให้สอดคล้องกับโครงสร้างธุรกิจของผู้เรียน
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
                  alt="bulb and book icon"
                  width={48}
                  height={48}
                />
=======
                <div className="rounded-full border-2 p-2">
                  <img src={"/images/bulbandbook.png"} className="size-12" />
                </div>{" "}
>>>>>>> 72b671393ff423880894a82931080201112a83fa
                <p className="font-bold text-xl">สิ่งที่จะได้เรียนรู้</p>
              </div>
              <div className="grid grid-cols-1">
                <p className="font-semibold my-1">-Estimate</p>
                <p className="font-semibold my-1">-Crash Flow รายวัน - รายปี</p>
                <p className="font-semibold my-1">-Report Budget</p>
                <p className="font-semibold my-1">-S curve Progress</p>
              </div>
              <div className="mt-10">
                <p className="font-bold text-xl">เงื่อนไข</p>
                <p className="font-semibold">
                  ต้องบอกประเภทธุรกิจที่คุณต้องการเรียน
                  (รับเหมา,นำเข้าและส่งออก) เป็นต้น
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
                </div>{" "}
>>>>>>> 72b671393ff423880894a82931080201112a83fa
                <p className="font-bold text-xl">
                  ราคาคอร์ส
                  <br />
                  <span className="font-normal">5,350 บาท (รวมภาษีแล้ว)</span>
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
                </div>{" "}
>>>>>>> 72b671393ff423880894a82931080201112a83fa
                <p className="font-bold text-xl">
                  ระยะเวลาคอร์ส
                  <br />
                  <span className="font-normal">6 ชั่วโมง</span>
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
                    className="mr-5 -translate-y-1"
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
