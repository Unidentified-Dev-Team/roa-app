export function BrochureSection() {
  return (
    <section className="brochure-section mt-16 px-4 lg:px-20 xl:px-50">
      <div className="flex justify-center items-center mb-4 ">
        <div className="w-[40px] md:w-[60px] border-t-2 border-black/50"></div>
        <h1 className="text-center mx-2 text-2xl md:text-3xl font-bold">
          ตอบโจทย์การแก้ปัญหาที่หลาย
        </h1>
        <div className="w-[40px] md:w-[60px] border-t-2 border-black/50"></div>
      </div>
      <p className="text-center font-semibold px-8 md:px-20 lg:px-72 mb-6">
        เราสามารถช่วยวางแผนและพัฒนาธุรกิจแบบครบวงจร ตั้งแต่ไอเดีย กลยุทธ์
        ระบบงาน การเงินและการบัญชี
        ไปจนถึงด้านเทคโนโลยีเพื่อให้ธุรกิจนั้นเติบโตอย่างเป็นระบบ
      </p>
      <img src={"/images/brochure.png"} className="w-full rounded-3xl" />
    </section>
  );
}
