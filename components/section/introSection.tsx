import Link from "next/link";
import { CSSProperties } from "react";

export function IntroSection() {
  return (
    <div className="py-56 flex flex-col justify-center relative">
      {/* backgroun image */}
      <img
        className="w-full h-full z-0 absolute"
        src={"/images/introbackgroundimage.png"}
      />
      {/* background image shadow mask */}
      <div
        className={`w-full h-full absolute top-0 left-0 opacity-20 ring-2 bg-[#007BFF]/25 p-6 rounded-lg inset-shadow-md`}
      ></div>
      {/* texts */}
      <p className="text-center mx-auto text-4xl font-bold mb-2 bg-linear-to-r from-[#007BFF] via-[#D9D9D9] to-[#007BFF] text-transparent bg-clip-text z-20">
        ต้นทางของแรงบันดาลใจ
      </p>
      <p className="text-center mb-4 font-semibold z-20">
        บริษัท โรจน์วัฒนเทวา จำกัด (“บริษัท”) ได้ก่อตั้งในปี 2568
        จวบจนถึงปัจจุบัน ซึ่งก่อตั้งจากเด็กรุ่นใหม่ <br />
        ในยุคที่มีความสามารถด้าน Digital Business and Inonovation
        โดยประสบการณ์ส่งมอบสืบทอดจากรุ่น <br />
        บรรพบุรุษที่มีประสบการณ์ด้านการวางแผนธุรกิจ Business Management
        <br />
        นวัตกรรมด้านสื่อโฆษณานวัตกรรมด้านการแพทย์
        นวัตกรรมด้านหุ่นยนต์นวัตกรรมพัฒนาด้านการเกษตรและสิ่งแวดล้อม
        <br />
        บริษัทได้พัฒนาบุคลากรและองค์กรเพื่อส่งมอบบริการและผลิตภัณฑ์ที่มีคุณภาพและประโยชน์อย่างไม่หยุดยั้ง
        <br />
        เพื่อตอบสนองต่อความต้องการของผู้บริโภค ผู้ใช้บริการ
        <br />
        อีกทั้งยังให้ทันต่อเทคโนโลยีที่เปลี่ยนแปลงไปอย่างรวดเร็ว
        และยังพร้อมเป็นเพื่อนคู่คิดด้านธุรกิจ
        <br />
        เพื่อเพิ่มและเสริมความแข็งแกร่ง
        รองรับความพร้อมที่จะก้าวไปสู่ยุคที่ต้องใช้ Digital Business and
        Inonovation
      </p>
      <Link
        href={"/workcredits"}
        className="rounded-tr-3xl rounded-bl-3xl px-4 py-2 text-xl border-1 border-[#007BFF] font-medium mx-auto bg-white text-center z-20"
      >
        เราสร้างอะไร?
      </Link>
    </div>
  );
}

const containerStyles: CSSProperties = {
  backgroundImage: "url('/images/introbackgroundimage.png')",
  backgroundRepeat: "no-repeat",
  backgroundSize: "100% 100%",
};
