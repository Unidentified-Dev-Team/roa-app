function TextWithIcon({
  icon,
  text,
  gradient,
}: {
  icon: string;
  text: string;
  gradient?: string; // Tailwind gradient classes
}) {
  return (
    <div className="flex flex-col lg:flex-row justify-center lg:justify-start items-center">
      {gradient ? (
        <div
          className={`w-14 h-14 lg:mr-4 bg-gradient-to-br ${gradient}`}
          style={{
            maskImage: `url(${icon})`,
            WebkitMaskImage: `url(${icon})`,
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
            maskSize: "contain",
            WebkitMaskSize: "contain",
            maskPosition: "center",
            WebkitMaskPosition: "center",
          }}
        />
      ) : (
<<<<<<< HEAD
        <Image
          src={icon}
          alt="icon"
          width={56}
          height={56}
          className="w-14 mr-4"
        />
=======
        <img src={icon} className="w-14 lg:mr-4" />
>>>>>>> 72b671393ff423880894a82931080201112a83fa
      )}
      <p>{text}</p>
    </div>
  );
}
import Image from "next/image";
export default function ContactPage() {
  return (
    <div className="px-4 lg:px-20 xl:px-50 mt-18 bg-gradient-to-b from-white via-[#007BFF]/15 to-white">
      <p className="text-center text-3xl font-bold mb-4">ติดต่อเรา</p>
      <p className="text-center mb-10 font-semibold">
        หากคุณต้องการสอบถามข้อมูลเพิ่มเติม แนะนำ ติชม
        หรือประสานงานกับหน่วยงานภายใน
        <br /> สามารถติดต่อเราได้ผ่านช่องทางดังต่อไปนี้
      </p>

      {/* google maps */}
      <div className="border rounded-3xl overflow-hidden">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3874.846754147866!2d100.56024757509087!3d13.788110086607539!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30e29910684eab73%3A0x139fda6022bcf981!2z4Lia4Lij4Li04Lip4Lix4LiXIOC5guC4o-C4iOC4meC5jOC4p-C4seC4kuC4meC5gOC4l-C4p-C4siDguIjguLPguIHguLHguJQ!5e0!3m2!1sen!2sth!4v1772124922931!5m2!1sen!2sth"
          className="w-full h-70 md:h-120 xl:h-160"
          // height="650"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
      <div className="lg:grid grid-cols-2 gap-20 w-full my-10">
        {/* images */}
        <div className="relative w-full h-full">
          <Image
            src="/images/mockupcontactimage.png"
            alt="contact mockup"
            fill
            className="object-cover"
          />
        </div>
        {/* infos */}
        <div className="my-auto">
          <p className="text-2xl font-semibold text-center xl:text-start mt-4 lg:mt-0">
            ที่ตั้งสำนักงาน
          </p>
          <p className="text-center xl:text-start">
            17 อาคารทเวนตี้เพลช ชั้นที่ 1 แขวงรัชดาภิเษก เขตดินแดง กรุงเทพมหานคร
            10400
          </p>
          <div className="grid grid-cols-2 md:px-40 lg:px-0 lg:flex lg:flex-col justify-center gap-3 mt-4">
            <TextWithIcon icon={"/images/facebook.png"} text={"ROA"} />
            <TextWithIcon icon={"/images/line.png"} text={"ID: 0719999"} />
            <TextWithIcon
              icon={"/images/unreadmail.svg"}
              text={"roa.co.th@gmail.com"}
              gradient="from-[#FEF7FF] via-[#007BFF] to-[#989499]"
            />
            <TextWithIcon
              icon={"/images/call.svg"}
              text={"02-096-6354"}
              gradient="from-[#FEF7FF] via-[#007BFF] to-[#989499]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
