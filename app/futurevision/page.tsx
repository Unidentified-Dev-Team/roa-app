import Image from "next/image";

export default function FutureVisionPage() {
  return (
    <main className="w-full font-sans text-gray-800">
      {/* TITLE HEADER */}
      <section className="w-full text-center py-6 border-b bg-white">
        <div className="flex justify-center items-center mt-16 mb-4">
          <div className="w-[60px] border-t-2 border-black/50"></div>
          <p className="mx-3 text-3xl font-bold">มุมมองต่ออนาคต</p>
          <div className="w-[60px] border-t-2 border-black/50"></div>
        </div>
      </section>

      {/* HERO IMAGE */}
      <section className="relative w-full h-[380px] md:h-[480px]">
        <Image
          src="/images/intothefuture/futurebg.jpg"
          alt="future vision"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 flex items-center justify-center px-4">
          <h2 className="text-white text-xl md:text-3xl font-bold text-center drop-shadow-lg">
            มองไกลกว่าความสำเร็จ สร้างสรรค์อนาคตด้วยวิสัยทัศน์แห่งการเปลี่ยนแปลง
          </h2>
        </div>
      </section>

      {/* PURPOSE SECTION */}
      <section className="w-full py-12">
        <p className="text-2xl text-center font-extrabold">
          จุดมุ่งหมายทางธุรกิจ
        </p>
        <p className="mt-4 text-center font-semibold text-gray-700 leading-6 max-w-3xl mx-auto">
          ให้บริการและคุณภาพต่อการเรียนรู้ เพิ่มพูนมูลค่าธุรกิจ
          สร้างประโยชน์ต่อสังคมทรัพยากรและสิ่งแวดล้อม อย่างคุ้มค่า
          เพิ่มคุณภาพต่อชีวิต ด้วยประสิทธิภาพด้านเทคโนโลยี
          เชิงดิจิทัลอย่างสร้างสรรค์ ตั้งแต่การพัฒนานวัตกรรม การประยุกต์ใช้ AI
          ไปจนถึงการนำผลิตภัณฑ์และบริการส่งมอบ
        </p>

        {/* 3 FEATURE CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mt-12 px-[200px]">
          <div className="text-center">
            <div className="relative w-full h-130">
              <Image
                src="/images/intothefuture/future1.jpg"
                alt="future1"
                fill
                className="object-cover rounded-lg"
              />
            </div>
            <p className="mt-4 text-lg font-medium">
              เป็นผู้นำด้านการเปลี่ยนแปลง
            </p>
          </div>

          <div className="text-center">
            <div className="relative w-full h-130">
              <Image
                src="/images/intothefuture/future2.jpg"
                alt="future2"
                fill
                className="object-cover rounded-lg"
              />
            </div>
            <p className="mt-4 text-lg font-medium">
              เป็นผู้พัฒนาไอเดียสู่ต้นแบบความเลิศล้ำ
            </p>
          </div>

          <div className="text-center">
            <div className="relative w-full h-130">
              <Image
                src="/images/intothefuture/future3.jpg"
                alt="future3"
                fill
                className="object-cover rounded-lg"
              />
            </div>
            <p className="mt-4 text-lg font-medium">
              เป็นผู้นำด้าน Innovation Digital Mindset
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
