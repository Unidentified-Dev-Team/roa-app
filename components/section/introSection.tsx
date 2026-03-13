import { MouseEventHandler } from "react";

interface IntroSectionProps {
  onClick: MouseEventHandler;
}

export function IntroSection({ onClick }: IntroSectionProps) {
  return (
    <div className="py-56 flex flex-col justify-center relative">
      {/* backgroun image */}
      <img
        className="w-full h-full z-0 absolute object-cover"
        src={"/images/introbackgroundimage.jpg"}
      />
      {/* background image shadow mask */}
      <div
        className={`w-full h-full absolute top-0 left-0 opacity-20 ring-2 bg-[#007BFF]/25 p-6 rounded-lg inset-shadow-md`}
      ></div>
      {/* texts */}
      <h1 className="text-center mx-auto text-2xl md:text-4xl pt-2 font-bold mb-2 bg-[#007BFF] text-transparent bg-clip-text z-20">
        ต้นทางของแรงบันดาลใจ
      </h1>
      <p className="text-center mb-4 text-sm md:text-lg font-semibold z-20 text-white px-6">
        บริษัท โรจน์วัฒนเทวา จำกัด (“บริษัท”) ได้ก่อตั้งในปี 2568
        จวบจนถึงปัจจุบัน ด้วยทุนจดจัดตั้งที่ 25,500,000
        ยี่สิบห้าล้านห้าแสนบาทถ้วน <br className="hidden xl:block" />{" "}
        ซึ่งก่อตั้งจากเด็กรุ่นใหม่ ในยุคที่มีความสามารถด้าน Digital Business and
        Inonovation โดยประสบการณ์ส่งมอบสืบทอดจากรุ่น{" "}
        <br className="hidden xl:block" />
        บรรพบุรุษที่มีประสบการณ์ด้านการวางแผนธุรกิจ Business Management
        <br className="hidden xl:block" />
        นวัตกรรมด้านสื่อโฆษณานวัตกรรมด้านการแพทย์
        นวัตกรรมด้านหุ่นยนต์นวัตกรรมพัฒนาด้านการเกษตรและสิ่งแวดล้อม
        <br className="hidden xl:block" />
        บริษัทได้พัฒนาบุคลากรและองค์กรเพื่อส่งมอบบริการและผลิตภัณฑ์ที่มีคุณภาพและประโยชน์อย่างไม่หยุดยั้ง
        <br className="hidden xl:block" />
        เพื่อตอบสนองต่อความต้องการของผู้บริโภค ผู้ใช้บริการ
        <br className="hidden xl:block" />
        อีกทั้งยังให้ทันต่อเทคโนโลยีที่เปลี่ยนแปลงไปอย่างรวดเร็ว
        และยังพร้อมเป็นเพื่อนคู่คิดด้านธุรกิจ
        <br className="hidden xl:block" />
        เพื่อเพิ่มและเสริมความแข็งแกร่ง
        รองรับความพร้อมที่จะก้าวไปสู่ยุคที่ต้องใช้ Digital Business and
        Inonovation
      </p>
      <p
        className="hidden md:block rounded-tr-3xl rounded-bl-3xl px-4 py-2 text-xl border-4 border-[#007BFF] font-medium mx-auto bg-white text-center z-20 cursor-pointer"
        onClick={onClick}
      >
        เราสร้างอะไร?
      </p>
    </div>
  );
}
