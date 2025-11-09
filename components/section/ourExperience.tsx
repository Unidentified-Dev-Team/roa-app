import Link from "next/link";

export function OurExperience() {
  return (
    <div className="min-w-full py-32 mx-auto flex flex-col">
      <p className="text-center mx-3 text-xl font-bold">เราเคยทำอะไร?</p>
      <p className="text-center">
        เราสร้างผลงานที่สะท้อนความเชี่ยวชาญและนวัตกรรม
        <br />
        เพื่อขับเคลื่อนคุณภาพชีวิตและสังคมให้ดียิ่งขึ้น
      </p>
      <Link
        href={"/"}
        className="rounded-tr-3xl rounded-bl-3xl px-4 py-2 text-xl border-3 border-[#9A9A9A] font-medium mx-auto bg-white text-center"
      >
        เราสร้างอะไร?
      </Link>
    </div>
  );
}
