import Link from "next/link";

export default function OurWorldPage() {
  const sections = [
    {
      title: "Consultant",
      description: "งานด้านที่ปรึกษาด้านธุรกิจ",
      imagePath: "/images/consultant.png",
      path: "/ourworld/consultant",
    },

    {
      title: "Innovation Check up",
      description: "กลุ่มด้านเทคโนโลยี นวัตกรรม",
      imagePath: "/images/innovation.png",
      path: "/ourworld/innovation",
    },
    {
      title: "Construction",
      description: "กลุ่มผู้รับเหมาและการก่อสร้าง",
      imagePath: "/images/construction.png",
      path: "/ourworld/construction",
    },
    {
      title: "Health and Drink",
      description: "กลุ่มธุรกิจด้านสุขภาพและเครื่องดื่ม",
      imagePath: "/images/healthanddrink.jpg",
      path: "/ourworld/healthanddrink",
    },
    {
      title: "Organizer",
      description: "กลุ่มธุรกิจด้านการจัดงาน",
      imagePath: "/images/organizer.jpg",
      path: "/ourworld/organizer",
    },
  ];
  return (
    <div className="bg-gradient-to-b from-white via-[#007BFF]/15 to-white px-4 lg:px-20 xl:px-50">
      {/* header */}
      <div className="flex justify-center items-center mb-4 mt-18">
        <div className="w-[60px] border-t-2 border-black/50"></div>
        <h1 className="text-center mx-3 text-3xl font-bold">โลกของเรา</h1>
        <div className="w-[60px] border-t-2 border-black/50"></div>
      </div>
      <p className="text-center font-semibold">
        เราสร้างสรรค์โซลูชันครบวงจร จากโครงสร้างสู่ธุรกิจและนวัตกรรม
        <br />
        ด้วยความเชี่ยวชาญในหลากหลายสาขา
        <br />
        เพื่อขับเคลื่อนการเติบโตอย่างมั่นคง
      </p>

      {/* image grid */}
      <div className="flex flex-col md:flex-row md:flex-wrap justify-center gap-5 my-10 ">
        {sections.map(({ title, description, path }, index) => (
          <Link href={path} key={index} className="w-full xl:w-[49%]">
            <div
              className={`
              overflow-hidden 
              flex-shrink-0 
              relative 
              cursor-pointer 
              group
              overflow-hidden
              h-full
              w-full
              `}
            >
              {
                <img
                  src={sections[index].imagePath}
                  className="w-full h-full rounded-xl"
                />
              }
              {/* shadow mask */}
              <div
                className={`w-full h-full absolute top-0 left-0 bg-black opacity-20 transition-transform duration-500 ease-in-out group-hover:translate-y-full rounded-xl`}
              ></div>

              <p className="z-10 absolute bottom-6 left-1/2 -translate-x-1/2 text-white text-2xl font-semibold text-center w-full">
                {title}
              </p>

              <p className="z-10 absolute bottom-1 left-1/2 -translate-x-1/2 text-white text-center w-full">
                {description}
              </p>

              <button className="absolute z-10 top-3 right-3 bg-white border border-[#007BFF] p-2 rounded-full cursor-pointer">
                <img
                  src={"/images/next.png"}
                  className="size-4 translate-x-0.5"
                />
              </button>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
