import Link from "next/link";

export function OurExperience() {
  const imageDatas = [
    {
      path: "/images/contributions/exp1.jpg",
      option: "rounded-tl-4xl",
    },
    {
      path: "/images/contributions/exp2.jpg",
    },
    {
      path: "/images/contributions/exp3.jpg",
      option: "rounded-tr-4xl",
    },
    {
      path: "/images/contributions/exp4.jpg",
      option: "rounded-bl-4xl",
    },
    {
      path: "/images/contributions/exp5.jpg",
    },
    {
      path: "/images/contributions/exp6.jpg",
      option: "rounded-br-4xl",
    },
  ];

  return (
    <div className="min-w-full py-18 px-36 mx-auto flex flex-col bg-gradient-to-b from-white via-[#007BFF]/15 to-white">
      {/* headers */}
      <p className="text-center mx-3 text-3xl font-bold">เราเคยทำอะไร?</p>
      <p className="text-center mb-4 text-lg">
        เราสร้างผลงานที่สะท้อนความเชี่ยวชาญและนวัตกรรม
        <br />
        เพื่อขับเคลื่อนคุณภาพชีวิตและสังคมให้ดียิ่งขึ้น
      </p>

      {/* images */}
      <div className="grid grid-cols-3 gap-4 mb-4 mx-auto">
        {imageDatas.map(({ path, option }, index: number) => (
          <img
            key={index}
            src={path}
            className={`size-104 object-cover mx-auto ${option}`}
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
