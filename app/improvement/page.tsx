import Link from "next/link";

export default function ImprovementPage() {
  const courses = [
    {
      title: "Management",
      subTitle: "Accounting and Finace",
      duration: 15,
      descriptions: [
        "-ด้านบริหารงาน,ผู้จัดการบัญชี,การเงินทั้งระบบ",
        "-Crash Flow รายวัน - รายปี",
        "-Report Budget",
        "-S curve Progress",
        "-KPI/Okrs",
        "-TurnOver",
        "-และอีก 10 เรื่องที่คุณต้องรู้",
      ],
      imageUrl: "/images/courseImages/16.3.png",
      customCss: "bg-[#FFAC9A]",
      link: "/improvement/accountandfinancecourse",
    },
    {
      title: "สอนตั้งแต่เริ่มต้นจนถึงปิดงบ",
      subTitle: "สำหรับคนที่ยังไม่เป็นตั้งแต่เริ่ม",
      duration: 9,
      descriptions: [
        "-ลงบันทึกบัญชี PO,AP,OE,PS,PV",
        "-ลงบันทึกบัญชี PR,AR,SO,IV,RE",
        "-ลงบันทึกประจำวัน เดบิต , เครดิตร ของเส้นทางเอกสาร",
        "-กระทบยอด GL-Reconcile",
        "-งบทดลอง TB/BAL",
        "-งบกำไรขาดทุน",
        "-และอีก 8 สิ่งที่คุณต้องรู้",
      ],
      imageUrl: "/images/courseImages/16.1.png",
      customCss: "bg-[#A8FFB2]",
      link: "/improvement/beginnercourse",
    },
    {
      title: "สอนงาน การเงิน",
      subTitle: "Finance Business",
      duration: 8,
      descriptions: [
        "-Estimate",
        "-Crash Flow รายวัน - รายปี",
        "-Report Budget",
        "-S-curve progress",
        "-งานธนาคาร/เดินบัญชีเช็ค/ติดตามยอด",
        "-และอีกหลายเรื่องที่คุณต้องรู้",
      ],
      imageUrl: "/images/courseImages/16.4.png",
      customCss: "bg-[#FFA9DD]",
      link: "/improvement/financeandbusinesscourse",
    },
    {
      title: "หัวข้อปิดงบ สำหรับคนทำเป็น",
      subTitle: "งาน GL/Reconcile",
      duration: 6,
      descriptions: [
        "-งบทดลอง TB/BAL",
        "-กระทบยอด GL",
        "-รายงานต่างๆ",
        "-งบกำไรขาดทุน",
        "-งบดุล",
        "-และอีก 3 สิ่งที่คุณต้องรู้",
      ],
      imageUrl: "/images/courseImages/16.2.png",
      customCss: "bg-[#73F3FF]",
      link: "/improvement/amaturecourse",
    },
  ];

  return (
    <div className="bg-gradient-to-b from-white via-[#007BFF]/15 to-white ">
      {/* header */}
      <div className="flex justify-center items-center mt-16 mb-4">
        <div className="w-[60px] border-t-2 border-black/50"></div>
        <p className="mx-3 text-3xl font-bold">มุมมองต่ออนาคต</p>
        <div className="w-[60px] border-t-2 border-black/50"></div>
      </div>

      {/* header description */}
      <p className="text-center font-semibold mb-6">
        พัฒนาศักยภาพด้านบัญชีและการปิดงบอย่างมืออาชีพ
        <br />
        คอร์สเหล่านี้จะช่วยเสริมพื้นฐานและทักษะที่จำเป็น
        ตั้งแต่การจัดทำบัญชีอย่างถูกต้อง ไปจนถึงการปิดงบอย่างเป็นระบบ
        <br />
        พร้อมคำแนะนำจากผู้เชี่ยวชาญ
        เพื่อให้คุณทำงานได้อย่างมั่นใจและมีประสิทธิภาพยิ่งขึ้น
      </p>

      {/* course grid */}
      <div className="grid grid-cols-2 gap-3 px-75 2xl:px-120">
        {courses.map(
          (
            {
              title,
              subTitle,
              duration,
              descriptions,
              imageUrl,
              customCss,
              link,
            },
            index
          ) => (
            <Link href={link} key={index} className="relative">
              <div
                className={` h-[350px] w-[410px] 2xl:h-[400px] 2xl:w-[460px] mx-auto rounded-xl relative ${customCss} group overflow-hidden`}
              >
                {/* title */}
                <p className="text-white text-xl absolute left-5 bottom-15 z-3 group-hover:hidden">
                  {title}
                </p>
                <p className="text-white text-xl absolute left-5 bottom-5 z-3 group-hover:hidden">
                  {subTitle}
                </p>

                {/* image */}
                <img src={imageUrl} className="absolute w-full z-0 bottom-10" />

                {/* shadow mask */}
                <div
                  className="
                w-full h-full absolute top-0 left-0 
                bg-black opacity-20 
                rounded-xl
                z-2
                "
                ></div>

                {/* floating button */}
                <button className="absolute z-10 top-3 right-3 bg-white border border-[#007BFF] p-2 rounded-full cursor-pointer">
                  <img
                    src={"/images/next.png"}
                    className="size-4 translate-x-0.5"
                  />
                </button>

                {/* sliding description overlay */}
                <div
                  className="
                absolute bottom-0 left-0 w-full h-full 
                bg-black/60 text-white p-5 rounded-xl
                translate-y-full group-hover:translate-y-0
                transition-transform duration-500 ease-in-out
                z-20
                pt-10
                "
                >
                  <p className="text-white text-xl">{title}</p>
                  <p className="text-white text-xl">{subTitle}</p>
                  <p className="text-sm/0 text-end">คอร์ส {duration} ชั่วโมง</p>
                  {/* line */}
                  <div className="border my-3"></div>

                  {descriptions.map((line, i) => (
                    <p key={i} className=" mb-1">
                      {line}
                    </p>
                  ))}
                </div>
              </div>
              {index == 0 && (
                <p className="absolute z-10 bg-[#FF4C4C] text-white -top-3 -left-3  rounded-tl-2xl rounded-br-2xl p-2">
                  คอร์สแนะนำ
                </p>
              )}
            </Link>
          )
        )}
      </div>

      <div className="mt-8 px-75 2xl:px-120">
        <p className="text-center text-lg">สนใจคอร์สติดต่อที่เฟชบุ๊ค</p>
        <div className="border mx-[300px] 2xl:mx-[350px] my-2"></div>
        {/* facebook link */}
        <a
          className="bg-[#1877F2] flex items-center justify-center rounded-full border border-white gap-1 mx-[320px] 2xl:mx-[370px] py-1"
          href="https://www.facebook.com/derek.cough"
          target="_blank"
        >
          <img
            src={"/images/facebook.png"}
            className="size-9 mr-5 -translate-y-1"
          />
          <p className="text-white text-lg -translate-x-2">Pathum Wat</p>
        </a>
        <p className="text-2xl font-bold text-center my-6">ผลงานการร่วมคอร์ส</p>
      </div>

      {/* <div className="min-h-screen bg-gray-50 p-4"> */}
      <div className="bg-gray-50 p-4 flex items-center justify-center">
        {/* Main Grid Container - 3 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4  w-full">
          {/* --- Column 1 (Left) --- */}
          <div className="flex flex-col gap-4">
            {/* Top Large Image */}
            <div className="h-64 md:h-68 w-full">
              <img
                src={"/images/improvementImages/IMG_0068_0.jpg"}
                className="w-full h-full object-cover rounded-3xl shadow-sm object-[0%_20%]"
                alt="Team collaboration"
              />
            </div>

            {/* Bottom Row (Two Small Images) */}
            <div className="grid grid-cols-2 gap-4 flex-1">
              <img
                src={"/images/improvementImages/IMG_0907_0.jpg"}
                className="w-full h-full object-cover rounded-3xl shadow-sm"
                alt="Cafe meeting"
              />
              <img
                src={
                  "/images/improvementImages/A8B0418B-0937-41CE-8035-4BC660DE9109_0.jpg"
                }
                className="w-full h-full object-cover rounded-3xl shadow-sm"
                alt="Discussion"
              />
            </div>
          </div>

          {/* --- Column 2 (Middle) --- */}
          <div className="grid grid-cols-4 col-span-2 gap-4">
            <img
              src={
                "/images/improvementImages/480786008_3891007861167962_5319108130090587084_n_0.jpg"
              }
              className="h-[230px] w-[300px] rounded-3xl object-cover"
            />
            <img
              src={"/images/improvementImages/IMG_5125_0.jpg"}
              className="h-[230px] w-full col-span-2 rounded-3xl object-cover"
            />
            <img
              src={
                "/images/improvementImages/487882205_3932532347015513_8964019100023339778_n_0.jpg"
              }
              className="h-[230px] w-[300px] rounded-3xl object-cover"
            />
            <img
              src={"/images/improvementImages/20210712_103527_0.jpg"}
              className="h-[270px] w-full col-span-2 object-cover rounded-3xl"
            />
            <img
              src={"/images/improvementImages/IMG_3618_0.jpg"}
              className="h-[270px]  rounded-3xl object-cover object-[20%_0%]"
            />
            <img
              src={"/images/improvementImages/IMG_2588_0.jpg"}
              className="h-[270px] rounded-3xl object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
