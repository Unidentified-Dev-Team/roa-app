import Link from "next/link";

export function OurExperience() {
  const imageDatas = [
    {
      path: "/images/works/innovation/2.png",
      option: "rounded-tl-4xl",
    },
    {
      path: "/images/works/workCredits/consultant/consultant5.jpg",
      option: "rounded-tr-4xl md:rounded-none",
    },
    {
      path: "/images/works/workCredits/healthdrink/healthdrink28.jpg",
      option: "md:rounded-tr-4xl",
    },
    {
      path: "/images/works/workCredits/exhibition/exhibition8.jpg",
      option: "md:rounded-bl-4xl",
    },
    {
      path: "/images/works/innovation/3.jpg",
      option: "object-[65%_0%] rounded-bl-4xl md:rounded-none",
    },
    {
      path: "/images/works/workCredits/healthdrink/healthdrink27.jpg",
      option: "rounded-br-4xl",
    },
  ];

  return (
    <div className="min-w-full py-10 flex flex-col bg-gradient-to-b from-white via-[#007BFF]/15 to-white px-4 lg:px-20 xl:px-50">
      {/* headers */}
      <h1 className="text-center mx-2 text-3xl font-bold">เราเคยทำอะไร?</h1>
      <p className="text-center mb-4 text-lg">
        เราสร้างผลงานที่สะท้อนความเชี่ยวชาญ และนวัตกรรมเพื่อ ขับเคลื่อน
        คุณภาพชีวิตและสังคมให้ดียิ่งขึ้น
      </p>

      {/* images */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-4 mb-4 md:px-0">
        {imageDatas.map(({ path, option }, index: number) => (
          <img
            key={index}
            src={path}
            className={`size-40 w-full md:size-104 2xl:size-120 object-cover mx-auto ${option}`}
          />
        ))}
      </div>

      {/* nav button */}
      <Link
        href={"/workcredits"}
        className="rounded-tr-3xl rounded-bl-3xl px-4 py-2 text-xl border-1 border-[#007BFF] font-medium mx-auto bg-white text-center"
      >
        พื้นที่แห่งผลงาน
      </Link>
    </div>
  );
}
