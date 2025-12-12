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
    <div className="flex items-center">
      {gradient ? (
        <div
          className={`w-14 h-14 mr-4 bg-gradient-to-br ${gradient}`}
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
        <img src={icon} className="w-14 mr-4" />
      )}
      <p>{text}</p>
    </div>
  );
}

export default function ContactPage() {
  return (
    <div className="px-50 mt-18 bg-gradient-to-b from-white via-[#007BFF]/15 to-white">
      <p className="text-center text-3xl font-bold mb-4">ติดต่อเรา</p>
      <p className="text-center mb-10 font-semibold">
        หากคุณต้องการสอบถามข้อมูลเพิ่มเติม แนะนำ ติชม
        หรือประสานงานกับหน่วยงานภายใน
        <br /> สามารถติดต่อเราได้ผ่านช่องทางดังต่อไปนี้
      </p>

      {/* google maps */}
      <div className="border rounded-3xl overflow-hidden">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d242.1817173392684!2d100.56075500656091!3d13.784450778020274!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1zNjIvMTY1IOC4reC4suC4hOC4suC4ozMg4LiL4Lit4LiiIOC4p-C4tOC4oOC4suC4p-C4lOC4tSA4IOC4luC4meC4meC4p-C4tOC4oOC4suC4p-C4lOC4tSDguJTguLTguJnguYHguJTguIcg4LmA4LiC4LiV4LiU4Li04LiZ4LmB4LiU4LiHIOC4geC4o-C4uOC4h-C5gOC4l-C4nuC4oeC4q-C4suC4meC4hOC4oyB8IOC4muC4o-C4tOC4qeC4seC4lyDguYLguKPguIjguJnguYzguKfguLHguJLguJnguYDguJfguKfguLIg4LiI4Liz4LiB4Lix4LiU!5e0!3m2!1sen!2sth!4v1763798242088!5m2!1sen!2sth"
          className="w-full"
          height="650"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>

      <div className="grid grid-cols-2 gap-20 w-full my-10">
        {/* images */}
        <img
          src="/images/mockupcontactimage.png"
          className="min-w-full h-full"
        />
        {/* infos */}
        <div className="my-auto">
          <p className="text-2xl">ที่ตั้งสำนักงาน</p>
          <p>
            62/165 3 สงเคราะห์ส่วนกลาง ชั้น 3 ซอยวิภาวดี 8 <br /> ถนนวิภาวดี Rd.
            ดินแดง
            <br /> กรุงเทพมหานคร ดินแดง ดินแดง กรุงเทพมหานคร 10400 ประเทศไทย
          </p>
          <div className="flex flex-col gap-3 mt-4">
            <TextWithIcon
              icon={"/images/facebook.png"}
              text={"บริษัทโรจน์วัฒนเทวาจำกัด"}
            />
            <TextWithIcon icon={"/images/line.png"} text={"@roa.ltd"} />

            <TextWithIcon
              icon={"/images/unreadmail.svg"}
              text={"roa@gmail.com"}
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
