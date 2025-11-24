import { SectionHeader } from "@/components/header/sectionHeader/sectionHeader";

// TODO: update content
export default function ConstructionPage() {
  return (
    <>
      {/* header */}
      <SectionHeader
        imageUrl="/images/consultant.png"
        title="Consultant"
        description="งานด้านที่ปรึกษาด้านธุรกิจ"
      />

      <div className="mt-10">
        <p className="text-center font-bold text-2xl">
          กลุ่มด้านที่ปรึกษาด้านธุรกิจและบัญชีการเงิน
        </p>
        <div className="mx-auto my-4 w-160 border"></div>
        <p className="text-center">
          เราใช้ความเชี่ยวชาญด้านเทคโนโลยีและนวัตกรรมเพื่อสร้างผลลัพธ์ที่เป็นประโยชน์ต่อผู้คนและสิ่งแวดล้อม
          <br />
          เป้าหมายของเราไม่เพียงแค่สร้างโครงสร้างงที่แข็งแรงแต่ยังสร้าง "คุณค่า" ที่คงอยู่ในสังคมอย่างยั่งยืนเพราะเราเชื่อว่า
          <br />
          เทคโนโลยีจะมีความหมายก็ต่อเมื่อมันทำให้ชีวิตผู้คนดีขึ้น
        </p>

        {/* main content */}
        <div className="flex px-70 2xl:px-110 my-6">
          <div className="w-1/2">
            <img
              src="/images/works/consultant/19.png"
              className="mx-auto w-100 h-110  2xl:w-120 2xl:h-130 object-cover rounded-tl-3xl"
            />
            <p className="text-center font-semibold text-xl my-8">
              เราใช้ความเชี่ยวชาญด้านเทคโนโลยี
              <br />
              และนวัตกรรมเพื่อสร้างผลลัพธ์ที่
              <br />
              เป็นประโยชน์ต่อผู้คน 
            </p>
          </div>
          <div className="w-1/2">
            <p className="text-center font-semibold text-xl my-8">
              เราใช้ความเชี่ยวชาญด้านเทคโนโลยี <br />
              และนวัตกรรมเพื่อสร้างผลลัพธ์ที่ <br />
              เป็นประโยชน์ต่อผู้คน
            </p>
            <img
              src="/images/works/consultant/20.png"
              className="mx-auto w-100 h-110 2xl:w-120 2xl:h-130 object-cover rounded-br-3xl"
            />
          </div>
        </div>

        {/* works */}
        <p className="text-center font-bold text-2xl">ผลงานจากความมุ่งมั่น</p>
        <div className="grid grid-cols-3 w-full">
          <div>
            <img
              src="/images/works/consultant/con1.jpg"
              className="w-full h-120 object-cover"
            />
            <p className="text-center text-xl font-semibold mt-3">
              text
            </p>
            <p className="text-center mb-3">
              text
            </p>
          </div>
          <div className="border-l border-r ">
            <img
              src="/images/works/consultant/con2.jpg"
              className="w-full h-120 object-cover"
            />
            <p className="text-center text-xl font-semibold mt-3">
              text
            </p>
            <p className="text-center">
              text
            </p>
          </div>
          <div>
            <img
              src="/images/works/consultant/con3.jpg"
              className="w-full h-120 object-cover"
            />
            <p className="text-center text-xl font-semibold mt-3">
              text
            </p>
            <p className="text-center">
              text
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
