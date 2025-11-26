import { SectionHeader } from "@/components/header/sectionHeader/sectionHeader";

// TODO: update content
export default function ConstructionPage() {
  return (
    <>
      {/* header */}
      <SectionHeader
        imageUrl="/images/healthanddrink.png"
        title="Health Drink"
        description="เครื่องดื่มด้านสุขภาพและอาหารเพื่อสุขภาพ"
      />

      <div className="mt-10">
        <p className="text-center font-bold text-2xl">
          กลุ่มด้านเครื่องดื่มและอาหารเพื่อสุขภาพ
        </p>
        <div className="mx-auto my-4 w-160 border"></div>
        <p className="text-center">
          เราคัดสรรวัตถุดิบจากเกษตรกรท้อถิ่นที่ปลูกด้วยวิธีธรรมชาติ
          <br />
          พร้อมพัฒนาสูตรอาหารและเครื่องดื่มอย่างพิธีพิถัน เพื่อสร้างผลิดภัณฑ์ที่ดีต่อสุขภาพ
          <br />
          และช่วยขับเคลื่อนความเป็นอยู่อย่างยั่งยืนทั้งต่อผู้บริโภคและขุมชนเกษตรกรไปพร้อมกัน
        </p>

        {/* main content */}
        <div className="flex px-70 2xl:px-110 my-6">
          <div className="w-1/2">
            <img
              src="/images/works/works/healthdrink/"
              className="mx-auto w-100 h-110  2xl:w-120 2xl:h-130 object-cover rounded-tl-3xl"
            />
            <p className="text-center font-semibold text-xl my-8">
              คัดสรรโกโก้คุณภาพดี
              <br />
              และนำเปลือกโกโก้มาพัฒนาเป็นชาที่ดื่มง่าย
              <br />
              และมีประโยชน์เพื่อสร้างสรรค์
              <br />
              เครื่องดื่มเพื่อสุขภาพที่ช่วยเติมเต็ม
              <br />
              ความสดชื่นและดีต่อร่างกายในทุกวัน
            </p>
          </div>
          <div className="w-1/2">
            <p className="text-center font-semibold text-xl my-8">
              เราใส่ใจคุณภาพของเครื่องดื่มเพื่อ <br />
              สุขภาพที่มีประโยชน์ ดื่มง่าย <br />
              และตอบโจทย์การดูแลร่างกาย <br />
              ในทุกวันของผู้บริโภค
            </p>
            <img
              src="/images/works/healthdrink/"
              className="mx-auto w-100 h-110 2xl:w-120 2xl:h-130 object-cover rounded-br-3xl"
            />
          </div>
        </div>

        {/* works */}
        <p className="text-center font-bold text-2xl">ผลงานจากความมุ่งมั่น</p>
        <div className="grid grid-cols-3 w-full">
          <div>
            <img
              src="/images/works/healthdrink/"
              className="w-full h-120 object-cover"
            />
            <p className="text-center text-xl font-semibold mt-3">
              หุ่นยนต์เสริฟอาหาร รอรูปตัวอย่าง
            </p>
            <p className="text-center mb-3">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry.
            </p>
          </div>
          <div className="border-l border-r ">
            <img
              src="/images/works/healthdrink"
              className="w-full h-120 object-cover"
            />
            <p className="text-center text-xl font-semibold mt-3">
              หุ่นยนต์เสริฟอาหาร รอรูปตัวอย่าง
            </p>
            <p className="text-center">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry.
            </p>
          </div>
          <div>
            <img
              src="/images/works/innovation/1.png"
              className="w-full h-120 object-cover"
            />
            <p className="text-center text-xl font-semibold mt-3">
              อุปกรณ์ทางการแพทย์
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
