import { SectionHeader } from "@/components/header/sectionHeader/sectionHeader";

export default function InnovationPage() {
  return (
    <>
      {/* header */}
      <SectionHeader
        imageUrl="/images/innovation.png"
        title="Innovation Check Up"
        description="กลุ่มด้านเทคโนโลยี นวัตกรรม"
      />

      <div className="mt-10">
        <p className="text-center font-bold text-2xl">
          กลุ่มด้านเทคโนโลยีนวัตกรรม
        </p>
        <div className="mx-auto my-4 w-160 border"></div>
        <p className="text-center">
          เราใช้ความเชี่ยวชาญด้านเทคโนโลยีและนวัตกรรมเพื่อสร้างผลลัพธ์ที่เป็นประโยชน์ต่อผู้คนและสิ่งแวดล้อมเป้าหมาย
          <br />
          ของเราไม่เพียงแค่สร้างโครงสร้างที่แข็งแรงแต่ยังสร้าง“คุณค่า”ที่คงอยู่ในสังคมอย่างยั่งยืนเพราะเราเชื่อว่าเทคโนโลยี
          <br />
          จะมีความหมายก็ต่อเมื่อมันทำให้ชีวิตผู้คนดีขึ้น
        </p>

        {/* main content */}
        <div className="flex px-70 2xl:px-110 my-12">
          <div className="w-1/2">
            <img
              src="/images/works/innovation/14.png"
              className="mx-auto w-100 h-110  2xl:w-120 2xl:h-130 object-cover rounded-tl-3xl"
            />
            <p className="text-center font-semibold text-xl my-8">
              นำความรู้ด้านเทคโนโลยีมาสร้างสรรค์
              <br />
              ให้ตอบโจทย์และเกิดประโยชน์
              <br />
              อย่างแท้จริง
            </p>
          </div>
          <div className="w-1/2">
            <p className="text-center font-semibold text-xl my-8">
              เราใช้ความเชี่ยวชาญด้านเทคโนโลยี <br />
              และนวัตกรรมเพื่อสร้างผลลัพธ์ที่ <br />
              เป็นประโยชน์ต่อผู้คน
            </p>
            <img
              src="/images/works/innovation/15.jpg"
              className="mx-auto w-100 h-110 2xl:w-120 2xl:h-130 object-cover rounded-br-3xl"
            />
          </div>
        </div>

        {/* works */}
        <p className="text-center font-bold text-2xl mb-6">
          ผลงานจากความมุ่งมั่น
        </p>
        <div className="grid grid-cols-3 w-full">
          <div>
            <img
              src="/images/works/innovation/3.png"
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
              src="/images/works/innovation/2.png"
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
              src="/images/works/innovation/1.png"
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
