import { SectionHeader } from "@/components/header/sectionHeader/sectionHeader";

// TODO: update content
export default function ConstructionPage() {
  return (
    <>
      {/* header */}
      <SectionHeader
        imageUrl="/images/organizer.png"
        title="Organizer"
        description="ออแกไนซ์/งานเอ็กซิบิชัน/จำหน่ายพื้นที่ร้านค้า"
      />

      <div className="mt-10">
        <p className="text-center font-bold text-2xl">
          กลุ่มด้านเทคโนโลยีนวัตกรรม
        </p>
        <div className="mx-auto my-4 w-160 border"></div>
        <p className="text-center">
          เรานำความเชี่ยวชาญด้านพื้นที่จัดแสดงและนวัตกรรมงานเอ็กซิบิชั่นมาสร้างประสบการณ์ที่เป็นประโยชน์ต่อผู้ประกอบการและ
          <br />
          ผู้เข้าชม เพราะพื้นที่จะแข็งแรงและมีคุณค่าจริง ก็ต่อเมื่อช่วยยกระดับโอกาสทางธุรกิจและประสบการณ์ของผู้คน
        </p>

        {/* main content */}
        <div className="flex px-70 2xl:px-110 my-6">
          <div className="w-1/2">
            <img
              src="/images/works/organizer/21.png"
              className="mx-auto w-100 h-110  2xl:w-120 2xl:h-130 object-cover rounded-tl-3xl"
            />
            <p className="text-center font-semibold text-xl my-8">
            ออกแบบพื้นที่ขายและโซนจัดแสดง<br />
              ตอบโจทย์ทั้งฟังก์ชันและคุณค่า <br />
              เพื่อสร้างผลลัพธ์ที่ชัดเจน
            </p>
          </div>
          <div className="w-1/2">
            <p className="text-center font-semibold text-xl my-8">
              เรานำความเชี่ยวชาญด้านพื้นที่จัดแสดง <br />
              และนวัตกรรมงานเอ็กซิบิชัน <br />
              มาช่วยสร้างประสบการณ์ <br />
              ที่เป็นประโยชน์ต่อ<br />
              ผู้ประกอบการและผู้เข้าชม<br />
            </p>
            <img
              src="/images/works/organizer/22.png"
              className="mx-auto w-100 h-110 2xl:w-120 2xl:h-130 object-cover rounded-br-3xl"
            />
          </div>
        </div>

        {/* works */}
        <p className="text-center font-bold text-2xl">ผลงานจากความมุ่งมั่น</p>
        <div className="grid grid-cols-3 w-full">
          <div>
            <img
              src="/images/works/organizer/ex1.jpg"
              className="w-full h-120 object-cover"
            />
            <p className="text-center text-xl font-semibold mt-3">
              หุ่นยนต์เสริฟอาหาร
            </p>
            <p className="text-center mb-3">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry.
            </p>
          </div>
          <div className="border-l border-r ">
            <img
              src="/images/works/organizer/ex2.jpg"
              className="w-full h-120 object-cover"
            />
            <p className="text-center text-xl font-semibold mt-3">
              หุ่นยนต์เสริฟอาหาร
            </p>
            <p className="text-center">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry.
            </p>
          </div>
          <div>
            <img
              src="/images/works/organizer/ex3.jpg"
              className="w-full h-120 object-cover"
            />
            <p className="text-center text-xl font-semibold mt-3">
              หุ่นยนต์เสริฟอาหาร
            </p>
            <p className="text-center">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
