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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 px-[200px]">
          <div className="text-center">
            <div className="relative w-full h-[350px]">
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
            <div className="relative w-full h-[350px]">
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
            <div className="relative w-full h-[350px]">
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

      {/* PARTNERS */}
      {/* <section className="w-full mt-2 bg-blue-50 py-1 px-4 text-center">
        <h2 className="text-xl font-bold mb-6">ผู้ร่วมสร้างคุณค่า</h2>
      </section>
      <section className="w-full mt-4 bg-white py-10 px-4 text-center">
        <div className="flex flex-wrap gap-6 justify-center items-center">
          <PartnerLogo src="/images/logos/3bbais.jgp" />
          <PartnerLogo src="/images/logos/suzukilogo.png" />
          <PartnerLogo src="/images/logos/aomsin.jpg" />
          <PartnerLogo src="/images/logos/okamoto.png" />
          <PartnerLogo src="/images/logos/redcross.jpg" />
          <PartnerLogo src="/images/logos/scb.png" />
          <PartnerLogo src="/images/logos/payathaihospital.jpg" />
        </div>
      </section> */}

      {/* <footer className="w-full bg-white border-t border-gray-300 mt-10"> */}
      {/* <div className="max-w-7xl mx-auto py-10 px-6 grid grid-cols-1 md:grid-cols-4 gap-10 text-center md:text-left"> */}
      {/* COLUMN 1 — LOGO + COMPANY INFO */}
      {/* <div className="flex flex-col items-center md:items-start"> */}
      {/* <div className="w-40 h-40 bg-blue-500 flex items-center justify-center text-black text-2xl font-bold rounded-md">
              โลโก้
            </div> */}
      {/* <h3 className="text-xl font-semibold mt-6">
              บริษัท โรจน์ วัฒนเวท จำกัด
            </h3> */}
      {/* <p className="text-sm text-gray-700 leading-6 mt-2">
              62/165 แขวง/ตำบล เขต/อำเภอ จังหวัด ตัวอย่าง
              <br />
              10400 ประเทศไทย
            </p> */}
      {/* </div> */}

      {/* COLUMN 2 — FOLLOW US */}
      {/* <div className="flex flex-col items-center md:items-start">
            <h3 className="font-bold text-xl">ติดต่อเรา Contact us</h3>
            <p className="font-semibold mt-6">ติดตามเรา</p>
            <p className="text-sm text-gray-500">Follow us</p>
            <div className="flex gap-4 mt-4">
              <div className="w-10 h-10 relative rounded-full overflow-hidden">
                <Image
                  src="/images/line.png"
                  alt="Line"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="w-10 h-10 relative rounded-full overflow-hidden">
                <Image
                  src="/images/facebook.png"
                  alt="Facebook"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div> */}

      {/* COLUMN 3 — PHONE */}
      {/* <div className="flex flex-col items-center md:items-start">
            <h3 className="font-bold text-xl">เบอร์โทรบริษัท</h3>
            <p className="text-sm text-gray-500">Phone</p>
            <p className="mt-3 text-gray-700 text-lg">02-096-6354</p>
          </div> */}

      {/* COLUMN 4 — EMAIL + TAX ID */}
      {/* <div className="flex flex-col items-center md:items-start">
            <h3 className="font-bold text-xl">อีเมล</h3>
            <p className="text-sm text-gray-500">Email</p>
            <p className="mt-2 text-gray-700 text-lg">pattalap@gmail.com</p>

            <h3 className="font-bold text-xl mt-6">เลขประจำตัวผู้เสียภาษี</h3>
            <p className="text-sm text-gray-500">Tax ID</p>
            <p className="mt-2 text-gray-700 text-lg">0655568001183</p>
          </div>
        </div> */}

      {/* BOTTOM BAR */}
      {/* <div className="w-full border-t py-4 text-center text-sm text-gray-600 flex flex-col md:flex-row justify-between items-center px-6">
          <p>© 2025 ROA | All Rights Reserved</p>
          <div className="flex gap-6 mt-2 md:mt-0 text-gray-700">
            <span className="cursor-pointer">Legal Info</span>
            <span>|</span>
            <span className="cursor-pointer">Cookies Policy</span>
          </div>
        </div>
      </footer> */}
    </main>
  );
}

/* Reusable Components */
function FeatureCard({ img, title }: { img: string; title: string }) {
  return (
    <div className="text-center">
      <div className="w-full h-100 2xl:h-150 relative mb-4 overflow-hidden rounded shadow">
        <Image src={img} alt={title} fill className="object-cover" />
      </div>
      <h3 className="font-semibold text-sm md:text-base leading-6">{title}</h3>
    </div>
  );
}

function PartnerLogo({ src }: { src: string }) {
  return (
    <div className="w-45 h-24 relative bg-white rounded ">
      <Image src={src} alt={src} fill className="object-contain" />
    </div>
  );
}
